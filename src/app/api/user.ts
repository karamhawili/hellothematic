import { request } from "./api";
import { Song } from "./songs";

export async function getUser(): Promise<User> {
  return request("/account");
}

export async function getPlaylists(id: string): Promise<Playlist[]> {
  const data = await request<Playlists>(`/users/${id}/playlists`);
  return data.items;
}

interface Playlists {
  items: Playlist[];
  current_count: number;
  total: number;
  limit: number;
  offset: number;
}

export interface Playlist {
  id: number;
  name: string;
  description: string;
  public: boolean;
  stack_rank: null;
  project_songs_count: number;
  project_type: string;
  created_at: Date;
  updated_at: Date;
  created_at_formatted: string;
  updated_at_formatted: string;
  class_name: string;
  deleted: boolean;
  featured: boolean;
  art_file_url: string;
  thumbnail_art_file_url: string;
  user: User;
  pickups: any[];
  songs: Song[];
  themes: any[];
  saved: boolean;
}

export interface User {
  id: number;
  user_type: string;
  profile_name: string;
  email: string;
  bio: string;
  soundcloud_url: null;
  request_clear_cache: null;
  youtube_url: null;
  youtube_urls: string[];
  facebook_url: null;
  instagram_url: string;
  twitter_url: null;
  spotify_url: string;
  website_url: null;
  tiktok_url: null;
  twitch_url: null;
  city: string;
  state: string;
  country: string;
  username: null;
  points: number;
  receive_license_link_emails: boolean;
  followers_count: number;
  following_count: number;
  preferred_youtube_account_id: null;
  sign_in_count: number;
  whitelisted: boolean;
  whats_new_checked_at: null;
  signup_status: string;
  birthday: Date;
  last_sign_in_at: Date;
  contact_email: string;
  creative_asset_dollar_balance: string;
  discord_username: string;
  discord_discriminator: string;
  user_type_description: null;
  onboarding_survey_taken: boolean;
  sign_in_count_as_premium: number;
  created_at: Date;
  updated_at: Date;
  created_at_formatted: string;
  updated_at_formatted: string;
  class_name: string;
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
  is_current_team_owner_pro: boolean;
  servicebot_hmac: string;
  churnkey_hmac: string;
  stripe_id: string;
  subscription_id: null;
  subscription_service: null;
  subscription_tier: null;
  subscription_started_at: null;
  subscription_ended_at: null;
  subscription_status: null;
  videos_count: null;
  subscribers_count: null;
  auth_token: string;
}
