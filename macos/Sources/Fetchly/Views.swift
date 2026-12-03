import AppKit
import FetchlyCore
import Sparkle
import SwiftUI

/// The brand palette: the violet accent and its gradient, shared with the fox mark.
enum Brand {
	/// Purple stays the accent in both appearances; the light one is darker so
	/// text on it keeps contrast on white.
	static let accent = adaptive(light: 0x7C3AED, dark: 0xA78BFA)
	static let light = adaptive(light: 0x6D28D9, dark: 0xC4B5FD)
	static let onAccent = adaptive(light: 0xFFFFFF, dark: 0x000000)
	static let ink = adaptive(light: 0xF5F5F7, dark: 0x1C1C1E)
	static let sidebar = adaptive(light: 0xEBEBF0, dark: 0x141416)
	static let surface = adaptive(light: 0x000000, dark: 0xFFFFFF).opacity(0.05)
	static let stroke = adaptive(light: 0x000000, dark: 0xFFFFFF).opacity(0.12)
	static let gradient = LinearGradient(
		colors: [accent, light], startPoint: .leading, endPoint: .trailing
	)

	/// The fox from logo.svg as a one-colour template for the menu bar: head,
	/// with the inner ears, eyes and nose cut out.
	static let menuBarFox: NSImage = {
		let image = NSImage(size: NSSize(width: 16, height: 16), flipped: true) { _ in
			guard let ctx = NSGraphicsContext.current?.cgContext else { return false }
			// logo.svg's 64-unit box; the stroked head spans x 7.5–56.5, y 5–60.
			// Drawn 14 pt tall, the height of the system's own menu bar symbols.
			let scale = 14.0 / 55
			ctx.translateBy(x: 8, y: 8)
			ctx.scaleBy(x: scale, y: scale)
			ctx.translateBy(x: -32, y: -32.5)
			func shape(_ points: [CGPoint]) -> CGPath {
				let path = CGMutablePath()
				path.addLines(between: points)
				path.closeSubpath()
				return path
			}
			let head = shape([
				CGPoint(x: 11, y: 6), CGPoint(x: 24, y: 19.5), CGPoint(x: 40, y: 19.5),
				CGPoint(x: 53, y: 6), CGPoint(x: 55.5, y: 30.5), CGPoint(x: 32, y: 59),
				CGPoint(x: 8.5, y: 30.5),
			])
			ctx.setFillColor(.black)
			ctx.setStrokeColor(.black)
			ctx.setLineWidth(2)
			ctx.setLineJoin(.round)
			ctx.addPath(head)
			ctx.drawPath(using: .fillStroke)
			ctx.setBlendMode(.destinationOut)
			for points in [
				[CGPoint(x: 14.5, y: 12.5), CGPoint(x: 21.5, y: 20), CGPoint(x: 15.5, y: 23.5)],
				[CGPoint(x: 49.5, y: 12.5), CGPoint(x: 42.5, y: 20), CGPoint(x: 48.5, y: 23.5)],
				[CGPoint(x: 28, y: 48), CGPoint(x: 36, y: 48), CGPoint(x: 32, y: 53.5)],
			] {
				ctx.addPath(shape(points))
			}
			// The logo's almond eyes, a little larger so they still read at 14 pt.
			for flip in [1.0, -1.0] {
				let eye = CGMutablePath()
				eye.move(to: CGPoint(x: 32 - 13 * flip, y: 27.8))
				eye.addCurve(
					to: CGPoint(x: 32 - 5.5 * flip, y: 28.2),
					control1: CGPoint(x: 32 - 11 * flip, y: 25.3), control2: CGPoint(x: 32 - 7.5 * flip, y: 25.3)
				)
				eye.addCurve(
					to: CGPoint(x: 32 - 13 * flip, y: 27.8),
					control1: CGPoint(x: 32 - 7.7 * flip, y: 30.4), control2: CGPoint(x: 32 - 10.9 * flip, y: 30.3)
				)
				ctx.addPath(eye)
			}
			ctx.fillPath()
			return true
		}
		image.isTemplate = true
		return image
	}()

	/// A color that resolves against the appearance the window is drawn in, so
	/// one static value serves both light and dark without touching views.
	private static func adaptive(light: UInt32, dark: UInt32) -> Color {
		Color(nsColor: NSColor(name: nil) { appearance in
			let isDark = appearance.bestMatch(from: [.darkAqua, .aqua]) == .darkAqua
			return NSColor(hex: isDark ? dark : light)
		})
	}
}

extension Appearance {
	var colorScheme: ColorScheme? {
		switch self {
		case .system: nil
		case .light: .light
		case .dark: .dark
		}
	}

	var label: LocalizedStringKey {
		switch self {
		case .system: "System"
		case .light: "Light"
		case .dark: "Dark"
		}
	}
}

extension NSColor {
	convenience init(hex: UInt32) {
		self.init(
			srgbRed: CGFloat(hex >> 16 & 0xFF) / 255,
			green: CGFloat(hex >> 8 & 0xFF) / 255,
			blue: CGFloat(hex & 0xFF) / 255,
			alpha: 1
		)
	}
}

