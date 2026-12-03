import Foundation

/// The parts of `yt-dlp -J` Fetchly reads. Every field is optional because
/// extractors fill in different subsets.
struct RawInfo: Decodable {
	var _type: String?
	var id: String?
	var title: String?
	var thumbnail: String?
	/// A flat playlist entry has only these, no `thumbnail`.
	var thumbnails: [RawThumbnail]?
	var duration: Double?
	var webpage_url: String?
	/// A flat playlist entry's page.
	var url: String?
	var formats: [RawFormat]?
	var entries: [RawInfo]?

	var page: String? { [webpage_url, url].compactMap { $0 }.first { $0.hasPrefix("http") } }
	var thumbnailURL: URL? { (thumbnail ?? thumbnails?.last?.url).flatMap(URL.init(string:)) }
}

struct RawThumbnail: Decodable {
	var url: String?
}

struct RawFormat: Decodable {
	var format_id: String?
	var ext: String?
	var height: Int?
	var width: Int?
	var vcodec: String?
	var acodec: String?
	var tbr: Double?
	var abr: Double?
	var filesize: Double?
	var filesize_approx: Double?

	var size: Double? { filesize ?? filesize_approx }
	var hasVideo: Bool { vcodec != "none" }
	var hasAudio: Bool { acodec != nil && acodec != "none" }
}

public struct MediaInfo: Sendable, Equatable {
	public var title: String
	public var thumbnail: URL?
	public var duration: Double?
	/// The page to download from.
	public var pageURL: String
	public var choices: [Choice]
}

/// A playlist or channel, read flat: each entry's page and title, no formats yet.
public struct Playlist: Sendable, Equatable {
	public struct Entry: Sendable, Equatable {
		public var pageURL: String
		public var title: String
		public var thumbnail: URL?
		public var duration: Double?
	}
	public var title: String
	public var entries: [Entry]

	/// The folder its videos go into, inside the download folder: the playlist's
	/// title as one safe path component.
	public var folderName: String {
		let cleaned = String(
			title.unicodeScalars.filter { !CharacterSet.controlCharacters.contains($0) }
		)
		.replacingOccurrences(of: "/", with: "-")
		.replacingOccurrences(of: ":", with: "-")
		.trimmingCharacters(in: CharacterSet.whitespaces.union(CharacterSet(charactersIn: ".")))
		return cleaned.isEmpty ? "Playlist" : String(cleaned.prefix(100))
	}
}

/// What a link turned out to be.
public enum Probe: Sendable, Equatable {
	case media(MediaInfo)
	case playlist(Playlist)
}

public struct Choice: Codable, Sendable, Equatable, Identifiable, Hashable {
	public enum Kind: String, Codable, Sendable { case video, audio }
	public var id: String
	public var kind: Kind
	/// `1080p`, `Best`, `MP3`.
	public var label: String
	public var sizeEstimate: Double?
	/// yt-dlp arguments that pick and convert this format.
	public var arguments: [String]
}

/// yt-dlp's default order puts AV1/VP9 + Opus first, which merges into an mp4
/// QuickTime refuses to play; prefer H.264 + AAC so files open everywhere.
private let mp4Container = ["--merge-output-format", "mp4", "--remux-video", "mp4"]
private let mp4Arguments = ["-S", "vcodec:h264,res,acodec:m4a"] + mp4Container

private func mp3Choice(size: Double?) -> Choice {
	Choice(
		id: "mp3", kind: .audio, label: "MP3", sizeEstimate: size,
		arguments: ["-f", "ba/b", "-x", "--audio-format", "mp3", "--audio-quality", "0"]
	)
}

public enum MediaError: LocalizedError {
	case unreadable

	public var errorDescription: String? {
		String(localized: "yt-dlp returned metadata Fetchly could not read.")
	}
}

