import AppKit
import Foundation
import Observation
import FetchlyCore
import UserNotifications

struct Job: Codable, Identifiable {
	enum State: Codable, Equatable {
		case queued, running, paused
		case failed(String)
		case done(URL)
	}

	var id = UUID()
	var pageURL: String
	var title: String
	var thumbnail: URL?
	var duration: Double?
	var choice: Choice
	var folder: URL
	var state: State = .queued
	var progress: DownloadProgress?
	/// Set for a stream found by the built-in browser.
	var browser: BrowserContext?
	/// Bytes of the finished file, when known.
	var savedBytes: Int64?

	var partials: URL { AppPaths.partials.appendingPathComponent(id.uuidString, isDirectory: true) }

	var isDone: Bool { if case .done = state { true } else { false } }
}

/// What the sidebar shows.
enum SidebarItem: Hashable {
	case all, inProgress, finished, browse, settings

	func includes(_ job: Job) -> Bool {
		switch self {
		case .all: true
		case .inProgress: !job.isDone
		case .finished: job.isDone
		case .browse, .settings: false
		}
	}
}

/// The window's appearance: follow the system, or force one.
enum Appearance: String, CaseIterable, Identifiable, Sendable {
	case system, light, dark
	var id: String { rawValue }
}

@MainActor @Observable
final class Store {
	/// Tools are installed only when the user agrees, each when first needed.
	var installed = Set(Component.allCases.filter(Tools.isInstalled))
	var installing: Component?
	var installError: String?
	/// Whose install failed, so Settings can show the error next to that row.
	var failedComponent: Component?
	/// Jobs that were mid-download when the app quit; the notice counts the ones still paused.
	var launchPaused: Set<UUID> = []
	/// Derived, so a resumed or removed job cannot leave a stale count on screen.
	var pausedAtLaunch: Int {
		jobs.filter { launchPaused.contains($0.id) && $0.state == .paused }.count
	}
	/// The launch-time yt-dlp update check; nothing may run yt-dlp until it is done.
	var updating = true
	var ytDlpVersion: String?
	/// The outcome of the last "Check for Updates", shown under the components.
	var updateMessage: String?

	var section: SidebarItem = .all
	var jobs: [Job] = []

	var probing = false
	var probeError: String?
	/// What the link bar holds.
	var linkDraft = ""
	/// The latest link submitted while the engine is unavailable or busy.
	private var deferredLink: String?
	private var browserSignInGeneration = 0
	/// A pasted page yt-dlp could not read: the built-in browser may still find its video.
	var unreadablePage: URL?
	/// A pasted playlist waiting for its quality.
	var pendingPlaylist: Playlist?
	/// Dropping an unpicked browser stream deletes the cookie jar exported for it.
	var pending: MediaInfo? {
		didSet {
			guard pending == nil else { return }
			if let jar = pendingBrowser?.cookies { try? FileManager.default.removeItem(at: jar) }
			pendingBrowser = nil
		}
	}

	var folder: URL {
		didSet { UserDefaults.standard.set(folder.path, forKey: "folder") }
	}

	var cookies: CookieBrowser {
		didSet { UserDefaults.standard.set(cookies.rawValue, forKey: "cookies") }
	}

	var appearance: Appearance {
		didSet { UserDefaults.standard.set(appearance.rawValue, forKey: "appearance") }
	}

	/// Videos get their subtitles embedded, in the Mac's languages and English.
	var subtitles: Bool {
		didSet { UserDefaults.standard.set(subtitles, forKey: "subtitles") }
	}

	var showsMenuBarItem: Bool {
		didSet { UserDefaults.standard.set(showsMenuBarItem, forKey: "showsMenuBarItem") }
	}

	/// The Mac's first two languages and English, as language codes.
	private var subtitleLanguages: [String] {
		var codes: [String] = []
		for identifier in Locale.preferredLanguages.prefix(2) + ["en"] {
			if let code = Locale(identifier: identifier).language.languageCode?.identifier, !codes.contains(code) {
				codes.append(code)
			}
		}
		return codes
	}

	private func withSubtitles(_ choice: Choice) -> Choice {
		subtitles ? embeddingSubtitles(choice, languages: subtitleLanguages) : choice
	}