/// Sparkle's standard updater. Sparkle needs a real app bundle, so a bare
/// `swift run` binary leaves it stopped instead of logging a configuration error.
@MainActor @Observable
final class Updater {
	@ObservationIgnored private let controller = SPUStandardUpdaterController(
		startingUpdater: false, updaterDelegate: nil, userDriverDelegate: nil
	)
	@ObservationIgnored private var observations: [NSKeyValueObservation] = []

	var canCheckForUpdates = false
	var automaticallyChecksForUpdates = true

	init() {
		guard Bundle.main.bundleIdentifier != nil else { return }
		automaticallyChecksForUpdates = controller.updater.automaticallyChecksForUpdates
		observations.append(
			controller.updater.observe(\.canCheckForUpdates, options: [.initial, .new]) {
				[weak self] updater, _ in
				Task { @MainActor in self?.canCheckForUpdates = updater.canCheckForUpdates }
			}
		)
		observations.append(
			controller.updater.observe(\.automaticallyChecksForUpdates, options: [.new]) {
				[weak self] updater, _ in
				Task { @MainActor in
					self?.automaticallyChecksForUpdates = updater.automaticallyChecksForUpdates
				}
			}
		)
		controller.startUpdater()
	}

	func checkForUpdates() {
		controller.checkForUpdates(nil)
	}

	func setAutomaticallyChecksForUpdates(_ value: Bool) {
		controller.updater.automaticallyChecksForUpdates = value
	}
}

@main
struct FetchlyApp: App {
	@State private var store = Store()
	@State private var browser = Browser()
	@State private var updater = Updater()

	var body: some Scene {
		Window("Fetchly", id: "main") {
			RootView()
				.environment(store)
				.environment(browser)
				.environment(updater)
				.task { await store.prepare() }
				.tint(Brand.accent)
				// System, light or dark, picked in Settings.
				.preferredColorScheme(store.appearance.colorScheme)
		}
		.windowStyle(.hiddenTitleBar)
		.defaultSize(width: 1040, height: 700)
		.commands {
			CommandGroup(after: .appInfo) {
				Button("Check for Updates…") { updater.checkForUpdates() }
					.disabled(!updater.canCheckForUpdates)
			}
			CommandGroup(replacing: .appSettings) {
				Button("Settings…") { store.section = .settings }
					.keyboardShortcut(",")
			}
			CommandGroup(replacing: .help) {
				Button("Fetchly Help") { openHelp("https://github.com/youming-ai/fetchly#readme") }
				Button("Report an Issue") { openHelp("https://github.com/youming-ai/fetchly/issues") }
			}
			CommandMenu("Downloads") {
				Button("Paste Link and Get") { Task { await store.pasteAndGet() } }
					.keyboardShortcut("v", modifiers: [.command, .shift])
				Button("Resume All") { store.resumeAll() }
					.keyboardShortcut("r", modifiers: [.command, .shift])
				Button("Open Downloads Folder") { NSWorkspace.shared.open(store.folder) }
					.keyboardShortcut("o", modifiers: [.command, .shift])
				Divider()
				Button("All Downloads") { store.section = .all }
					.keyboardShortcut("1", modifiers: .command)
				Button("In Progress") { store.section = .inProgress }
					.keyboardShortcut("2", modifiers: .command)
				Button("Finished") { store.section = .finished }
					.keyboardShortcut("3", modifiers: .command)
				Button("Browse") { store.section = .browse }
					.keyboardShortcut("4", modifiers: .command)
			}
		}

		MenuBarExtra(isInserted: Bindable(store).showsMenuBarItem) {
			MenuBarMenu().environment(store)
		} label: {
			// The count of downloads not yet finished; just the icon when there are none.
			let active = store.runningCount + store.queuedCount
			Image(nsImage: Brand.menuBarFox)
			if active > 0 { Text("\(active)") }
		}
	}
}

/// The menu bar item's menu: what is downloading, and a way back to the window.
struct MenuBarMenu: View {
	@Environment(Store.self) private var store
	@Environment(\.openWindow) private var openWindow

	var body: some View {
		Text(String(format: String(localized: "Downloading: %lld"), store.runningCount))
		Text(String(format: String(localized: "Waiting: %lld"), store.queuedCount))
		Divider()
		Button("Open Fetchly") { show(.all) }
		Button("Paste Link and Get") {
			show(.all)
			Task { await store.pasteAndGet() }
		}
		Button("Resume All") { store.resumeAll() }
		Divider()
		Button("Quit Fetchly") { NSApp.terminate(nil) }
	}

	private func show(_ section: SidebarItem) {
		store.section = section
		openWindow(id: "main")
		NSApp.activate()
	}
}

struct RootView: View {
	@Environment(Store.self) private var store

	var body: some View {
		HStack(spacing: 0) {
			Sidebar().frame(width: 230)
			Rectangle().fill(Brand.stroke).frame(width: 1)
			Group {
				switch store.section {
				case .settings: SettingsPage()
				case .browse: BrowsePage()
				default: DownloadsPage(section: store.section)
				}
			}
			.frame(maxWidth: .infinity, maxHeight: .infinity)
			.background(Brand.ink)
		}
		.ignoresSafeArea()
		.frame(minWidth: 760, minHeight: 480)
		// "Drop one on this window" has to mean the window, not just the grid.
		.dropDestination(for: URL.self) { urls, _ in
			guard !urls.isEmpty else { return false }
			switch store.section {
			case .browse, .settings: return false
			default: break
			}
			let text = urls.map(\.absoluteString).joined(separator: "\n")
			store.linkDraft = text
			Task { await store.probe(text) }
			return true
		}
	}
}

