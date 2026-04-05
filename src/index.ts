// MVVP — Library entry point
// Import components, hooks, and utilities from this barrel export

// Components — Video
export { VideoPlayer } from "./components/videos/VideoPlayer";
export type { VideoPlayerHandle } from "./components/videos/VideoPlayer";
export { MultiViewPlayer } from "./components/videos/MultiViewPlayer";
export type { MultiViewPlayerHandle, MultiViewLayout } from "./components/videos/MultiViewPlayer";
export { ExerciseOverlay } from "./components/videos/ExerciseOverlay";
export { VideoCard } from "./components/videos/VideoCard";

// Components — Auth
export { AuthGate } from "./components/auth/AuthGate";

// Components — Layout
export { Header } from "./components/layout/Header";

// Hooks
export { useAuth } from "./hooks/useAuth";

// Lib — Config
export { APP_DISPLAY_NAME, MESSAGE_PREFIX, SESSION_KEY_PREFIX, ADMIN_TOKEN_KEY } from "./lib/config";

// Lib — API client
export {
  setAdminToken,
  clearAdminToken,
  hasAdminToken,
  fetchVideos,
  fetchVideo,
  createVideo,
  updateVideo,
  deleteVideo,
  patchVideoStatus,
  fetchAdminStats,
} from "./lib/api";
export type {
  ApiVideoAngle,
  ApiVideoChapter,
  ApiVideo,
  AdminStats,
  VideoAngleInput,
  ExerciseInput,
  VideoInput,
} from "./lib/api";

// Lib — Bunny CDN helpers
export { getBunnyHlsUrl, getBunnyThumbnailUrl, isBunnyConfigured } from "./lib/bunny";

// Lib — Feature flags
export { isAuthEnabled, isPaymentEnabled, getAccessMode } from "./lib/features";

// Lib — Supabase
export { supabase, isSupabaseConfigured } from "./lib/supabase";

// Lib — Utils
export { cn } from "./lib/utils";

// Data — Types & helpers
export type { Video, VideoAngle, ExerciseChapter, VideoCategoryKey } from "./data/videos";
export {
  VIDEO_CATEGORIES,
  getAngleHlsUrl,
  getAngleThumbnailUrl,
  getAngleSrc,
  getPrimaryAngle,
  getPrimaryThumbnail,
} from "./data/videos";
