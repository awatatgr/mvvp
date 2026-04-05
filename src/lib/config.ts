// Branding configuration — override via VITE_* environment variables
// thestandard-coach sets these to "THE STANDARD" / "thestandard" for backward compatibility

export const APP_DISPLAY_NAME =
  import.meta.env.VITE_APP_DISPLAY_NAME || "MVVP";

export const MESSAGE_PREFIX =
  import.meta.env.VITE_MESSAGE_PREFIX || "mvvp";

export const SESSION_KEY_PREFIX =
  import.meta.env.VITE_SESSION_KEY_PREFIX || "mvvp";

export const ADMIN_TOKEN_KEY = `${SESSION_KEY_PREFIX}_admin_token`;