// MARK: - Sidebar

struct Sidebar: View {
	@Environment(Store.self) private var store

	/// The bundled icon file, scaled down from its 1024 px image.
	/// `NSApp.applicationIconImage` is the system's small rendition and looks
	/// rough at this size; `swift run` has no bundle, so it falls back to that.
	private static let logo = Bundle.main.url(forResource: "AppIcon", withExtension: "icns")
		.flatMap(NSImage.init(contentsOf:)) ?? NSApp.applicationIconImage!

	var body: some View {
		VStack(alignment: .leading, spacing: 4) {
			HStack(spacing: 10) {
				Image(nsImage: Self.logo)
					.resizable()
					.interpolation(.high)
					.frame(width: 34, height: 34)
				VStack(alignment: .leading, spacing: 1) {
					Text("Fetchly").font(.headline)
					Text(
						store.jobs.count == 1
							? String(localized: "1 download")
							: String(format: String(localized: "%lld downloads"), store.jobs.count)
					)
					.font(.caption)
					.foregroundStyle(.secondary)
				}
			}
			.padding(.horizontal, 10)
			.padding(.top, 44)
			.padding(.bottom, 18)

			heading("Downloads")
			row(.all, "All Downloads", "square.stack")
			row(.inProgress, "In Progress", "arrow.down.circle")
			row(.finished, "Finished", "checkmark.circle")
			heading("Find Videos").padding(.top, 14)
			row(.browse, "Browse", "globe", count: false)
			heading("Settings").padding(.top, 14)
			row(.settings, "General", "gearshape", count: false)

			Spacer()
			Link(destination: URL(string: "https://github.com/youming-ai/fetchly")!) {
				Label("Free and open source", systemImage: "chevron.left.forwardslash.chevron.right")
					.font(.callout)
			}
			.buttonStyle(.plain)
			.foregroundStyle(.secondary)
			.padding(10)
			.padding(.bottom, 6)
		}
		.padding(.horizontal, 10)
		.frame(maxHeight: .infinity, alignment: .top)
		.background(Brand.sidebar)
	}

	private func heading(_ title: LocalizedStringKey) -> some View {
		Text(title)
			.font(.caption.weight(.semibold))
			// `.tertiary` is ~30% white on #100E18 — about 2.2:1, below AA for text.
			.foregroundStyle(.secondary)
			.padding(.horizontal, 10)
			.padding(.bottom, 2)
	}

	private func row(
		_ item: SidebarItem, _ title: LocalizedStringKey, _ symbol: String, count: Bool = true
	) -> some View {
		let selected = store.section == item
		return Button {
			store.section = item
		} label: {
			HStack(spacing: 10) {
				Image(systemName: symbol)
					.foregroundStyle(selected ? Brand.light : .secondary)
					.frame(width: 20)
				Text(title).fontWeight(selected ? .semibold : .regular)
				Spacer()
				if count, store.count(item) > 0 {
					Text("\(store.count(item))").font(.caption.monospacedDigit()).foregroundStyle(.secondary)
				}
			}
			.padding(.horizontal, 10)
			.padding(.vertical, 7)
			.frame(minHeight: 32)
			.background(
				selected ? Brand.accent.opacity(0.22) : .clear, in: RoundedRectangle(cornerRadius: 8)
			)
			.contentShape(Rectangle())
		}
		.buttonStyle(.plain)
	}
}

// MARK: - Downloads

struct DownloadsPage: View {
	@Environment(Store.self) private var store
	@Environment(Browser.self) private var browser
	let section: SidebarItem

	private var jobs: [Job] { store.jobs.filter(section.includes) }

	var body: some View {
		ScrollView {
			VStack(spacing: 24) {
				LinkBar()
				notices
				if let info = store.pending {
					ChoicePicker(info: info) { store.linkDraft = "" }
				}
				if let list = store.pendingPlaylist {
					PlaylistPicker(list: list) { store.linkDraft = "" }
				}
				if jobs.isEmpty {
					if store.installed.contains(.engine) {
						ContentUnavailableView(
							emptyTitle,
							systemImage: "arrow.down.circle",
							description: Text("Paste a video link above, or drop one on this window.")
						)
						.padding(.top, 60)
					} else {
						FirstRunGuide().padding(.top, 12)
					}
				} else {
					grid
				}
			}
			.padding(.horizontal, 32)
			.padding(.vertical, 28)
			.frame(maxWidth: 1200)
			.frame(maxWidth: .infinity)
		}
	}

	private var emptyTitle: LocalizedStringKey {
		switch section {
		case .inProgress: "Nothing downloading"
		case .finished: "No finished downloads"
		default: "No downloads yet"
		}
	}

