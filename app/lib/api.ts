const apiBaseUrl = (
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000"
).replace(/\/+$/, "");

export type ApiResult<T = unknown> = {
  status: number | null;
  data: T | null;
  body: string;
  ok: boolean;
};

export async function apiRequest<T = unknown>(
  path: string,
  init?: RequestInit,
): Promise<ApiResult<T>> {
  try {
    const response = await fetch(`${apiBaseUrl}${path}`, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        ...init?.headers,
      },
    });
    const responseText = await response.text();
    let data: T | null = null;

    if (responseText) {
      try {
        data = JSON.parse(responseText) as T;
      } catch {
        data = null;
      }
    }

    return {
      status: response.status,
      data,
      body: responseText
        ? data !== null
          ? JSON.stringify(data, null, 2)
          : responseText
        : "(empty response body)",
      ok: response.ok,
    };
  } catch (error) {
    return {
      status: null,
      data: null,
      body:
        error instanceof Error
          ? error.message
          : "Unable to connect to the API.",
      ok: false,
    };
  }
}

