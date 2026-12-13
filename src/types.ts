export interface AlbumID3 {
	artist?: string;
	artistId?: string;
	coverArt?: string;
	created: Date | string;
	duration: number;
	genre?: string;
	id: string;
	name: string;
	playCount?: number;
	songCount: number;
	starred?: Date | string;
	year?: number;
	version?: string;
	played?: string;
	userRating?: number;
	recordLabels?: RecordLabel[];
	musicBrainzId?: string;
	genres?: ItemGenre[];
	artists?: ArtistID3[];
	displayArtist?: string;
	releaseTypes?: string[];
	moods?: string[];
	sortName?: string;
	originalReleaseDate?: ItemDate;
	releaseDate?: ItemDate;
	isCompilation?: boolean;
	explicitStatus?: string;
	discTitles?: DiscTitle[];
}

export interface DiscTitle {
	disc: number;
	title: string;
	coverArt?: string;
}

export interface ItemDate {
	year?: number;
	month?: number;
	day?: number;
}

export interface ItemGenre {
	name: string;
}

export interface RecordLabel {
	name: string;
}

export interface AlbumInfo {
	largeImageUrl?: string;
	lastFmUrl?: string;
	mediumImageUrl?: string;
	musicBrainzId?: string;
	notes?: string;
	smallImageUrl?: string;
}

export interface AlbumList {
	album?: Child[];
}

export interface AlbumList2 {
	album?: AlbumID3[];
}

export interface AlbumWithSongsID3 extends AlbumID3 {
	song?: Child[];
}

export interface Artist {
	artistImageUrl?: string;
	averageRating?: number;
	id: string;
	name: string;
	starred?: Date | string;
	userRating?: number;
}

export interface ArtistID3 {
	albumCount?: number;
	artistImageUrl?: string;
	coverArt?: string;
	id: string;
	name: string;
	starred?: Date | string;
	musicBrainzId?: string;
	sortName?: string;
	disambiguation?: string;
	roles?: string[];
}

export interface ArtistInfo extends ArtistInfoBase {
	similarArtist?: Artist[];
}

export interface ArtistInfo2 extends ArtistInfoBase {
	similarArtist?: ArtistID3[];
}

export interface ArtistInfoBase {
	biography?: string;
	largeImageUrl?: string;
	lastFmUrl?: string;
	mediumImageUrl?: string;
	musicBrainzId?: string;
	smallImageUrl?: string;
}

export interface ArtistsID3 {
	ignoredArticles: string;
	index?: IndexID3[];
}

export interface ArtistWithAlbumsID3 extends ArtistID3 {
	album?: AlbumID3[];
}

export interface AudioTrack {
	id: string;
	languageCode?: string;
	name?: string;
}

export interface Bookmark {
	changed: Date | string;
	comment?: string;
	created: Date | string;
	position: number;
	username: string;
	entry: Child;
}

export interface Bookmarks {
	bookmark?: Bookmark[];
}

export interface Captions {
	id: string;
	name?: string;
}

export interface ChatMessage {
	message: string;
	time: number;
	username: string;
}

export interface ChatMessages {
	chatMessage?: ChatMessage[];
}

export interface Child {
	album?: string;
	albumId?: string;
	artist?: string;
	artistId?: string;
	averageRating?: number;
	bitRate?: number;
	bitDepth?: number;
	samplingRate?: number;
	channelCount?: number;
	bookmarkPosition?: number;
	contentType?: string;
	coverArt?: string;
	created?: Date | string;
	discNumber?: number;
	duration?: number;
	genre?: string;
	id: string;
	isDir: boolean;
	isVideo?: boolean;
	originalHeight?: number;
	originalWidth?: number;
	parent?: string;
	path?: string;
	playCount?: number;
	size?: number;
	starred?: Date | string;
	suffix?: string;
	title: string;
	track?: number;
	transcodedContentType?: string;
	transcodedSuffix?: string;
	type?: MediaType;
	mediaType?: "song" | "album" | "artist";
	userRating?: number;
	year?: number;
	played?: string;
	bpm?: number;
	comment?: string;
	sortName?: string;
	musicBrainzId?: string;
	isrc?: string[];
	genres?: ItemGenre[];
	artists?: ArtistID3[];
	displayArtist?: string;
	albumArtists?: ArtistID3[];
	displayAlbumArtist?: string;
	contributors?: Contributor[];
	displayComposer?: string;
	moods?: string[];
	replayGain?: ReplayGain;
	explicitStatus?: string;
	works?: Work[];
	movements?: Movement[];
	groupings?: string[];
}

