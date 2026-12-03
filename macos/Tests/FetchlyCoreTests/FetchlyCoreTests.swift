import Foundation
import Testing

@testable import FetchlyCore

@Test func choicesListEachResolutionTallestFirstThenMP3() throws {
	let json = """
		{"title":"Clip","duration":61,"formats":[
		 {"format_id":"a","vcodec":"none","acodec":"mp4a.40.2","abr":128,"filesize":1000},
		 {"format_id":"a2","vcodec":"none","acodec":"opus","abr":160,"filesize":1200},
		 {"format_id":"v1","vcodec":"avc1","acodec":"none","height":720,"width":1280,"ext":"mp4","tbr":2000,"filesize":5000},
		 {"format_id":"v2","vcodec":"vp9","acodec":"none","height":1080,"width":1920,"ext":"webm","tbr":3000},
		 {"format_id":"v3","vcodec":"avc1","acodec":"none","height":1920,"width":1080,"ext":"mp4","tbr":4000}
		]}
		"""
	guard case let .media(info) = try probeResult(fromJSON: Data(json.utf8), pageURL: "https://example.com/v")
	else { Issue.record("not a video"); return }
	#expect(info.title == "Clip")
	// A 1920-tall vertical video reads as 1080p, like the 1080-tall landscape one.
	#expect(info.choices.map(\.label) == ["1080p", "1080p", "720p", "MP3", "M4A"])
	#expect(info.choices.first?.id == "v1920")
	// The 720p row adds the best audio's size to the video-only stream's.
	#expect(info.choices.first { $0.id == "v720" }?.sizeEstimate == 6200)
	#expect(info.choices.last?.kind == .audio)
}

