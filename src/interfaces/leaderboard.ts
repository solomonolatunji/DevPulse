export interface LeaderboardUserProfile {
  id: string;
  email?: string;
  username?: string;
  full_name?: string;
  display_name?: string;
  created_at?: string;
  website?: string;
  human_readable_website?: string;
  is_hireable?: boolean;
  photo?: string;
  is_email_public?: boolean;
  photo_public?: boolean;
  is_photo_public?: boolean;
  city?: {
    country_code: string;
    name: string;
    state: string;
    title: string;
  };
}

export interface LeaderboardUser {
  rank: number | null;
  running_total: {
    total_seconds: number;
    human_readable_total: string;
    daily_average: number;
    human_readable_daily_average: string;
    languages: {
      name: string;
      total_seconds: number;
    }[];
    ai_line_changes_total?: number;
    ai_agent_line_changes?: { [agent: string]: number };
  };
  user: LeaderboardUserProfile;
}

export interface CurrentLeaderboardUser {
  rank: number | null;
  page: number | null;
  user: LeaderboardUserProfile;
}

export interface WakaTimeLeaderboard {
  data: LeaderboardUser[];
  current_user?: CurrentLeaderboardUser;
  page: number;
  total_pages: number;
  range: {
    start_date: string;
    start_text: string;
    end_date: string;
    end_text: string;
  };
}

export interface WakaTimePrivateLeaderboard {
  id: string;
  name: string;
  time_range?: string;
  members_count?: number;
  can_current_user_delete?: boolean;
  has_available_seat?: boolean;
  created_at?: string;
  modified_at?: string;
  last_synced_at?: string;
}

export interface WakaTimePrivateLeaderboardsResponse {
  data: WakaTimePrivateLeaderboard[];
  page?: number;
  total_pages?: number;
  total?: number;
}