	@ObservationIgnored private var quitObserver: NSObjectProtocol?
	@ObservationIgnored private var runs: [UUID: DownloadRun] = [:]
	/// Runs told to stop that have not exited yet. Their job cannot restart until
	/// they do, or two yt-dlps would write the same `.part` file.
	@ObservationIgnored private var stopping: [UUID: DownloadRun] = [:]
	/// How many downloads may run at once; edited in Settings.
	var maxRunning: Int {
		didSet {
			if maxRunning < 1 { maxRunning = 1; return }
			if maxRunning > 4 { maxRunning = 4; return }
			UserDefaults.standard.set(maxRunning, forKey: "maxRunning")
			pump()
		}
	}

	init() {
		let downloads = FileManager.default.urls(for: .downloadsDirectory, in: .userDomainMask)[0]
		folder = UserDefaults.standard.string(forKey: "folder").map { URL(fileURLWithPath: $0) } ?? downloads
		cookies = UserDefaults.standard.string(forKey: "cookies").flatMap(CookieBrowser.init) ?? .none
		appearance = UserDefaults.standard.string(forKey: "appearance").flatMap(Appearance.init) ?? .system
		subtitles = UserDefaults.standard.bool(forKey: "subtitles")
		showsMenuBarItem = UserDefaults.standard.object(forKey: "showsMenuBarItem") as? Bool ?? true
		maxRunning = UserDefaults.standard.object(forKey: "maxRunning") as? Int ?? 2
		do {
			jobs = try JSONDecoder().decode([Job].self, from: Data(contentsOf: AppPaths.jobs))
		} catch let error as CocoaError where error.code == .fileReadNoSuchFile {
		} catch {
			// The next save would overwrite a list this build cannot read; keep it aside.
			let aside = AppPaths.support.appendingPathComponent(
				"downloads-unreadable-\(Int(Date().timeIntervalSince1970)).json"
			)
			try? FileManager.default.moveItem(at: AppPaths.jobs, to: aside)
		}
		// A jar no job holds is a sign-in left behind by a probe the app quit during.
		let kept = Set(jobs.compactMap { $0.browser?.cookies?.lastPathComponent })
		for jar in AppPaths.browserCookieJars() where !kept.contains(jar.lastPathComponent) {
			try? FileManager.default.removeItem(at: jar)
		}

		// Nothing is running at launch: a job the app quit during waits for Resume.
		for index in jobs.indices where jobs[index].state == .running || jobs[index].state == .queued {
			jobs[index].state = .paused
			launchPaused.insert(jobs[index].id)
		}
	}


	var isDownloading: Bool { jobs.contains { $0.state == .running } }

	var runningCount: Int { jobs.filter { $0.state == .running }.count }
	var queuedCount: Int { jobs.filter { $0.state == .queued }.count }

	func count(_ section: SidebarItem) -> Int { jobs.filter(section.includes).count }

	var canProbe: Bool { installed.contains(.engine) && !updating && !probing }

	/// Saving needs ffmpeg; ask for it once something is waiting to be saved.
	var needsFFmpeg: Bool {
		!installed.contains(.ffmpeg) && jobs.contains { $0.state == .queued }
	}

	// MARK: Tools

	/// Quitting must stop the children: they are their own process group and would keep
	/// downloading — and writing this job's partials — after the app is gone.
	private func observeQuit() {
		guard quitObserver == nil else { return }
		quitObserver = NotificationCenter.default.addObserver(
			forName: NSApplication.willTerminateNotification, object: nil, queue: .main
		) { [weak self] _ in
			MainActor.assumeIsolated { self?.stopEverything() }
		}
	}

	/// The app exits right after this, before `terminate`'s delayed SIGKILL would fire,
	/// so every run, including ones already stopping, is killed now.
	private func stopEverything() {
		for run in Array(runs.values) + Array(stopping.values) { run.kill() }
		runs.removeAll()
		stopping.removeAll()
		for index in jobs.indices where jobs[index].state == .running || jobs[index].state == .queued {
			jobs[index].state = .paused
		}
		save()
	}

	func prepare() async {
		observeQuit()
		await Tools.updateYtDlpIfDue()
		updating = false
		ytDlpVersion = await Tools.ytDlpVersion()
		await probeDeferredLink()
		pump()
	}

	/// The daily check for an app left open for days: run before a probe, only while
	/// no yt-dlp is running, since the update replaces its folder.
	private func updateIfDue() async {
		guard !updating, !isDownloading, stopping.isEmpty, Tools.isYtDlpUpdateDue else { return }
		updating = true
		await Tools.updateYtDlpIfDue()
		ytDlpVersion = await Tools.ytDlpVersion()
		updating = false
	}