/// A flat playlist: each entry's own page, title and largest thumbnail; entries
/// without a page are skipped.
@Test func playlistListsItsEntries() throws {
	let json = #"""
		{"_type":"playlist","title":"Open Movies: 2024/25","entries":[
		 {"_type":"url","url":"https://example.com/1","title":"First","duration":61,
		  "thumbnails":[{"url":"https://img/s.jpg"},{"url":"https://img/l.jpg"}]},
		 {"_type":"url","url":"abc123","title":"No page"},
		 {"_type":"url","url":"https://example.com/2"}
		]}
		"""#
	guard case let .playlist(list) = try probeResult(fromJSON: Data(json.utf8), pageURL: "https://example.com/list")
	else { Issue.record("not a playlist"); return }
	#expect(list.title == "Open Movies: 2024/25")
	#expect(list.entries.map(\.pageURL) == ["https://example.com/1", "https://example.com/2"])
	#expect(list.entries.first?.thumbnail?.absoluteString == "https://img/l.jpg")
	#expect(list.entries.first?.duration == 61)
	#expect(list.folderName == "Open Movies- 2024-25")
}

/// A channel's home page lists its tabs; the first tab's videos are the playlist.
@Test func channelTakesItsFirstTab() throws {
	let json = #"""
		{"_type":"playlist","title":"Studio","entries":[
		 {"_type":"playlist","title":"Studio - Videos","entries":[{"_type":"url","url":"https://example.com/v"}]},
		 {"_type":"playlist","title":"Studio - Shorts","entries":[{"_type":"url","url":"https://example.com/s"}]}
		]}
		"""#
	guard case let .playlist(list) = try probeResult(fromJSON: Data(json.utf8), pageURL: "https://example.com/c")
	else { Issue.record("not a playlist"); return }
	#expect(list.title == "Studio")
	#expect(list.entries.map(\.pageURL) == ["https://example.com/v"])
}

@Test func playlistWithoutReadableEntriesThrows() {
	#expect(throws: MediaError.self) {
		try probeResult(fromJSON: Data(#"{"entries":[{"url":"abc"}]}"#.utf8), pageURL: "x")
	}
}

@Test func playlistFolderNameIsOneSafeComponent() {
	let name = { (title: String) in Playlist(title: title, entries: []).folderName }
	#expect(name("..hidden\n") == "hidden")
	#expect(name("  ") == "Playlist")
	#expect(name(String(repeating: "x", count: 300))?.count == 100)
}

/// A playlist's resolution takes priority over codec and extractor preferences.
@Test func playlistChoicesCapTheResolution() {
	#expect(playlistChoices.map(\.label).dropFirst() == ["2160p", "1080p", "720p", "480p", "MP3", "M4A"])
	let p720 = playlistChoices.first { $0.id == "v720" }
	#expect(p720?.arguments.contains("res:720,vcodec:h264,acodec:m4a") == true)
	#expect(p720?.arguments.contains("--format-sort-force") == true)
	#expect(p720?.arguments.contains("width<=720") == true)
	#expect(p720?.arguments.contains("height<=720") == true)
	#expect(playlistChoices.first?.arguments.contains("vcodec:h264,res,acodec:m4a") == true)
}

@Test func unreadableMetadataThrows() {
	#expect(throws: MediaError.self) { try probeResult(fromJSON: Data("[]".utf8), pageURL: "x") }
}

@Test func progressLinesParseAndNAIsUnknown() {
	#expect(parseProgress("[fetchly] 50/200/10.5/15") == DownloadProgress(downloaded: 50, total: 200, speed: 10.5, eta: 15))
	#expect(parseProgress("[fetchly] 50/NA/NA/NA") == DownloadProgress(downloaded: 50, total: nil, speed: nil, eta: nil))
	#expect(parseProgress("[download] 50%") == nil)
	#expect(DownloadProgress(downloaded: 300, total: 200).fraction == 1)
}

@Test func checksumFileLookup() {
	let list = "abc  yt-dlp_macos\nDEF *yt-dlp.exe\n"
	#expect(checksum(in: list, for: "yt-dlp_macos") == "abc")
	#expect(checksum(in: list, for: "yt-dlp.exe") == "def")
	#expect(checksum(in: list, for: "yt-dlp") == nil)
}

/// The status is an Int32 formatted with %lld: a missing widening turns it
/// into garbage or a crash instead of the HTTP code.
@Test func toolErrorIncludesTheHTTPStatus() throws {
	let url = try #require(URL(string: "https://example.com/ffmpeg.zip"))
	#expect(ToolError.http(url, 404).localizedDescription.contains("404"))
}

@Test func engineErrorPrefersTheErrorLine() {
	#expect(engineError(from: ["noise", "ERROR: [youtube] x: Private video", "trailing"]).message
		== "[youtube] x: Private video")
	#expect(engineError(from: []).message == "yt-dlp stopped without saying why.")
}

@Test func terminateStopsTheWholeProcessGroup() async throws {
	// A shell that starts a grandchild, like yt-dlp starting ffmpeg.
	let child = try ChildProcess(URL(fileURLWithPath: "/bin/sh"), ["-c", "sleep 30 & echo $!; wait"])
	var grandchild: pid_t = 0
	for await (_, line) in child.lines {
		grandchild = pid_t(line) ?? 0
		break
	}
	#expect(grandchild > 0)
	child.terminate()
	#expect(await child.wait() == -1)
	try await Task.sleep(for: .milliseconds(200))
	#expect(kill(grandchild, 0) == -1)
}

@Test func runCollectsOutputAndStatus() async throws {
	let result = try await ProcessRunner.run(URL(fileURLWithPath: "/bin/sh"), ["-c", "echo out; echo err >&2; exit 3"])
	#expect(result.status == 3)
	#expect(result.stdout == "out")
	#expect(result.stderr == "err")
	#expect(result.timedOut == false)
}

@Test func runStopsWhenItsTimeLimitElapses() async throws {
	let started = ContinuousClock.now
	let result = try await ProcessRunner.run(
		URL(fileURLWithPath: "/bin/sh"), ["-c", "sleep 30"], limit: .milliseconds(200)
	)
	#expect(result.timedOut)
	#expect(result.status != 0)
	#expect(started.duration(to: .now) < .seconds(5))
}

@Test func cookieJarEscapesFieldDelimiters() {
	// A raw tab or newline in a field forges a row for another domain.
	#expect(jarField("a\tb") == "a b")
	#expect(jarField("a\nb") == "a b")
	#expect(jarField("a\rb") == "a b")
	#expect(jarField("a.b") == "a.b")
}

@Test func browserCookiesExportAsNetscapeLines() throws {
	let session = try #require(HTTPCookie(properties: [
		.domain: ".example.com", .path: "/", .name: "cf_clearance", .value: "abc", .secure: "TRUE",
	]))
	let signIn = try #require(HTTPCookie(properties: [
		.domain: "example.com", .path: "/app", .name: "sid", .value: "x y",
		// Within 400 days: HTTPCookie caps longer expiries.
		.expires: Date(timeIntervalSince1970: 1_800_000_000),
	]))
	let lines = netscapeCookieFile([session, signIn]).split(separator: "\n")
	#expect(lines[0] == "# Netscape HTTP Cookie File")
	#expect(lines[1] == ".example.com\tTRUE\t/\tTRUE\t0\tcf_clearance\tabc")
	#expect(lines[2] == "example.com\tFALSE\t/app\tFALSE\t1800000000\tsid\tx y")
}

@Test func browserDownloadsAreNamedAfterTheirPage() {
	let options = EngineOptions(
		cookies: .safari,
		browser: BrowserContext(
			referer: "https://a.test/v", title: "50% off: a/b",
			cookies: URL(fileURLWithPath: "/tmp/browser-cookies-1.txt")
		)
	)
	let choice = Choice(id: "best", kind: .video, label: "Best", sizeEstimate: nil, arguments: [])
	let args = Engine.downloadArguments(
		pageURL: "https://cdn.test/index.m3u8", choice: choice,
		partials: URL(fileURLWithPath: "/tmp/p"), options: options
	)
	#expect(args.contains("50%% off- a-b%(height& [{}p]|)s.%(ext)s"))
	#expect(args.contains("home:/tmp/p/finished"))
	#expect(args.contains("temp:/tmp/p"))
	#expect(args.contains("--ignore-config"))
	// Each job is one video, even when its link names a playlist.
	#expect(args.contains("--no-playlist") && args.contains("--playlist-items"))
	#expect(args.contains("--referer") && args.contains("--cookies"))
	#expect(!args.contains("--cookies-from-browser"))
	// A jar that is gone must not be passed: yt-dlp treats a missing path as fatal.
	let noJar = EngineOptions(
		cookies: .none, browser: BrowserContext(referer: "https://a.test/v", title: "no jar")
	)
	let noJarArgs = Engine.downloadArguments(
		pageURL: "https://cdn.test/index.m3u8", choice: choice,
		partials: URL(fileURLWithPath: "/tmp/p"), options: noJar
	)
	#expect(!noJarArgs.contains("--cookies"))
	#expect(noJarArgs.contains("--referer"))
}

@Test func deliveryKeepsBothFilesWithTheSameName() throws {
	let files = FileManager.default
	let root = files.temporaryDirectory.appendingPathComponent(UUID().uuidString)
	defer { try? files.removeItem(at: root) }
	let one = root.appendingPathComponent("one")
	let two = root.appendingPathComponent("two")
	try files.createDirectory(at: one, withIntermediateDirectories: true)
	try files.createDirectory(at: two, withIntermediateDirectories: true)
	let first = one.appendingPathComponent("Video.mp4")
	let second = two.appendingPathComponent("Video.mp4")
	try Data([1]).write(to: first)
	try Data([2]).write(to: second)

	let folder = root.appendingPathComponent("Downloads")
	let firstSaved = try DownloadRun.deliver(first, to: folder)
	let secondSaved = try DownloadRun.deliver(second, to: folder)
	#expect(firstSaved.lastPathComponent == "Video.mp4")
	#expect(secondSaved.lastPathComponent == "Video (2).mp4")
	#expect(try Data(contentsOf: firstSaved) == Data([1]))
	#expect(try Data(contentsOf: secondSaved) == Data([2]))
}

/// A browser title is literal: `$VAR` must not expand, and a long CJK title must fit a
/// 255-byte file name once ` [1080p].mp4` is added.
@Test func browserTitlesAreLiteralAndFitAFileName() {
	#expect(literalTitle("$TMPDIR ${X}") == "$$TMPDIR $${X}")
	let long = literalTitle(String(repeating: "日本語", count: 40))
	#expect(long.utf8.count <= 150)
	#expect(long.count == 50)
}

/// A line reaches us while the child is still running, not only at exit: progress
/// depends on it.
@Test func linesArriveWhileTheChildRuns() async throws {
	let child = try ChildProcess(URL(fileURLWithPath: "/bin/sh"), ["-c", "echo first; sleep 5; echo last"])
	let start = ContinuousClock.now
	for await (_, line) in child.lines {
		#expect(line == "first")
		#expect(ContinuousClock.now - start < .seconds(3))
		break
	}
	child.terminate()
	_ = await child.wait()
}

/// A process the child started (ffmpeg under yt-dlp) must be gone too before a
/// resume or remove touches the partials.
@Test func groupExitedWaitsForGrandchildren() async throws {
	let child = try ChildProcess(URL(fileURLWithPath: "/bin/sh"), ["-c", "sleep 0.6 >/dev/null 2>&1 & exit 0"])
	let start = ContinuousClock.now
	await child.groupExited()
	#expect(ContinuousClock.now - start >= .milliseconds(500))
	#expect(kill(-child.pid, 0) != 0)
}

/// More output than a pipe holds must not stall the child.
@Test func outputLargerThanAPipeIsDrained() async throws {
	let result = try await ProcessRunner.run(
		URL(fileURLWithPath: "/bin/sh"), ["-c", "yes 0123456789 | head -n 40000"]
	)
	#expect(result.status == 0)
	#expect(result.stdout.split(separator: "\n").count == 40000)
}

@Test func subtitlesAreEmbeddedInVideoOnly() {
	let video = playlistChoices[0]
	let embedded = embeddingSubtitles(video, languages: ["ja", "en"])
	#expect(embedded.arguments.suffix(3) == ["--embed-subs", "--sub-langs", "ja.*,en.*"])
	let mp3 = playlistChoices.first { $0.id == "mp3" }!
	#expect(embeddingSubtitles(mp3, languages: ["ja"]) == mp3)
}

@Test func pastedTextYieldsEachLinkOnce() {
	let text = "see https://a.com/1\nhttps://b.com/2  ftp://c.com https://a.com/1 word"
	#expect(links(in: text) == ["https://a.com/1", "https://b.com/2"])
}

@Test func pastedLinksBatchWithoutAFolder() {
	let video = MediaInfo(title: "One", thumbnail: nil, duration: nil, pageURL: "https://a.com/1", choices: [])
	let list = Playlist(title: "L", entries: [Playlist.Entry(pageURL: "https://b.com/2", title: "Two", thumbnail: nil, duration: nil)])
	let found = batch([.media(video), .playlist(list)])
	#expect(found?.entries.map(\.pageURL) == ["https://a.com/1", "https://b.com/2"])
	#expect(found?.folderName == nil)
	#expect(batch([]) == nil)
}
