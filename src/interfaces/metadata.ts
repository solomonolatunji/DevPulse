export interface WakaTimeMetadata {
  id: string;
  name: string;
  color: string;
}

export interface WakaTimeMetadataResponse {
  data: WakaTimeMetadata[];
}

export interface WakaTimeMachine {
  id: string;
  name: string;
  ip: string;
  last_seen_at: string;
  timezone: string;
  created_at: string;
}

export interface WakaTimeMachinesResponse {
  data: WakaTimeMachine[];
}

export interface WakaTimeHeartbeat {
  id: string;
  entity: string;
  type: string;
  project: string;
  language: string | null;
  is_ai: boolean;
  ai_line_changes?: number | null;
  human_line_changes?: number | null;
  ai_input_tokens?: number;
  ai_output_tokens?: number;
  ai_prompt_length?: number;
  ai_session?: string;
  ai_subscription_plan?: string | null;
  time: number;
  lines?: number;
  lineno?: number;
  cursorpos?: number;
  is_write?: boolean;
}

export interface WakaTimeHeartbeatsResponse {
  data: WakaTimeHeartbeat[];
}

export interface WakaTimeUserAgent {
  id: string;
  editor?: string;
  os?: string;
  version?: string;
  value?: string;
  is_browser_extension?: boolean;
  is_desktop_app?: boolean;
  last_seen_at?: string;
  created_at?: string;
}

export interface WakaTimeUserAgentsResponse {
  data: WakaTimeUserAgent[];
  page?: number;
  total_pages?: number;
  total?: number;
}

export interface WakaTimeDataDump {
  id: string;
  type: 'daily' | 'heartbeats' | string;
  status: string;
  percent_complete?: number;
  download_url?: string | null;
  expires?: string | null;
  is_processing?: boolean;
  is_stuck?: boolean;
  has_failed?: boolean;
  created_at?: string;
}

export interface WakaTimeDataDumpsResponse {
  data: WakaTimeDataDump[];
}

export interface CreateDataDumpPayload {
  type?: 'daily' | 'heartbeats';
  email_when_finished?: boolean;
}
