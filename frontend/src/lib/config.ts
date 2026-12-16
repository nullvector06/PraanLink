// Settings read from Vite environment variables at build time (see .env.example).

/** Base URL of the FastAPI backend in ../backend. */
export const BACKEND_URL = (import.meta.env.VITE_BACKEND_URL || "http://localhost:8000").replace(/\/$/, "");

/**
 * Gemini key for the voice features, which talk to Gemini Live straight from the browser.
 * Anything bundled into the frontend is visible to every visitor, so use a key restricted
 * to your site's domain, and never commit it.
 */
export const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "";

/** Set VITE_DEMO_MODE=true for a hosted, UI-only build that runs without the backend. */
export const DEMO_MODE = import.meta.env.VITE_DEMO_MODE === "true";
