/**
 * Lightweight fetch wrapper configured for a Python / Django REST Framework backend.
 *
 * Required Django settings (settings.py) when connecting from http://localhost:5173:
 *
 *   INSTALLED_APPS = [..., "corsheaders", "rest_framework"]
 *   MIDDLEWARE = ["corsheaders.middleware.CorsMiddleware", ...]  # place before CommonMiddleware
 *   CORS_ALLOWED_ORIGINS = ["http://localhost:5173"]
 *   CSRF_TRUSTED_ORIGINS = ["http://localhost:5173"]
 *   CORS_ALLOW_CREDENTIALS = True
 */

const RAW_BASE_URL =
  import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, "") || "/api";

const UNSAFE_HTTP_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

export class ApiError extends Error {
  status: number;
  data: unknown;

  constructor(message: string, status: number, data?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

/**
 * Reads a cookie by name from document.cookie (used to forward Django's csrftoken cookie).
 */
export function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const cookies = document.cookie ? document.cookie.split("; ") : [];
  for (const entry of cookies) {
    const eqIndex = entry.indexOf("=");
    if (eqIndex === -1) continue;
    const key = decodeURIComponent(entry.slice(0, eqIndex));
    if (key === name) {
      return decodeURIComponent(entry.slice(eqIndex + 1));
    }
  }
  return null;
}

function buildUrl(endpoint: string): string {
  const cleanEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  // Avoid duplicating /api if base URL already ends with /api and endpoint starts with /api/
  if (RAW_BASE_URL.endsWith("/api") && cleanEndpoint.startsWith("/api/")) {
    return `${RAW_BASE_URL}${cleanEndpoint.slice(4)}`;
  }
  return `${RAW_BASE_URL}${cleanEndpoint}`;
}

export async function apiRequest<TResponse = unknown>(
  endpoint: string,
  options: RequestInit = {}
): Promise<TResponse> {
  const method = (options.method || "GET").toUpperCase();
  const headers = new Headers(options.headers);

  if (!headers.has("Content-Type") && options.body !== undefined) {
    headers.set("Content-Type", "application/json");
  }
  headers.set("Accept", "application/json");

  if (UNSAFE_HTTP_METHODS.has(method)) {
    const csrfToken = getCookie("csrftoken");
    if (csrfToken) {
      headers.set("X-CSRFToken", csrfToken);
    }
  }

  const response = await fetch(buildUrl(endpoint), {
    ...options,
    method,
    headers,
    // Required so Django session & csrftoken cookies are sent cross-origin
    credentials: "include",
  });

  const contentType = response.headers.get("content-type") || "";
  const payload = contentType.includes("application/json")
    ? await response.json().catch(() => null)
    : await response.text().catch(() => null);

  if (!response.ok) {
    throw new ApiError(
      `API request failed with status ${response.status}`,
      response.status,
      payload
    );
  }

  return payload as TResponse;
}

export function apiPost<TResponse = unknown, TBody = unknown>(
  endpoint: string,
  body: TBody,
  options: Omit<RequestInit, "method" | "body"> = {}
): Promise<TResponse> {
  return apiRequest<TResponse>(endpoint, {
    ...options,
    method: "POST",
    body: JSON.stringify(body),
  });
}
