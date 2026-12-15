const API_BASE_URL = '/api';

export interface ApiResponse<T> {
    data: T;
    status: number;
    headers: Headers;
    response: Response;
}

export type QueryParams = Record<string, string | number | boolean | null | undefined>;

export interface ApiRequestOptions extends Omit<RequestInit, 'body' | 'method'> {
    params?: QueryParams;
    body?: unknown;
}

export class ApiError extends Error {
    readonly status: number;
    readonly statusText: string;
    readonly data: unknown;
    readonly response: Response;

    constructor(message: string, response: Response, data: unknown) {
        super(message);
        this.name = 'ApiError';
        this.status = response.status;
        this.statusText = response.statusText;
        this.data = data;
        this.response = response;
    }
}

function buildUrl(path: string, params?: QueryParams): string {
    const isAbsolute = /^https?:\/\//i.test(path);
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const base = isAbsolute ? path : `${API_BASE_URL}${normalizedPath}`;

    if (!params) {
        return base;
    }

    const searchParams = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
        if (value !== undefined && value !== null) {
            searchParams.append(key, String(value));
        }
    }

    const query = searchParams.toString();
    if (!query) {
        return base;
    }

    return `${base}${base.includes('?') ? '&' : '?'}${query}`;
}

function isRawBody(body: unknown): body is BodyInit {
    return (
        typeof body === 'string' ||
        body instanceof FormData ||
        body instanceof URLSearchParams ||
        body instanceof Blob ||
        body instanceof ArrayBuffer ||
        ArrayBuffer.isView(body)
    );
}

async function parseResponseBody(response: Response): Promise<unknown> {
    if (response.status === 204) {
        return null;
    }

    const text = await response.text();
    if (!text) {
        return null;
    }

    const contentType = response.headers.get('content-type') ?? '';
    if (contentType.includes('application/json')) {
        return JSON.parse(text) as unknown;
    }

    try {
        return JSON.parse(text) as unknown;
    } catch {
        return text;
    }
}

function extractErrorMessage(data: unknown, response: Response): string {
    if (data && typeof data === 'object' && 'message' in data) {
        const { message } = data as { message: unknown };
        if (Array.isArray(message)) {
            return message.join(', ');
        }
        if (typeof message === 'string' && message.length > 0) {
            return message;
        }
    }

    return `Request failed with status ${response.status}`;
}

export async function request<T = unknown>(
    path: string,
    options: ApiRequestOptions & { method?: string } = {},
): Promise<ApiResponse<T>> {
    const { params, body, headers: customHeaders, ...init } = options;
    const headers = new Headers(customHeaders);

    let serializedBody: BodyInit | undefined;
    if (body !== undefined) {
        if (isRawBody(body)) {
            serializedBody = body;
        } else {
            serializedBody = JSON.stringify(body);
            if (!headers.has('Content-Type')) {
                headers.set('Content-Type', 'application/json');
            }
        }
    }

    const response = await fetch(buildUrl(path, params), {
        ...init,
        headers,
        body: serializedBody,
    });

    const data = await parseResponseBody(response);

    if (!response.ok) {
        throw new ApiError(extractErrorMessage(data, response), response, data);
    }

    return {
        data: data as T,
        status: response.status,
        headers: response.headers,
        response,
    };
}

export const api = {
    request,
    get<T = unknown>(path: string, options?: ApiRequestOptions): Promise<ApiResponse<T>> {
        return request<T>(path, { ...options, method: 'GET' });
    },
    post<T = unknown>(
        path: string,
        body?: unknown,
        options?: ApiRequestOptions,
    ): Promise<ApiResponse<T>> {
        return request<T>(path, { ...options, method: 'POST', body });
    },
    put<T = unknown>(
        path: string,
        body?: unknown,
        options?: ApiRequestOptions,
    ): Promise<ApiResponse<T>> {
        return request<T>(path, { ...options, method: 'PUT', body });
    },
    patch<T = unknown>(
        path: string,
        body?: unknown,
        options?: ApiRequestOptions,
    ): Promise<ApiResponse<T>> {
        return request<T>(path, { ...options, method: 'PATCH', body });
    },
    delete<T = unknown>(path: string, options?: ApiRequestOptions): Promise<ApiResponse<T>> {
        return request<T>(path, { ...options, method: 'DELETE' });
    },
};
