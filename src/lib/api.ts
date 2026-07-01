let accessToken: string | null = null;

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? "";

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public payload?: unknown
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export function setAccessToken(token: string | null) {
  accessToken = token;
}

function buildHeaders(headers?: HeadersInit, hasBody = false): HeadersInit {
  const output: Record<string, string> = {};
  if (hasBody) output["Content-Type"] = "application/json";
  if (accessToken) output.Authorization = `Bearer ${accessToken}`;
  return { ...output, ...(headers as Record<string, string> | undefined) };
}

async function parseResponse<T>(response: Response): Promise<T> {
  const contentType = response.headers.get("Content-Type") ?? "";
  const isJson = contentType.includes("application/json");
  const payload = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      typeof payload === "object" &&
      payload !== null &&
      "detail" in payload &&
      typeof payload.detail === "string"
        ? payload.detail
        : typeof payload === "string" && payload
          ? payload
          : `Request failed with status ${response.status}`;
    throw new ApiError(response.status, message, payload);
  }

  return payload as T;
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const hasBody = init.body !== undefined;
  const response = await fetch(`${apiBaseUrl}${path}`, {
    ...init,
    headers: buildHeaders(init.headers, hasBody)
  });
  return parseResponse<T>(response);
}

export const api = {
  get<T>(path: string) {
    return request<T>(path);
  },
  post<T>(path: string, body?: unknown) {
    return request<T>(path, {
      method: "POST",
      body: body === undefined ? undefined : JSON.stringify(body)
    });
  },
  patch<T>(path: string, body: unknown) {
    return request<T>(path, {
      method: "PATCH",
      body: JSON.stringify(body)
    });
  },
  async downloadCsv(path: string) {
    const response = await fetch(`${apiBaseUrl}${path}`, {
      headers: buildHeaders()
    });
    if (!response.ok) {
      throw new ApiError(response.status, `CSV export failed with status ${response.status}`);
    }
    return response.text();
  }
};
