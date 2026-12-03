import { ApiErrorResponse, ApiMeta, ApiSuccessResponse, UserDto } from '@strata/shared';
import { useAuthStore } from '@/stores/auth.store';

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') || 'http://localhost:4000';

export class ApiClientError extends Error {
  public readonly status: number;
  public readonly code: string;
  public readonly details?: unknown;

  constructor(status: number, code: string, message: string, details?: unknown) {
    super(message);
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

function readCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match?.[1] ? decodeURIComponent(match[1]) : null;
}

let refreshPromise: Promise<string | null> | null = null;

async function ensureCsrfToken(): Promise<string | null> {
  const storeToken = useAuthStore.getState().csrfToken;
  const cookieToken = readCookie('strata_csrf');
  if (cookieToken || storeToken) {
    return cookieToken ?? storeToken;
  }
  try {
    const res = await fetch(`${API_BASE_URL}/api/auth/csrf`, {
      method: 'GET',
      credentials: 'include',
    });
    if (!res.ok) return null;
    const json = (await res.json()) as ApiSuccessResponse<{ csrfToken: string }>;
    return json.data.csrfToken;
  } catch {
    return null;
  }
}

export async function refreshAccessToken(): Promise<string | null> {
  if (refreshPromise) return refreshPromise;

  refreshPromise = (async () => {
    try {
      const csrf = await ensureCsrfToken();
      const res = await fetch(`${API_BASE_URL}/api/auth/refresh`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          ...(csrf ? { 'X-CSRF-Token': csrf } : {}),
        },
      });

      if (!res.ok) {
        useAuthStore.getState().clearSession();
        return null;
      }

      const json = (await res.json()) as ApiSuccessResponse<{
        accessToken: string;
        csrfToken: string;
        user: UserDto;
      }>;

      useAuthStore.getState().setSession({
        accessToken: json.data.accessToken,
        csrfToken: json.data.csrfToken,
        user: json.data.user,
      });

      return json.data.accessToken;
    } catch {
      return null;
    } finally {
      refreshPromise = null;
    }
  })();

  return refreshPromise;
}

interface RequestOptions extends Omit<RequestInit, 'body'> {
  body?: unknown;
  orgId?: string | null;
  skipAuth?: boolean;
  isMultipart?: boolean;
}

export async function apiRequest<T>(
  path: string,
  options: RequestOptions = {},
  isRetry = false
): Promise<{ data: T; meta?: ApiMeta }> {
  const state = useAuthStore.getState();
  const headers = new Headers(options.headers);

  if (!options.isMultipart && options.body !== undefined) {
    headers.set('Content-Type', 'application/json');
  }

  if (!options.skipAuth && state.accessToken) {
    headers.set('Authorization', `Bearer ${state.accessToken}`);
  }

  const effectiveOrgId = options.orgId !== undefined ? options.orgId : state.activeOrgId;
  if (effectiveOrgId) {
    headers.set('X-Organization-Id', effectiveOrgId);
  }

  const csrf = readCookie('strata_csrf') ?? state.csrfToken;
  if (csrf) {
    headers.set('X-CSRF-Token', csrf);
  }

  let res: Response;
  try {
    res = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      credentials: 'include',
      headers,
      body: options.isMultipart
        ? (options.body as BodyInit)
        : options.body !== undefined
          ? JSON.stringify(options.body)
          : undefined,
    });
  } catch {
    const isRemoteHttpsCallingLocal =
      typeof window !== 'undefined' &&
      window.location.protocol === 'https:' &&
      API_BASE_URL.startsWith('http://localhost');
    throw new ApiClientError(
      0,
      'NETWORK_ERROR',
      isRemoteHttpsCallingLocal
        ? `API requests from ${window.location.origin} are pointing to ${API_BASE_URL}. Set NEXT_PUBLIC_API_URL and NEXT_PUBLIC_SOCKET_URL in your hosting environment to your deployed backend URL.`
        : `Cannot connect to API server at ${API_BASE_URL}. Please ensure the backend server is running.`
    );
  }

  if (res.status === 401 && !options.skipAuth && !isRetry && !path.startsWith('/api/auth/refresh')) {
    const refreshed = await refreshAccessToken();
    if (refreshed) {
      return apiRequest<T>(path, options, true);
    }
  }

  const payload = (await res.json().catch(() => null)) as
    | ApiSuccessResponse<T>
    | ApiErrorResponse
    | null;

  if (!res.ok || !payload || !payload.success) {
    const errObj = payload && !payload.success ? payload.error : null;
    throw new ApiClientError(
      res.status,
      errObj?.code ?? 'REQUEST_FAILED',
      errObj?.message ?? `Request failed with status ${res.status}`,
      errObj?.details
    );
  }

  return { data: payload.data, meta: payload.meta };
}

export const api = {
  get: <T>(path: string, options?: RequestOptions) =>
    apiRequest<T>(path, { ...options, method: 'GET' }),
  post: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    apiRequest<T>(path, { ...options, method: 'POST', body }),
  patch: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    apiRequest<T>(path, { ...options, method: 'PATCH', body }),
  delete: <T>(path: string, options?: RequestOptions) =>
    apiRequest<T>(path, { ...options, method: 'DELETE' }),
  upload: <T>(path: string, formData: FormData, options?: RequestOptions) =>
    apiRequest<T>(path, { ...options, method: 'POST', body: formData, isMultipart: true }),
};