	@ViewBuilder private var notices: some View {
		if store.pausedAtLaunch > 0 {
			HStack(spacing: 12) {
				Label(
					String(
						format: String(localized: "Fetchly quit while downloading. %lld paused."),
						store.pausedAtLaunch
					),
					systemImage: "pause.circle"
				)
				.font(.callout)
				.foregroundStyle(.secondary)
				Spacer()
				Button("Resume All") { store.resumeAll() }
					.buttonStyle(.borderedProminent)
					.foregroundStyle(Brand.onAccent)
			}
			.frame(maxWidth: 760, alignment: .leading)
		}
		if store.needsFFmpeg {
			InstallCard(
				component: .ffmpeg, title: "Install ffmpeg to save videos",
				detail: "ffmpeg joins video and audio into one MP4 and converts audio to MP3. About 56 MB, checked against its SHA-256. Waiting downloads start once it is ready."
			)
		}
		if let error = store.probeError {
			VStack(alignment: .leading, spacing: 10) {
				Label(error, systemImage: "exclamationmark.triangle.fill")
					.foregroundStyle(.red)
					.textSelection(.enabled)
				if let page = store.unreadablePage {
					HStack(spacing: 12) {
						Text("yt-dlp can't read this site. Open the page in the built-in browser, play the video, then click Download Video.")
							.font(.callout)
							.foregroundStyle(.secondary)
						Spacer()
						Button("Open in Browser") {
							store.probeError = nil
							store.unreadablePage = nil
							store.section = .browse
							browser.go(page.absoluteString)
						}
						.buttonStyle(.borderedProminent)
						.foregroundStyle(Brand.onAccent)
					}
				}
			}
			.frame(maxWidth: 760, alignment: .leading)
		}
	}

	private var grid: some View {
		VStack(alignment: .leading, spacing: 14) {
			if section != .inProgress, store.jobs.contains(where: \.isDone) {
				HStack {
					Spacer()
					Button("Clear Finished") { store.clearFinished() }
						.buttonStyle(.borderless)
				}
			}
			LazyVGrid(
				columns: [GridItem(.adaptive(minimum: 240, maximum: 380), spacing: 24, alignment: .top)],
				spacing: 28
			) {
				ForEach(jobs) { JobCard(job: $0) }
			}
		}
	}
}

struct LinkBar: View {
	@Environment(Store.self) private var store
	@FocusState private var focused: Bool

	var body: some View {
		@Bindable var store = store
		HStack(spacing: 12) {
			Image(systemName: "link").foregroundStyle(.secondary)
			TextField("Paste a video link, or drop one here", text: $store.linkDraft)
				.textFieldStyle(.plain)
				.font(.title3)
				.focused($focused)
				.onSubmit(submit)
			if store.probing {
				ProgressView().controlSize(.small).padding(.trailing, 12)
			} else {
				Button(action: submit) {
					Text("Get")
						.font(.headline)
						.foregroundStyle(Brand.onAccent)
						.padding(.horizontal, 22)
						.padding(.vertical, 8)
						.frame(minHeight: 36)
						.background(Brand.gradient, in: Capsule())
				}
				.buttonStyle(.plain)
				.keyboardShortcut(.defaultAction)
				.disabled(!store.canProbe || store.linkDraft.isEmpty)
				.opacity(!store.canProbe || store.linkDraft.isEmpty ? 0.45 : 1)
			}
		}
		.padding(.leading, 20)
		.padding(.trailing, 8)
		.padding(.vertical, 4)
		.frame(minHeight: 50)
		.background(Brand.surface, in: Capsule())
		.overlay(Capsule().strokeBorder(Brand.stroke))
		.frame(maxWidth: 760)
		// The window opens ready to paste: the whole point of the app is one gesture.
		.onAppear { focused = true }
		.onChange(of: store.section) { _, _ in focused = true }
	}

	private func submit() {
		guard store.canProbe, !store.linkDraft.isEmpty else { return }
		Task { await store.probe(store.linkDraft) }
	}
}

/// The real first launch: nothing installed yet, so the empty state teaches the one
/// thing it can do — install yt-dlp — instead of asking for a link it cannot resolve.
struct FirstRunGuide: View {
	@Environment(Store.self) private var store

	var body: some View {
		VStack(alignment: .leading, spacing: 16) {
			VStack(alignment: .leading, spacing: 6) {
				Text("Three steps to your first video").font(.title3.weight(.semibold))
				Text(
					"Fetchly bundles nothing, so it downloads its tools on first use. About 55 MB for yt-dlp and QuickJS, checked against their SHA-256 before they run."
				)
				.font(.callout)
				.foregroundStyle(.secondary)
				.fixedSize(horizontal: false, vertical: true)
			}
			step(1, "Install yt-dlp.") {
				if store.installing == .engine {
					ProgressView().controlSize(.small)
				} else {
					Button("Install yt-dlp") { Task { await store.install(.engine) } }
						.buttonStyle(.borderedProminent)
						.foregroundStyle(Brand.onAccent)
						.disabled(store.installing != nil)
				}
			}
			step(2, "Paste a video link above, or drop one on this window.") { EmptyView() }
			step(3, "Pick a quality. ffmpeg asks to install the first time you save.") { EmptyView() }
			if let error = store.installError {
				Text(error)
					.font(.callout)
					.foregroundStyle(.red)
					.textSelection(.enabled)
			}
		}
		.padding(18)
		.background(Brand.surface, in: RoundedRectangle(cornerRadius: 14))
		.overlay(RoundedRectangle(cornerRadius: 14).strokeBorder(Brand.stroke))
		.frame(maxWidth: 760, alignment: .leading)
	}

