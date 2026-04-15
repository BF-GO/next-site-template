export type ApiMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export type ApiRequestOptions = {
  method?: ApiMethod;
  headers?: HeadersInit;
  body?: BodyInit | null;
  cache?: RequestCache;
  next?: {
    revalidate?: number | false;
    tags?: string[];
  };
};

export type ApiErrorPayload = {
  message?: string;
  error?: string;
  statusCode?: number;
};
