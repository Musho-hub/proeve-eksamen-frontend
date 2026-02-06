"use client";

import { useCallback, useState } from "react";
import api from "@/lib/api";
import type { AxiosRequestConfig, Method } from "axios";

interface UseRequestDataReturn<T> {
  /**
   * Runs an HTTP request using the shared `api` (Axios) instance.
   * Returns the parsed response data, or null if the request failed.
   */
  makeRequest: (
    url: string,
    options?: {
      method?: Method;
      body?: unknown;
      config?: AxiosRequestConfig;
    },
  ) => Promise<T | null>;

  // True while a request is in progress.
  loading: boolean;

  // Last successful response data (cleared on error).
  data: T | null;

  // Error message string (null when there is no error).
  error: string | null;
}

function useRequestData<T = any>(): UseRequestDataReturn<T> {
  // Local state managed by the hook (so components using it don't repeat this logic).
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);

  /**
   * useCallback keeps the same function reference between renders.
   * This is useful when the caller puts makeRequest in a dependency array
   * (e.g. inside useEffect) and wants stable behavior.
   */
  const makeRequest = useCallback(
    async (
      url: string,
      options?: {
        method?: Method;
        body?: unknown;
        config?: AxiosRequestConfig;
      },
    ): Promise<T | null> => {
      // Default method is GET if not specified.
      const method = options?.method ?? "GET";

      try {
        setLoading(true);
        setError(null); // clear any previous error before starting a new request

        /**
         * api.request(...) is the generic Axios call that supports any method.
         * - method/url: where and how to send
         * - data: request body (Axios uses `data` for POST/PUT/PATCH payload)
         * - ...(options.config): allows caller to pass headers, params, etc.
         */
        const response = await api.request<T>({
          method,
          url,
          data: options?.body,
          ...(options?.config || {}),
        });

        setData(response.data);
        return response.data;
      } catch (e: any) {
        // Prefer backend message; fall back to Axios/general error message.
        const msg =
          e?.response?.data?.error ||
          e?.response?.data?.message ||
          e?.message ||
          "Request failed";

        setError(msg);

        // Clear old data so UI doesn't show stale data after a failed request.
        setData(null);
        return null;
      } finally {
        // Always turn off loading, whether request succeeded or failed.
        setLoading(false);
      }
    },
    [], // api is an imported singleton; no dependencies needed
  );

  // Components can use this hook like: const { makeRequest, loading, data, error } = useRequestData<MyType>();
  return { makeRequest, loading, data, error };
}

export default useRequestData;