	/// A manual yt-dlp update; only between downloads, since it replaces yt-dlp's folder.
	func checkForUpdate() async {
		guard !updating, !isDownloading, !probing else { return }
		updating = true
		updateMessage = nil
		do {
			let updated = try await Tools.updateYtDlp()
			ytDlpVersion = await Tools.ytDlpVersion()
			updateMessage = updated
				? String(
					format: String(localized: "Updated to %@."),
					ytDlpVersion ?? String(localized: "the latest version")
				)
				: String(localized: "yt-dlp is up to date.")
		} catch {
			updateMessage = error.localizedDescription
		}
		updating = false
		await probeDeferredLink()
		pump()
	}

	func install(_ component: Component) async {
		guard installing == nil else { return }
		installing = component
		installError = nil
		defer { installing = nil }
		do {
			try await Tools.install(component)
			installed.insert(component)
			failedComponent = nil
			if component == .engine {
				ytDlpVersion = await Tools.ytDlpVersion()
				await probeDeferredLink()
			}
			pump()
		} catch {
			installError = error.localizedDescription
			failedComponent = component
		}
	}

	/// A link that arrived while yt-dlp was being installed or updated.
	private func probeDeferredLink() async {
		guard let link = deferredLink, canProbe else { return }
		deferredLink = nil
		await probe(link)
	}

	// MARK: Resolve

	/// Where `pending` came from, when that was the built-in browser.
	private var pendingBrowser: BrowserContext?

	/// Reads `link` with yt-dlp. A stream from the built-in browser is fetched as that
	/// browser (its cookies must be exported first) and titled after its page.
	func probe(_ link: String, browser: BrowserContext? = nil, thumbnail: URL? = nil) async {
		guard canProbe else {
			if browser == nil { deferredLink = link }
			if let jar = browser?.cookies { try? FileManager.default.removeItem(at: jar) }
			return
		}
		// A newly submitted link takes precedence over any previously deferred link.
		deferredLink = nil
		probing = true
		let signInGeneration = browserSignInGeneration
		await updateIfDue()
		await resolve(link, browser: browser, thumbnail: thumbnail, signInGeneration: signInGeneration)
		while let next = deferredLink {
			deferredLink = nil
			await resolve(next, browser: nil, thumbnail: nil, signInGeneration: browserSignInGeneration)
		}
		probing = false
	}

	private func resolve(
		_ link: String, browser: BrowserContext?, thumbnail: URL?, signInGeneration: Int
	) async {
		// The jar exported for this stream lives only as long as the stream is pending.
		var keptJar = false
		defer { if !keptJar, let jar = browser?.cookies { try? FileManager.default.removeItem(at: jar) } }
		probeError = nil
		unreadablePage = nil
		pending = nil
		pendingPlaylist = nil
		let pasted = links(in: link)
		if browser == nil, pasted.count > 1 {
			await probe(several: pasted)
			return
		}
		let url = link.trimmingCharacters(in: .whitespacesAndNewlines)
		guard let parsed = URL(string: url), ["http", "https"].contains(parsed.scheme?.lowercased()) else {
			probeError = String(localized: "Paste a link that starts with http:// or https://.")
			return
		}
		do {
			let found = try await Engine.probe(
				url, options: EngineOptions(cookies: cookies, browser: liveBrowserContext(browser))
			)
			guard case var .media(info) = found else {
				// A browser stream is one video; only a pasted link can be a playlist.
				guard browser == nil, case let .playlist(list) = found else { throw MediaError.unreadable }
				pendingPlaylist = list
				return
			}
			if let browser {
				info.title = browser.title
				info.thumbnail = info.thumbnail ?? thumbnail
			}
			pending = info
			if var browser {
				keptJar = signInGeneration == browserSignInGeneration
				if !keptJar { browser.cookies = nil }
				pendingBrowser = browser
			}
		} catch {
			probeError = error.localizedDescription
			if browser == nil { unreadablePage = parsed }
		}
	}

