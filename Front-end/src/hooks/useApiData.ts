import { useEffect, useState } from "react";
import type { DependencyList } from "react";

interface ApiState<T> {
  data: T | null;
  loading: boolean;
  failed: boolean;
}

interface ApiOptions<T> {
  isValid?: (data: T | null) => boolean;
  deps?: DependencyList;
}

const INITIAL_STATE = { data: null, loading: true, failed: false };

/**
 * Loads data from one of the functions in src/api and tracks its state.
 * Requests are aborted on unmount, so no state is set after navigating away.
 *
 * By default, only arrays count as valid. Changes to deps trigger a reload.
 */
export function useApiData<T>(
  load: (options: { signal: AbortSignal }) => Promise<T | null>,
  { isValid = Array.isArray, deps = [] }: ApiOptions<T> = {},
): ApiState<T> {
  const [state, setState] = useState<ApiState<T>>(INITIAL_STATE);

  useEffect(() => {
    const controller = new AbortController();
    setState(INITIAL_STATE);

    load({ signal: controller.signal })
      .then((data) => {
        if (controller.signal.aborted) return;
        const valid = isValid(data);
        setState({ data: valid ? data : null, loading: false, failed: !valid });
      })
      .catch((error) => {
        if (controller.signal.aborted) return;
        console.error("Failed to load data:", error);
        setState({ data: null, loading: false, failed: true });
      });

    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return state;
}