export interface Work {
	name: string;
	musicBrainzId?: string;
}

export interface Movement {
	name: string;
	number?: number;
	count?: number;
}

export interface Contributor {
	role: string;
	subRole?: string;
	artist?: ArtistID3;
}

export interface ReplayGain {
	trackGain: number;
	albumGain: number;
	trackPeak: number;
	albumPeak: number;
	baseGain: number;
	fallbackGain: number;
}

export interface Directory {
	averageRating?: number;
	id: string;
	name: string;
	parent?: string;
	playCount?: number;
	starred?: Date | string;
	userRating?: number;
	child?: Child[];
}

export interface Genre {
	value: string;
	albumCount: number;
	songCount: number;
}

export interface Genres {
	genre?: Genre[];
}

export interface Index {
	name: string;
	artist?: Artist[];
}

export interface IndexID3 {
	name: string;
	artist?: ArtistID3[];
}
export interface Indexes {
	ignoredArticles: string;
	lastModified: number;
	child?: Child[];
	index?: Index[];
	shortcut?: Artist[];
}

export interface InternetRadioStation {
	coverArt?: string;
	homePageUrl?: string;
	id: string;
	name: string;
	streamUrl: string;
}

export interface InternetRadioStations {
	internetRadioStation?: InternetRadioStation[];
}

export interface JukeboxPlaylist extends JukeboxStatus {
	entry?: Child[];
}

export interface JukeboxStatus {
	currentIndex: number;
	gain: number;
	playing: boolean;
	position?: number;
}

export interface License {
	email?: string;
	licenseExpires?: Date | string;
	trialExpires?: Date | string;
	valid: boolean;
}

export interface Lyrics {
	artist?: string;
	title?: string;
	value?: string;
}

export type MediaType = "music" | "podcast" | "audiobook" | "video";

export interface MusicFolder {
	id: number;
	name?: string;
}

export interface MusicFolders {
	musicFolder?: MusicFolder[];
}

export interface NewestPodcasts {
	episode?: PodcastEpisode[];
}

export interface NowPlaying {
	entry?: NowPlayingEntry[];
}

export interface NowPlayingEntry extends Child {
	minutesAgo: number;
	playerId: number;
	playerName?: string;
	username: string;
	state?: "starting" | "playing" | "paused" | "stopped";
	positionMs?: number;
	playbackRate?: number;
}

export interface Playlist {
	changed: Date | string;
	comment?: string;
	coverArt?: string;
	created: Date | string;
	duration: number;
	id: string;
	name: string;
	owner?: string;
	public?: boolean;
	songCount: number;
	allowedUser?: string[];
	readonly?: boolean;
	validUntil?: Date | string;
}

export interface Playlists {
	playlist?: Playlist[];
}

export interface PlaylistWithSongs extends Playlist {
	entry?: Child[];
}

export interface PlayQueue {
	changed: Date | string;
	changedBy: string;
	current?: number | string; // string in navidrome
	position?: number;
	username: string;
	entry?: Child[];
}

export interface PlayQueueByIndex {
	currentIndex?: number;
	position?: number;
	username: string;
	changed: Date | string;
	changedBy: string;
	entry?: Child[];
}

export interface PodcastChannel {
	coverArt?: string;
	description?: string;
	errorMessage?: string;
	id: string;
	originalImageUrl?: string;
	status: PodcastStatus;
	title?: string;
	url: string;
	episode?: PodcastEpisode[];
}

export interface PodcastEpisode extends Child {
	channelId: string;
	description?: string;
	publishDate?: Date | string;
	status: PodcastStatus;
	streamId?: string;
}

export interface Podcasts {
	channel?: PodcastChannel[];
}

export type PodcastStatus = "new" | "downloading" | "completed" | "error" | "deleted" | "skipped";

export interface ScanStatus {
	count?: number;
	scanning: boolean;
}

export interface SearchResult {
	offset: number;
	totalHits: number;
	match?: Child[];
}

export interface SearchResult2 {
	album?: Child[];
	artist?: Artist[];
	song?: Child[];
}