	/// Links pasted together: read four at a time, offered as one list. A link that
	/// cannot be read is counted, not fatal.
	private func probe(several links: [String]) async {
		let options = EngineOptions(cookies: cookies)
		var found = [Probe?](repeating: nil, count: links.count)
		await withTaskGroup(of: (Int, Probe?).self) { group in
			for (index, link) in links.enumerated() {
				if index >= 4, let (done, probe) = await group.next() { found[done] = probe }
				group.addTask { (index, try? await Engine.probe(link, options: options)) }
			}
			for await (done, probe) in group { found[done] = probe }
		}
		let failed = found.filter { $0 == nil }.count
		pendingPlaylist = batch(found.compactMap { $0 })
		if pendingPlaylist == nil {
			probeError = String(localized: "None of these links could be read.")
		} else if failed > 0 {
			probeError = String(format: String(localized: "%lld of these links could not be read."), failed)
		}
	}

	func add(_ info: MediaInfo, _ choice: Choice) {
		jobs.insert(
			Job(
				pageURL: info.pageURL, title: info.title, thumbnail: info.thumbnail, duration: info.duration,
				choice: withSubtitles(choice), folder: folder, browser: pendingBrowser
			),
			at: 0
		)
		pendingBrowser = nil  // the job owns the jar now
		pending = nil
		save()
		pump()
	}

	/// Queues every video of `list` into a folder named after it, first video first.
	func add(_ list: Playlist, _ choice: Choice) {
		let into = list.folderName.map { folder.appendingPathComponent($0, isDirectory: true) } ?? folder
		let choice = withSubtitles(choice)
		let added = list.entries.map {
			Job(
				pageURL: $0.pageURL, title: $0.title, thumbnail: $0.thumbnail, duration: $0.duration,
				choice: choice, folder: into
			)
		}
		// Newest on top, and `pump` starts the oldest: the list's first video goes first.
		jobs.insert(contentsOf: added.reversed(), at: 0)
		pendingPlaylist = nil
		save()
		pump()
	}

	// MARK: Jobs

	func pause(_ id: UUID) {
		guard let index = jobs.firstIndex(where: { $0.id == id }) else { return }
		jobs[index].state = .paused
		stop(id)
		save()
		pump()
	}

	func resume(_ id: UUID) {
		guard let index = jobs.firstIndex(where: { $0.id == id }) else { return }
		jobs[index].state = .queued
		launchPaused.remove(id)
		save()
		pump()
	}

	/// Resumes every paused or failed job, for the Downloads menu.
	func resumeAll() {
		for index in jobs.indices {
			switch jobs[index].state {
			case .paused, .failed: jobs[index].state = .queued
			default: break
			}
		}
		launchPaused.removeAll()
		save()
		pump()
	}

	/// The Downloads menu's Paste Link and Get: the clipboard becomes the link bar's
	/// contents, then resolves. Without yt-dlp it waits for the install instead of failing.
	func pasteAndGet() async {
		guard let text = NSPasteboard.general.string(forType: .string) else { return }
		linkDraft = text
		await probe(text)
	}

	func remove(_ id: UUID) {
		guard let index = jobs.firstIndex(where: { $0.id == id }) else { return }
		let partials = jobs[index].partials
		// A job paused a moment ago is still exiting; its partials must outlive it too.
		let run = stop(id) ?? stopping[id]
		launchPaused.remove(id)
		discardCookieJar(for: jobs[index])
		jobs.remove(at: index)
		// Delete the partials only once the stopped yt-dlp has let go of them.
		Task {
			await run?.exited()
			try? FileManager.default.removeItem(at: partials)
		}
		save()
		pump()
	}

	func clearFinished() {
		jobs.filter(\.isDone).forEach(discardCookieJar)
		jobs.removeAll(where: \.isDone)
		save()
	}

	/// A job's browser context with its jar dropped when the file is gone (Clear
	/// Sign-ins, a wiped support folder), so yt-dlp never gets a missing --cookies path.
	private func liveBrowserContext(_ context: BrowserContext?) -> BrowserContext? {
		guard var context else { return nil }
		if let jar = context.cookies, !FileManager.default.fileExists(atPath: jar.path) {
			context.cookies = nil
		}
		return context
	}

	/// A finished or removed browser job takes its jar with it.
	private func discardCookieJar(for job: Job) {
		if let jar = job.browser?.cookies { try? FileManager.default.removeItem(at: jar) }
	}

