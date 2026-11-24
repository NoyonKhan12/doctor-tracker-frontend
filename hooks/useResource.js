import { useCallback, useEffect, useRef, useState } from "react";
import api, { getApiError } from "@/lib/api";

const responseCache = new Map();

export function clearResourceCache(prefix = "") {
  for (const key of responseCache.keys()) {
    if (key.startsWith(prefix)) responseCache.delete(key);
  }
}

export function useResource(url, params = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(Boolean(url));
  const [error, setError] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const paramsKey = JSON.stringify(params);
  const cacheKey = url ? `${url}?${paramsKey}` : "";
  const hasDataRef = useRef(false);

  useEffect(() => {
    if (!url) return undefined;

    const controller = new AbortController();
    let active = true;

    const cached = responseCache.get(cacheKey);
    if (cached) {
      setData(cached);
      setError(null);
      setLoading(false);
    } else {
      setLoading(true);
    }

    api
      .get(url, { params: JSON.parse(paramsKey), signal: controller.signal })
      .then((res) => {
        if (!active) return;
        hasDataRef.current = true;
        responseCache.set(cacheKey, res.data);
        setData(res.data);
        setError(null);
      })
      .catch((err) => {
        if (err.code === "ERR_CANCELED" || err.name === "CanceledError") return;
        if (!active) return;
        setError(getApiError(err));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [url, paramsKey, cacheKey, refreshKey]);

  const refresh = useCallback(() => {
    if (cacheKey) responseCache.delete(cacheKey);
    hasDataRef.current = false;
    setRefreshKey((k) => k + 1);
  }, [cacheKey]);

  return { data, loading, error, refresh, setData };
}

export default useResource;