export interface SearchResult3 {
	album?: AlbumID3[];
	artist?: ArtistID3[];
	song?: Child[];
}

export interface Share {
	created: Date | string;
	description?: string;
	expires?: Date | string;
	id: string;
	lastVisited?: Date | string;
	url: string;
	username: string;
	visitCount: number;
	entry?: Child[];
}

export interface Shares {
	share?: Share[];
}

export interface SimilarSongs {
	song?: Child[];
}

export interface SimilarSongs2 {
	song?: Child[];
}

export interface Songs {
	song?: Child[];
}

export interface Starred {
	album?: Child[];
	artist?: Artist[];
	song?: Child[];
}

export interface Starred2 {
	album?: AlbumID3[];
	artist?: ArtistID3[];
	song?: Child[];
}

export interface TopSongs {
	song?: Child[];
}

export interface User {
	adminRole: boolean;
	avatarLastChanged?: Date | string;
	commentRole: boolean;
	coverArtRole: boolean;
	downloadRole: boolean;
	email?: string;
	jukeboxRole: boolean;
	maxBitRate?: number;
	playlistRole: boolean;
	podcastRole: boolean;
	scrobblingEnabled: boolean;
	settingsRole: boolean;
	shareRole: boolean;
	streamRole: boolean;
	uploadRole: boolean;
	username: string;
	videoConversionRole: boolean;
	folder?: number[];
}

export interface Users {
	user?: User[];
}

export interface VideoConversion {
	audioTrackId?: number;
	bitRate?: number;
	id: string;
}

export interface VideoInfo {
	id: string;
	audioTrack?: AudioTrack[];
	captions?: Captions[];
	conversion?: VideoConversion[];
}

export interface Videos {
	video?: Child[];
}

export interface OpenSubsonicExtensions {
	name: string;
	versions: number[];
}

// OpenSubsonic Extensions

export interface TokenInfo {
	username: string;
}

export interface LyricsList {
	structuredLyrics?: StructuredLyrics[];
}

export interface StructuredLyrics {
	lang: string;
	synced: boolean;
	line: Line[];
	displayArtist?: string;
	displayTitle?: string;
	offset?: number;
	kind?: "main" | "translation" | "pronunciation";
	agents?: Agent[];
	cueLine?: CueLine[];
}

export interface Line {
	value: string;
	start?: number;
	end?: number;
}

export interface Agent {
	id: string;
	role: "main" | "voice" | "bg" | "group";
	name?: string;
}

export interface CueLine {
	index: number;
	start?: number;
	end?: number;
	value: string;
	agentId?: string;
	cue: Cue[];
}

export interface Cue {
	start: number;
	end?: number;
	byteStart: number;
	byteEnd: number;
	value: string;
}

export interface SonicMatch {
	entry: Child;
	similarity: number;
}

export interface ClientInfo {
	name: string;
	platform: string;
	maxAudioBitrate?: number;
	maxTranscodingAudioBitrate?: number;
	directPlayProfiles?: DirectPlayProfile[];
	transcodingProfiles?: TranscodingProfile[];
	codecProfiles?: CodecProfile[];
}

export interface DirectPlayProfile {
	containers: string[];
	audioCodecs: string[];
	protocols: ("http" | "hls")[];
	maxAudioChannels?: number;
}

export interface TranscodingProfile {
	container: string;
	audioCodec: string;
	protocol: "http" | "hls";
	maxAudioChannels?: number;
}

export interface CodecProfile {
	type: "AudioCodec";
	name: string;
	limitations?: Limitation[];
}

export interface Limitation {
	name: "audioChannels" | "audioBitrate" | "audioProfile" | "audioSamplerate" | "audioBitdepth";
	comparison: "Equals" | "NotEquals" | "LessThanEqual" | "GreaterThanEqual";
	values: string[];
	required: boolean;
}

export interface StreamDetails {
	protocol: "http" | "hls";
	container: string;
	codec: string;
	audioChannels?: number;
	audioBitrate?: number;
	audioProfile?: string;
	audioSamplerate?: number;
	audioBitdepth?: number;
}

export interface TranscodeDecision {
	canDirectPlay: boolean;
	canTranscode: boolean;
	transcodeReason?: string[];
	errorReason?: string;
	transcodeParams?: string;
	sourceStream?: StreamDetails;
	transcodeStream?: StreamDetails;
}