	private func step(
		_ number: Int, _ text: LocalizedStringKey, @ViewBuilder accessory: () -> some View
	) -> some View {
		HStack(alignment: .center, spacing: 12) {
			Text("\(number)")
				.font(.caption.weight(.semibold).monospacedDigit())
				.foregroundStyle(number == 1 ? Brand.light : .secondary)
				.padding(.horizontal, 5)
				.frame(minWidth: 22, minHeight: 22)
				.background(Brand.accent.opacity(0.18), in: Circle())
				.accessibilityHidden(true)
			Text(text)
				.foregroundStyle(number == 1 ? .primary : .secondary)
				.frame(maxWidth: .infinity, alignment: .leading)
			accessory()
		}
	}
}


/// Asks before downloading a tool: nothing is fetched without the user's go-ahead.
struct InstallCard: View {
	@Environment(Store.self) private var store
	let component: Component
	let title: LocalizedStringKey
	let detail: LocalizedStringKey

	var body: some View {
		HStack(alignment: .top, spacing: 14) {
			Image(systemName: "shippingbox.fill")
				.font(.title2)
				.foregroundStyle(.tint)
				.frame(minWidth: 40, minHeight: 40)
				.background(.tint.opacity(0.15), in: RoundedRectangle(cornerRadius: 10))
			VStack(alignment: .leading, spacing: 4) {
				Text(title).font(.headline)
				Text(detail).font(.callout).foregroundStyle(.secondary)
					.fixedSize(horizontal: false, vertical: true)
				if let error = store.installError {
					Text(error).font(.callout).foregroundStyle(.red).textSelection(.enabled)
				}
			}
			Spacer()
			if store.installing == component {
				ProgressView().controlSize(.small).padding(.top, 8)
			} else {
				Button("Install") { Task { await store.install(component) } }
					.buttonStyle(.borderedProminent)
					.foregroundStyle(Brand.onAccent)
					.disabled(store.installing != nil)
			}
		}
		.padding(16)
		.background(Brand.surface, in: RoundedRectangle(cornerRadius: 14))
		.overlay(RoundedRectangle(cornerRadius: 14).strokeBorder(Brand.stroke))
		.frame(maxWidth: 760)
	}
}

/// A playlist: its size, a few of its titles, and one quality for all of it.
struct PlaylistPicker: View {
	@Environment(Store.self) private var store
	let list: Playlist
	let onPick: () -> Void

	var body: some View {
		HStack(alignment: .top, spacing: 16) {
			Thumbnail(url: list.entries.first?.thumbnail)
				.frame(width: 192, height: 108)
			VStack(alignment: .leading, spacing: 10) {
				HStack(alignment: .firstTextBaseline) {
					Text(list.title ?? String(localized: "Pasted links")).font(.headline).lineLimit(2)
					Spacer()
					Button {
						store.pendingPlaylist = nil
					} label: {
						Image(systemName: "xmark")
					}
					.buttonStyle(.borderless)
					.help("Close")
					.accessibilityLabel(Text("Close"))
				}
				Text(
					list.folderName.map {
						String(format: String(localized: "%lld videos, saved into the folder “%@”."), list.entries.count, $0)
					} ?? String(format: String(localized: "%lld videos, saved into the download folder."), list.entries.count)
				)
					.font(.caption)
					.foregroundStyle(.secondary)
				VStack(alignment: .leading, spacing: 2) {
					ForEach(Array(list.entries.prefix(4).enumerated()), id: \.offset) { index, entry in
						Text("\(index + 1). \(entry.title)").lineLimit(1)
					}
					if list.entries.count > 4 { Text("…") }
				}
				.font(.callout)
				.foregroundStyle(.secondary)
				LazyVGrid(
					columns: [GridItem(.adaptive(minimum: 110), alignment: .leading)], alignment: .leading
				) {
					ForEach(playlistChoices) { choice in
						Button {
							store.add(list, choice)
							onPick()
						} label: {
							HStack(spacing: 6) {
								Image(systemName: choice.kind == .video ? "film" : "music.note")
								Text(choice.label)
							}
							.frame(maxWidth: .infinity, alignment: .leading)
						}
						.controlSize(.large)
					}
				}
			}
		}
		.padding(16)
		.background(Brand.surface, in: RoundedRectangle(cornerRadius: 14))
		.overlay(RoundedRectangle(cornerRadius: 14).strokeBorder(Brand.stroke))
		.frame(maxWidth: 760)
	}
}

struct ChoicePicker: View {
	@Environment(Store.self) private var store
	let info: MediaInfo
	let onPick: () -> Void

