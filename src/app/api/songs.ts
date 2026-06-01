import { request } from "./api";

export async function getWeeklyMatches(): Promise<Song[]> {
  const data = await request<WeeklyMatches>("/songs/weekly_matches");
  return data.items;
}

export interface WeeklyMatches {
  items: Song[];
  extra_data: ExtraData;
  current_count: number;
  total: number;
  limit: number;
  offset: number;
}

export interface Song {
  id: number;
  song_popularity: number;
  name: string;
  description: string;
  duration: string;
  duration_in_seconds: number;
  bpm: number;
  instrumental_only: boolean;
  status: Status;
  restricted_status: null;
  restricted: boolean;
  explicit: boolean;
  cover: boolean;
  remix: boolean;
  beat_purchased: boolean;
  samples_used: boolean;
  graduated: boolean;
  showable_song_matches_count: number;
  has_instrumental_song_file: boolean;
  instrumental_song_file: InstrumentalSongFile | null;
  access_tier: AccessTier;
  upvote_ratio: null | string;
  artist_id: number;
  artist_name: string;
  artist_image_url: string;
  artist_image_vibrant_color: null;
  album_id: number;
  album_name: string;
  album_art_url: string;
  album_art_thumbnail_url: string;
  album_guid: null;
  is_early_access: boolean;
  released_at: Date;
  live_at: Date;
  expired_at: null;
  created_at: Date;
  expire_requested_at: null;
  song_type: SongType;
  downloaded: boolean;
  downloadable: boolean;
  is_presaved: boolean;
  lyrics: string;
  youtube_url: string;
  has_wav_song_file: boolean;
  pex_status: PexStatus;
  bookmarked: boolean;
  new: boolean;
  featured: boolean;
  soundcloud_url: string;
  exclude_from_content_id: boolean;
  play_count: number;
  download_count: number;
  bookmark_count: number;
  popularity: number;
  youtube_video: null;
  creators: Creator[];
  track_number: number;
  additional_credits: string;
  stack_rank: null;
  spotify_url: string;
  itunes_url: string;
  lift_count: number;
  song_assets: SongAsset[];
  total_creators_count: number;
  recent_creator_ids: string;
  custom_promo_link: string;
  promo_type: PromoType;
}

interface ExtraData {}

type AccessTier = "free";

interface Creator {
  id: number;
  user_type: UserType;
  profile_name: string;
  email: string;
  bio: null | string;
  soundcloud_url: null | string;
  request_clear_cache: boolean | null;
  youtube_url: null | string;
  youtube_urls: string[];
  facebook_url: null | string;
  instagram_url: null | string;
  twitter_url: null | string;
  spotify_url: null | string;
  website_url: null;
  tiktok_url: null;
  twitch_url: null;
  city: null | string;
  state: null | string;
  country: string;
  username: null;
  points: number;
  receive_license_link_emails: boolean;
  followers_count: number;
  saved_filters: ExtraData;
  following_count: number;
  preferred_youtube_account_id: null;
  created_at: Date;
  updated_at: Date;
  created_at_formatted: string;
  updated_at_formatted: string;
  class_name: CreatorClassName;
  can: Can;
  profile_image_url: string;
  banner_image_url: null;
  subscribed: boolean;
  subscription_paused: boolean;
  is_premium: boolean;
  is_premium_lite: boolean;
  is_pro: boolean;
  premium_before_pro_release: boolean;
  before_premium_release: boolean;
  following: null;
  is_verified: boolean;
  songs_user_can_download: number;
  is_current_team_owner_pro: null;
}

interface Can {
  edit: boolean;
  delete: boolean;
}

type CreatorClassName = "User";

type UserType = "creator";

interface InstrumentalSongFile {
  id: number;
  url: string;
  attach_to_relationship: string;
  file_type: string;
  status: string;
  name: string;
  created_at: Date;
  updated_at: Date;
  created_at_formatted: AtedAtFormatted;
  updated_at_formatted: AtedAtFormatted;
  class_name: string;
  can: Can;
}

type AtedAtFormatted = "about 1 year";

type PexStatus = "disabled";

type PromoType = "default" | "spotify" | "youtube";

interface SongAsset {
  id: number;
  song_id: number;
  asset_id: string;
  created_at: Date;
  updated_at: Date;
  created_at_formatted: AtedAtFormatted;
  updated_at_formatted: AtedAtFormatted;
  class_name: SongAssetClassName;
  can: Can;
}

type SongAssetClassName = "SongAsset";

type SongType = "normal";

type Status = "live";