/// A `yt-dlp -J --flat-playlist` document: a video with one choice per resolution,
/// or a playlist's entries.
func probeResult(fromJSON data: Data, pageURL: String) throws -> Probe {
	guard let info = try? JSONDecoder().decode(RawInfo.self, from: data) else {
		throw MediaError.unreadable
	}
	guard var list = info.entries else { return .media(mediaInfo(info, pageURL: pageURL)) }
	// A channel's home page lists its tabs (Videos, Live, Shorts); take the first,
	// which is what the channel page shows.
	if !list.isEmpty, list.allSatisfy({ $0._type == "playlist" }) {
		list = list.first?.entries ?? []
	}
	let entries = list.compactMap { entry -> Playlist.Entry? in
		guard entry._type != "playlist", let page = entry.page else { return nil }
		return Playlist.Entry(
			pageURL: page, title: entry.title ?? String(localized: "Untitled"),
			thumbnail: entry.thumbnailURL, duration: entry.duration
		)
	}
	guard !entries.isEmpty else { throw MediaError.unreadable }
	return .playlist(Playlist(title: info.title ?? String(localized: "Untitled"), entries: entries))
}

/// The picker for one video: one row per resolution, tallest first, then MP3.
func mediaInfo(_ info: RawInfo, pageURL: String) -> MediaInfo {
	MediaInfo(
		title: info.title ?? String(localized: "Untitled"),
		thumbnail: info.thumbnailURL,
		duration: info.duration,
		pageURL: pageURL,
		choices: choices(for: info.formats ?? [])
	)
}

/// A playlist's formats are unknown until each video is read, so its choices cap the
/// resolution (by the short side, like the labels) instead of naming one.
public let playlistChoices: [Choice] = [nil, 2160, 1080, 720, 480].map { height in
	Choice(
		id: height.map { "v\($0)" } ?? "vbest", kind: .video,
		label: height.map { "\($0)p" } ?? String(localized: "Best"), sizeEstimate: nil,
		arguments: ["-f", "bv*+ba/b", "-S", "vcodec:h264,res\(height.map { ":\($0)" } ?? ""),acodec:m4a"]
			+ mp4Container
	)
} + [mp3Choice(size: nil)]

/// The name people know a resolution by: the short side of a 16:9 frame, so a
/// 3840×1920 video reads as 2160p and a vertical 1080×1920 as 1080p.
func qualityLabel(height: Int, width: Int?) -> String {
	guard let width else { return "\(height)p" }
	let long = max(width, height)
	let short = min(width, height)
	return "\(max(short, Int((Double(long) * 9 / 16).rounded())))p"
}

func choices(for formats: [RawFormat]) -> [Choice] {
	let bestAudio = formats.filter { $0.hasAudio && ($0.vcodec == nil || $0.vcodec == "none") }
		.max { ($0.abr ?? $0.tbr ?? 0) < ($1.abr ?? $1.tbr ?? 0) }

	// An unknown vcodec still counts as video: some sites leave it blank.
	let videos = formats.filter { $0.hasVideo && $0.height != nil }
	let heights = Set(videos.compactMap(\.height)).sorted(by: >).prefix(8)

	var result: [Choice] = heights.map { height in
		let best = videos.filter { $0.height == height }.max { score($0) < score($1) }
		let size = best?.size.map { $0 + (best?.hasAudio == true ? 0 : bestAudio?.size ?? 0) }
		return Choice(
			id: "v\(height)",
			kind: .video,
			label: qualityLabel(height: height, width: best?.width),
			sizeEstimate: size,
			arguments: ["-f", "bv*[height=\(height)]+ba/b[height=\(height)]/bv*[height<=\(height)]+ba/b"]
				+ mp4Arguments
		)
	}
	if result.isEmpty {
		result.append(
			Choice(id: "vbest", kind: .video, label: String(localized: "Best"), sizeEstimate: nil,
			       arguments: ["-f", "bv*+ba/b"] + mp4Arguments))
	}
	result.append(mp3Choice(size: bestAudio?.size))
	return result
}

private func score(_ format: RawFormat) -> Double {
	var score = format.tbr ?? 0
	if format.ext == "mp4" { score += 10_000 }
	if format.vcodec?.hasPrefix("avc") == true { score += 5_000 }
	return score
}
