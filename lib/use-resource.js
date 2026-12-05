'use client';
import { useEffect, useState } from 'react';
import { api } from './api';

export function useResource(path) {
  const [state, setState] = useState({});
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    if (!path) return;
    const controller = new AbortController();
    api(path, { signal: controller.signal })
      .then(data => { if (!controller.signal.aborted) setState({ path, revision, data }); })
      .catch(error => { if (!controller.signal.aborted) setState({ path, revision, error }); });
    return () => controller.abort();
  }, [path, revision]);
  const loading = Boolean(path) && (state.path !== path || state.revision !== revision);
  return { data: !path || loading ? undefined : state.data, error: !path || loading ? undefined : state.error,
    loading, retry: () => setRevision(value => value + 1) };
}