	var body: some View {
		HStack(alignment: .top, spacing: 16) {
			Thumbnail(url: info.thumbnail)
				.frame(width: 192, height: 108)
			VStack(alignment: .leading, spacing: 10) {
				HStack(alignment: .firstTextBaseline) {
					Text(info.title).font(.headline).lineLimit(2)
					Spacer()
					Button {
						store.pending = nil
					} label: {
						Image(systemName: "xmark")
					}
					.buttonStyle(.borderless)
					.help("Close")
					.accessibilityLabel(Text("Close"))
				}
				if let duration = info.duration {
					Text(formatTime(duration)).font(.caption.monospacedDigit()).foregroundStyle(.secondary)
				}
				LazyVGrid(
					columns: [GridItem(.adaptive(minimum: 130), alignment: .leading)], alignment: .leading
				) {
					ForEach(info.choices) { choice in
						Button {
							store.add(info, choice)
							onPick()
						} label: {
							HStack(spacing: 6) {
								Image(systemName: choice.kind == .video ? "film" : "music.note")
								Text(choice.label)
								if let size = choice.sizeEstimate {
									Text("~" + formatBytes(size)).foregroundStyle(.secondary)
								}
							}
							.frame(maxWidth: .infinity, alignment: .leading)
						}
						.controlSize(.large)
					}
				}
			}
		}
		.padding(16)
		.background(Brand.surface, in: RoundedRectangle(cornerRadius: 14))
		.overlay(RoundedRectangle(cornerRadius: 14).strokeBorder(Brand.stroke))
		.frame(maxWidth: 760)
	}
}

struct JobCard: View {
	@Environment(Store.self) private var store
	let job: Job
	@State private var hovering = false
	@State private var confirmingRemove = false

	/// A finished row is only a record; anything else still owns a partials folder.
	private var deletesPartials: Bool {
		if case .done = job.state { return false }
		return true
	}

	private func requestRemove() {
		if deletesPartials {
			confirmingRemove = true
		} else {
			store.remove(job.id)
		}
	}

	var body: some View {
		VStack(alignment: .leading, spacing: 8) {
			Thumbnail(url: job.thumbnail)
				.aspectRatio(16 / 9, contentMode: .fit)
				.overlay(alignment: .bottom) { progressBar }
				.overlay(alignment: .topLeading) { badge }
				// Always drawn, never gated on hover: a hover-only control does not exist
				// for the keyboard or VoiceOver, and pausing must not need a steady hand.
				.overlay(alignment: .topTrailing) { actions.opacity(hovering ? 1 : 0.6) }
				.overlay {
					RoundedRectangle(cornerRadius: 10)
						.strokeBorder(hovering ? Brand.accent.opacity(0.8) : Brand.stroke, lineWidth: hovering ? 2 : 1)
				}
			HStack(spacing: 6) {
				Chip(text: job.choice.label)
				Spacer()
				Text(status)
					.font(.caption.monospacedDigit())
					.foregroundStyle(.secondary)
					.lineLimit(1)
			}
			Text(job.title).font(.headline).lineLimit(2)
			if case let .done(file) = job.state {
				// The post-download question is always "where did it go", so answer it
				// on the card instead of behind a hover icon.
				Button { store.reveal(file) } label: {
					Label(file.lastPathComponent, systemImage: "folder")
						.font(.caption)
						.lineLimit(1)
						.frame(maxWidth: .infinity, alignment: .leading)
				}
				.buttonStyle(.plain)
				.foregroundStyle(.secondary)
				.help("Show in Finder")
			}
			if case let .failed(message) = job.state {
				Text(message)
					.font(.caption)
					.foregroundStyle(.red)
					.lineLimit(3)
					.textSelection(.enabled)
			}
		}
		.contentShape(Rectangle())
		.onHover { hovering = $0 }
		.onTapGesture(count: 2) { if case let .done(file) = job.state { store.open(file) } }
		.contextMenu { menu }
		.help(job.title)
		.confirmationDialog("Remove this download?", isPresented: $confirmingRemove) {
			Button("Remove", role: .destructive) { store.remove(job.id) }
		} message: {
			Text("Its partial download is deleted. A finished video stays in your folder.")
		}
	}

	private var fraction: Double? {
		switch job.state {
		case .running, .paused: job.progress?.fraction ?? 0
		default: nil
		}
	}

	@ViewBuilder private var progressBar: some View {
		if let fraction {
			GeometryReader { geometry in
				Capsule()
					.fill(job.state == .paused ? AnyShapeStyle(.secondary) : AnyShapeStyle(Brand.gradient))
					.frame(width: max(4, geometry.size.width * fraction))
			}
			.frame(height: 4)
			.background(.black.opacity(0.4), in: Capsule())
			.padding(8)
		}
	}

	@ViewBuilder private var badge: some View {
		switch job.state {
		case .queued: Badge(text: "Waiting", symbol: "clock")
		case .running: EmptyView()
		case .paused: Badge(text: "Paused", symbol: "pause.fill")
		case .failed: Badge(text: "Failed", symbol: "exclamationmark.triangle.fill")
		case .done: Badge(text: "Saved", symbol: "checkmark.circle.fill", tint: .green)
		}
	}

	private var actions: some View {
		HStack(spacing: 6) {
			switch job.state {
			case .queued, .running:
				CircleButton(symbol: "pause.fill", help: "Pause") { store.pause(job.id) }
			case .paused:
				CircleButton(symbol: "arrow.clockwise", help: "Resume") { store.resume(job.id) }
			case .failed:
				CircleButton(symbol: "arrow.clockwise", help: "Try Again") { store.resume(job.id) }
			case let .done(file):
				CircleButton(symbol: "magnifyingglass", help: "Show in Finder") { store.reveal(file) }
			}
			CircleButton(symbol: "xmark", help: "Remove") { requestRemove() }
		}
		.padding(8)
	}

