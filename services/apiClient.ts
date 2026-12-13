import type { ApiResponse } from "@/types/portfolio";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1";

export class ApiError extends Error {
  status: number;
  errors?: Array<{ field: string; message: string }>;

  constructor(
    status: number,
    message: string,
    errors?: Array<{ field: string; message: string }>
  ) {
    super(message);
    this.status = status;
    this.errors = errors;
  }
}

interface FetchOptions extends RequestInit {
  revalidate?: number | false;
}

export async function apiRequest<T>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<ApiResponse<T>> {
  const { revalidate, headers, ...rest } = options;
  const url = `${API_BASE_URL}${endpoint}`;

  const fetchInit: RequestInit & { next?: { revalidate?: number | false } } = {
    ...rest,
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
  };

  if (revalidate !== undefined && (!rest.method || rest.method === "GET")) {
    fetchInit.next = { revalidate };
  }

  const response = await fetch(url, fetchInit);
  let payload: ApiResponse<T> | null = null;

  try {
    payload = (await response.json()) as ApiResponse<T>;
  } catch {
    throw new ApiError(response.status, "Unable to parse server response");
  }

  if (!response.ok || !payload.success) {
    const errorData = payload.data as
      | { errors?: Array<{ field: string; message: string }> }
      | null
      | undefined;
    throw new ApiError(
      response.status,
      payload.message || "Request failed",
      errorData?.errors
    );
  }

  return payload;
}
