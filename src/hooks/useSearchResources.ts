import { useEffect, useState } from 'react';
import { areAllChunksLoaded, ensureAllChunks } from '../data/chunks';
import { ensureSearchIndex, isSearchIndexReady } from '../data/search';
import { useCorpusVersion } from '../store/corpus';

/** Shared readiness and retry behavior for lyric search in every search surface. */
export function useSearchResources(enabled: boolean) {
  useCorpusVersion();
  const [attempt, setAttempt] = useState(0);
  const [failedAttempt, setFailedAttempt] = useState<number | null>(null);
  const ready = areAllChunksLoaded() && isSearchIndexReady();

  useEffect(() => {
    if (!enabled || ready) return;
    let active = true;
    void Promise.all([ensureAllChunks(), ensureSearchIndex()]).catch(() => {
      if (active) setFailedAttempt(attempt);
    });
    return () => { active = false; };
  }, [enabled, ready, attempt]);

  const failed = enabled && !ready && failedAttempt === attempt;
  return {
    ready,
    failed,
    loading: enabled && !ready && !failed,
    retry: () => setAttempt((value) => value + 1),
  };
}