	@ViewBuilder private var menu: some View {
		switch job.state {
		case .queued, .running:
			Button("Pause") { store.pause(job.id) }
		case .paused:
			Button("Resume") { store.resume(job.id) }
		case .failed:
			Button("Try Again") { store.resume(job.id) }
		case let .done(file):
			Button("Open") { store.open(file) }
			Button("Show in Finder") { store.reveal(file) }
		}
		Button("Copy Link") {
			NSPasteboard.general.clearContents()
			NSPasteboard.general.setString(job.pageURL, forType: .string)
		}
		Divider()
		Button("Remove", role: .destructive) { requestRemove() }
	}

	private var status: String {
		switch job.state {
		case .queued: return job.duration.map(formatTime) ?? ""
		case .running:
			guard let progress = job.progress else { return String(localized: "Starting…") }
			// Past 100%, yt-dlp is merging or converting with ffmpeg.
			if progress.fraction == 1 { return String(localized: "Processing…") }
			var parts: [String] = []
			if let fraction = progress.fraction { parts.append(percent(fraction)) }
			if let speed = progress.speed { parts.append(formatBytes(speed) + "/s") }
			if let eta = progress.eta { parts.append(formatTime(eta)) }
			return parts.joined(separator: " · ")
		case .paused: return job.progress?.fraction.map(percent) ?? ""
		case .failed: return ""
		case .done:
			guard let bytes = job.savedBytes else { return String(localized: "Saved") }
			return formatBytes(Double(bytes)) + " · " + String(localized: "Saved")
		}
	}

	private func percent(_ fraction: Double) -> String {
		fraction.formatted(.percent.precision(.fractionLength(0)))
	}
}

struct Chip: View {
	let text: String

	var body: some View {
		Text(text)
			.font(.caption2.weight(.semibold))
			.padding(.horizontal, 6)
			.padding(.vertical, 2)
			.overlay(RoundedRectangle(cornerRadius: 4).strokeBorder(Brand.light.opacity(0.6)))
			.foregroundStyle(Brand.light)
	}
}

struct Badge: View {
	let text: LocalizedStringKey
	let symbol: String
	var tint: Color = .primary

	var body: some View {
		Label(text, systemImage: symbol)
			.font(.caption.weight(.semibold))
			.foregroundStyle(tint)
			.padding(.horizontal, 8)
			.padding(.vertical, 4)
			.background(.ultraThinMaterial, in: Capsule())
			.padding(8)
	}
}

struct CircleButton: View {
	let symbol: String
	let help: LocalizedStringKey
	let action: () -> Void

	var body: some View {
		Button(action: action) {
			Image(systemName: symbol)
				.font(.system(.caption2, weight: .bold))
				.padding(6)
				.frame(minWidth: 26, minHeight: 26)
				.background(.ultraThinMaterial, in: Circle())
				.contentShape(Circle())
		}
		.buttonStyle(.plain)
		.help(help)
		// .help is a tooltip; VoiceOver needs a label of its own.
		.accessibilityLabel(Text(help))
	}
}

struct Thumbnail: View {
	let url: URL?

	var body: some View {
		Brand.surface
			.overlay {
				AsyncImage(url: url) { image in
					image.resizable().aspectRatio(contentMode: .fill)
				} placeholder: {
					Image(systemName: "film").font(.title).foregroundStyle(.secondary)
				}
			}
			.clipShape(RoundedRectangle(cornerRadius: 10))
	}
}

// MARK: - Settings

struct SettingsPage: View {
	@Environment(Store.self) private var store
	@Environment(Browser.self) private var browser
	@Environment(Updater.self) private var updater
	@State private var confirmingClear = false

