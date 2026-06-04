export type AppRole = "admin" | "customer";

export type AuthUser = {
  id?: string;
  token: string;
  email: string;
  fullName: string;
  role: AppRole;
};

const AUTH_TOKEN_KEY = "token";
const AUTH_USER_KEY = "user";

export const API_BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8081/api";

function isBrowser() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function dispatchAuthChange() {
  if (!isBrowser()) return;
  window.dispatchEvent(new Event("auth-change"));
}

export function getToken() {
  if (!isBrowser()) return null;
  return window.localStorage.getItem(AUTH_TOKEN_KEY);
}

export function getStoredUser(): AuthUser | null {
  if (!isBrowser()) return null;
  const stored = window.localStorage.getItem(AUTH_USER_KEY);
  if (!stored) return null;

  try {
    return JSON.parse(stored) as AuthUser;
  } catch {
    return null;
  }
}

export function setAuth(user: AuthUser) {
  if (!isBrowser()) return;
  window.localStorage.setItem(AUTH_TOKEN_KEY, user.token);
  window.localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
  dispatchAuthChange();
}

export function clearAuth() {
  if (!isBrowser()) return;
  window.localStorage.removeItem(AUTH_TOKEN_KEY);
  window.localStorage.removeItem(AUTH_USER_KEY);
  dispatchAuthChange();
}

function redirectToLogin() {
  if (!isBrowser()) return;
  window.location.href = "/login";
}

export function normalizeRole(role?: string): AppRole {
  const normalized = (role ?? "").toUpperCase();
  if (normalized.includes("ADMIN")) return "admin";
  return "customer";
}

export type ApiRequestOptions = {
  method?: string;
  headers?: HeadersInit;
  body?: unknown;
  auth?: boolean;
};

export async function apiFetch<T = unknown>(path: string, options: ApiRequestOptions = {}) {
  const { method = "GET", headers = {}, body, auth = true } = options;
  const url = path.startsWith("http") ? path : `${API_BASE_URL}${path.startsWith("/") ? "" : "/"}${path}`;

  const requestHeaders: HeadersInit = {
    ...headers,
  };

  if (body != null) {
    requestHeaders["Content-Type"] = "application/json";
  }

  if (auth) {
    const token = getToken();
    if (!token) {
      clearAuth();
      redirectToLogin();
      throw new Error("Authentication required");
    }
    requestHeaders["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    method,
    headers: requestHeaders,
    body: body != null ? JSON.stringify(body) : undefined,
  });

  if (response.status === 401) {
    clearAuth();
    redirectToLogin();
    throw new Error("Unauthorized");
  }

  const text = await response.text();
  const data = text ? JSON.parse(text) : null;

  if (!response.ok) {
    const message = data?.message || data?.error || response.statusText;
    throw new Error(message);
  }

  return data as T;
}
