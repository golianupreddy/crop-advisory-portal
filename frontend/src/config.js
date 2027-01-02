// One place for the backend address, shared by api.js and services/syncService.js.
// Priority: VITE_API_URL, then the older VITE_API_BASE_URL, then a safe default.
// A production build (web or Capacitor APK) without either variable talks to Render,
// not to 127.0.0.1, which would silently fail on a phone.
const fromEnv = import.meta.env.VITE_API_URL || import.meta.env.VITE_API_BASE_URL || "";
const fallback = import.meta.env.PROD
  ? "https://crop-advisory-portal.onrender.com"
  : "http://127.0.0.1:8000";

export const API_BASE = (fromEnv || fallback).replace(/\/+$/, "");