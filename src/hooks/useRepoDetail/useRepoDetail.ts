import { useQuery } from '@tanstack/react-query';
import {
  fetchRepo,
  fetchRepoIssues,
  fetchLatestRelease,
  fetchReadme,
} from "@/api";

const STALE = 1000 * 60 * 5; // 5 min

export function useRepo(owner: string | undefined, name: string | undefined) {
  return useQuery({
    queryKey: ['repo', owner, name],
    queryFn: () => fetchRepo(owner!, name!),
    enabled: Boolean(owner && name),
    staleTime: STALE,
  });
}

export function useRepoIssues(owner: string | undefined, name: string | undefined) {
  return useQuery({
    queryKey: ['repo', owner, name, 'issues'],
    queryFn: () => fetchRepoIssues(owner!, name!, 3),
    enabled: Boolean(owner && name),
    staleTime: STALE,
  });
}

export function useRepoRelease(owner: string | undefined, name: string | undefined) {
  return useQuery({
    queryKey: ['repo', owner, name, 'release'],
    queryFn: () => fetchLatestRelease(owner!, name!),
    enabled: Boolean(owner && name),
    staleTime: STALE,
  });
}

export function useRepoReadme(owner: string | undefined, name: string | undefined) {
  return useQuery({
    queryKey: ['repo', owner, name, 'readme'],
    queryFn: () => fetchReadme(owner!, name!),
    enabled: Boolean(owner && name),
    staleTime: STALE,
  });
}
