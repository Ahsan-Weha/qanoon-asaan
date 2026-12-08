import { useCallback, useEffect, useRef, useState } from 'react';
import { api } from './api';

// Small in-memory cache so moving between pages feels instant.
const cache = new Map();

export function useFetch(path, { skip = false } = {}) {
  const [state, setState] = useState(() => ({
    data: path && cache.has(path) ? cache.get(path) : null,
    loading: !!path && !skip && !cache.has(path),
    error: null,
  }));
  const [nonce, setNonce] = useState(0);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true; // re-set after React StrictMode's simulated unmount
    return () => {
      mounted.current = false;
    };
  }, []);

  useEffect(() => {
    if (!path || skip) return undefined;
    const ctrl = new AbortController();
    setState((s) => ({ data: cache.get(path) ?? (s.data && cache.has(path) ? s.data : null), loading: !cache.has(path), error: null }));
    api(path, { signal: ctrl.signal })
      .then((data) => {
        cache.set(path, data);
        if (mounted.current) setState({ data, loading: false, error: null });
      })
      .catch((error) => {
        if (error.name === 'AbortError') return;
        if (mounted.current) setState((s) => ({ data: s.data, loading: false, error }));
      });
    return () => ctrl.abort();
  }, [path, skip, nonce]);

  const reload = useCallback(() => {
    cache.delete(path);
    setNonce((n) => n + 1);
  }, [path]);

  return { ...state, reload };
}

export function clearFetchCache() {
  cache.clear();
}