	/// Revoke saved jars immediately. Active probes and runs also remove them when they exit.
	func clearBrowserSignIns() {
		browserSignInGeneration += 1
		pendingBrowser?.cookies = nil
		for index in jobs.indices where jobs[index].browser?.cookies != nil {
			jobs[index].browser?.cookies = nil
		}
		for jar in AppPaths.browserCookieJars() {
			try? FileManager.default.removeItem(at: jar)
		}
		save()
	}

	func reveal(_ file: URL) {
		NSWorkspace.shared.activateFileViewerSelecting([file])
	}

	func open(_ file: URL) {
		NSWorkspace.shared.open(file)
	}

	@discardableResult
	private func stop(_ id: UUID) -> DownloadRun? {
		guard let run = runs.removeValue(forKey: id) else { return nil }
		run.stop()
		stopping[id] = run
		Task {
			await run.exited()
			stopping[id] = nil
			pump()
		}
		return run
	}

	/// Starts queued jobs, oldest first, while there is room.
	private func pump() {
		guard !updating, installed.contains(.engine), installed.contains(.ffmpeg) else { return }
		while runs.count < maxRunning,
			let index = jobs.lastIndex(where: { $0.state == .queued && stopping[$0.id] == nil })
		{
			start(index)
		}
	}

	private func start(_ index: Int) {
		let job = jobs[index]
		let browser = liveBrowserContext(job.browser)
		let signInGeneration = browserSignInGeneration
		do {
			let run = try DownloadRun(
				pageURL: job.pageURL, choice: job.choice, partials: job.partials,
				options: EngineOptions(cookies: cookies, browser: browser)
			)
			runs[job.id] = run
			jobs[index].state = .running
			save()
			Task { await follow(job.id, run, jar: browser?.cookies, signInGeneration: signInGeneration) }
		} catch {
			jobs[index].state = .failed(error.localizedDescription)
			save()
		}
	}

	private func follow(_ id: UUID, _ run: DownloadRun, jar: URL?, signInGeneration: Int) async {
		for await event in run.events {
			// A paused or removed job's run ends with `.failed`; that is not news.
			guard runs[id] === run, let index = jobs.firstIndex(where: { $0.id == id }) else { continue }
			switch event {
			case let .progress(progress):
				jobs[index].progress = progress
			case let .finished(file):
				do {
					let saved = try DownloadRun.deliver(file, to: jobs[index].folder)
					jobs[index].state = .done(saved)
					let size = (try? FileManager.default.attributesOfItem(atPath: saved.path))?[.size] as? NSNumber
					jobs[index].savedBytes = size?.int64Value
					try? FileManager.default.removeItem(at: jobs[index].partials)
					Notifier.downloadFinished(jobs[index].title)
				} catch {
					jobs[index].state = .failed(error.localizedDescription)
				}
			case let .failed(error):
				jobs[index].state = .failed(error.message)
			}
		}
		if signInGeneration != browserSignInGeneration, let jar {
			try? FileManager.default.removeItem(at: jar)
		}
		if runs[id] === run {
			runs[id] = nil
			if let job = jobs.first(where: { $0.id == id }), case .done = job.state {
				discardCookieJar(for: job)
			}
			save()
			pump()
		}
	}

	private func save() {
		AppPaths.ensurePrivateDirectory(AppPaths.support)
		try? JSONEncoder().encode(jobs).write(to: AppPaths.jobs, options: .atomic)
		// Download history is not public: page URLs, titles and paths.
		try? FileManager.default.setAttributes([.posixPermissions: 0o600], ofItemAtPath: AppPaths.jobs.path)
	}
}

/// One system notification per finished download, so a queued batch that finishes in
/// the background says so. A bare `swift run` binary has no bundle identifier and
/// cannot notify, so it stays silent instead of asking for permission it cannot use.
@MainActor
enum Notifier {
	private static var ready = false

	static func downloadFinished(_ title: String) {
		guard Bundle.main.bundleIdentifier != nil else { return }
		if ready {
			post(title)
			return
		}
		UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .sound]) {
			granted, _ in
			guard granted else { return }
			Task { @MainActor in
				ready = true
				post(title)
			}
		}
	}

	private static func post(_ title: String) {
		let content = UNMutableNotificationContent()
		content.title = String(localized: "Saved")
		content.body = title
		UNUserNotificationCenter.current().add(
			UNNotificationRequest(identifier: UUID().uuidString, content: content, trigger: nil)
		)
	}
}