	var body: some View {
		@Bindable var store = store
		Form {
			Section("Appearance") {
				Picker("Theme", selection: $store.appearance) {
					ForEach(Appearance.allCases) { Text($0.label).tag($0) }
				}
				.pickerStyle(.segmented)
				Toggle("Show in menu bar", isOn: $store.showsMenuBarItem)
			}
			Section("Downloads") {
				LabeledContent("At a time") {
					Stepper(value: $store.maxRunning, in: 1...4) {
						Text("\(store.maxRunning)")
					}
				}
				LabeledContent("Save to") {
					HStack {
						Text(store.folder.path)
							.lineLimit(1)
							.truncationMode(.middle)
							.foregroundStyle(.secondary)
						Button("Choose…", action: chooseFolder)
					}
				}
				Toggle(isOn: $store.subtitles) {
					Text("Embed subtitles")
					Text("In your Mac's languages and English, when the video has them.")
				}
			}
			Section {
				Picker("Use browser sign-in", selection: $store.cookies) {
					ForEach(CookieBrowser.allCases) { Text($0.label).tag($0) }
				}
			} header: {
				Text("Network")
			} footer: {
				Text("Only needed for members-only or age-restricted videos. Safari needs Full Disk Access for Fetchly in System Settings → Privacy & Security.")
					.foregroundStyle(.secondary)
			}
			Section {
				LabeledContent("Sign-ins") {
					Button("Clear Sign-ins…") { confirmingClear = true }
				}
			} header: {
				Text("Built-in Browser")
			} footer: {
				Text("Sites you sign in to under Browse stay signed in, and their downloads use that sign-in.")
					.foregroundStyle(.secondary)
			}
			.confirmationDialog("Clear the built-in browser's sign-ins?", isPresented: $confirmingClear) {
				Button("Clear", role: .destructive) { Task { await browser.clearData(with: store) } }
			} message: {
				Text("You'll be signed out of every site, and its history and caches are cleared too.")
			}
			Section {
				ComponentRow(
					name: "yt-dlp", symbol: "arrow.down.circle", component: .engine,
					version: store.ytDlpVersion, canUpdate: true
				)
				ComponentRow(name: "FFmpeg", symbol: "film", component: .ffmpeg, version: Tools.ffmpegVersion)
				ComponentRow(name: "QuickJS", symbol: "curlybraces", component: .engine, version: Tools.quickJSVersion)
			} header: {
				Text("Components")
			} footer: {
				VStack(alignment: .leading, spacing: 4) {
					if let message = store.updateMessage {
						Text(message)
					}
					Text("Installed in Fetchly's own folder and checked against a SHA-256 before they run. yt-dlp updates itself once a day.")
				}
				.foregroundStyle(.secondary)
			}
			Section {
				Toggle(
					"Check for updates automatically",
					isOn: Binding(
						get: { updater.automaticallyChecksForUpdates },
						set: { updater.setAutomaticallyChecksForUpdates($0) }
					)
				)
				Button("Check Now") { updater.checkForUpdates() }
					.disabled(!updater.canCheckForUpdates)
			} header: {
				Text("Updates")
			} footer: {
				Text("Updates come from this project's GitHub releases and are checked against Sparkle's EdDSA key before they install.")
					.foregroundStyle(.secondary)
			}
			Section("About") {
				LabeledContent("Version", value: appVersion)
				LabeledContent("Source code") {
					Link("GitHub ↗", destination: URL(string: "https://github.com/youming-ai/fetchly")!)
				}
			}
		}
		.formStyle(.grouped)
		.scrollContentBackground(.hidden)
		.frame(maxWidth: 720)
		.frame(maxWidth: .infinity)
	}

	private var appVersion: String {
		Bundle.main.object(forInfoDictionaryKey: "CFBundleShortVersionString") as? String ?? "dev"
	}

	private func chooseFolder() {
		let panel = NSOpenPanel()
		panel.canChooseDirectories = true
		panel.canChooseFiles = false
		panel.canCreateDirectories = true
		panel.directoryURL = store.folder
		if panel.runModal() == .OK, let url = panel.url { store.folder = url }
	}
}

struct ComponentRow: View {
	@Environment(Store.self) private var store
	let name: String
	let symbol: String
	let component: Component
	let version: String?
	var canUpdate = false

	private var installed: Bool { store.installed.contains(component) }

	var body: some View {
		HStack(spacing: 12) {
			Image(systemName: symbol)
				.foregroundStyle(installed ? Brand.light : .secondary)
				.frame(minWidth: 32, minHeight: 32)
				.background(
					(installed ? Brand.accent : Color.secondary).opacity(0.2),
					in: RoundedRectangle(cornerRadius: 8)
				)
			VStack(alignment: .leading, spacing: 2) {
				Text(name)
				Text(installed ? (version ?? "—") : String(localized: "Not installed"))
					.font(.caption)
					.foregroundStyle(.secondary)
				if store.failedComponent == component, let error = store.installError {
					Text(error)
						.font(.caption)
						.foregroundStyle(.red)
						.textSelection(.enabled)
						.fixedSize(horizontal: false, vertical: true)
				}
			}
			Spacer()
			if !installed {
				if store.installing == component {
					ProgressView().controlSize(.small)
				} else {
					Button("Install") { Task { await store.install(component) } }
						.disabled(store.installing != nil)
				}
			} else if canUpdate {
				if store.updating {
					ProgressView().controlSize(.small)
				} else {
					Button("Check for Updates") { Task { await store.checkForUpdate() } }
						// Replacing yt-dlp under a running probe breaks that probe.
						.disabled(store.isDownloading || store.probing)
						.help(
							store.isDownloading
								? "Pause downloads to update yt-dlp."
								: store.probing
									? "Wait for the current link to finish."
									: "Check yt-dlp for a new release."
						)
				}
			}
		}
	}
}

func formatBytes(_ bytes: Double) -> String {
	// Sizes and speeds come from yt-dlp's JSON: a bogus manifest can report a value that
	// traps the conversion, so clamp before formatting instead of crashing the app.
	guard bytes.isFinite, bytes > 0 else { return "—" }
	return Int64(min(bytes, 9.0e18)).formatted(.byteCount(style: .file))
}

/// The Help menu's destinations: the app ships no bundled documentation.
func openHelp(_ address: String) {
	if let url = URL(string: address) { NSWorkspace.shared.open(url) }
}

func formatTime(_ seconds: Double) -> String {
	guard seconds.isFinite, seconds >= 0, seconds < 1.0e9 else { return "" }
	let duration = Duration.seconds(Int(seconds.rounded()))
	return seconds >= 3600
		? duration.formatted(.time(pattern: .hourMinuteSecond))
		: duration.formatted(.time(pattern: .minuteSecond))
}
