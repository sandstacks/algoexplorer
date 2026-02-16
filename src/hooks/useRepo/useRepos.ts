import { useQuery } from '@tanstack/react-query';
import { ORG_NAMES } from "@/constants";
import { fetchOrgRepos } from "@/api";

export function useRepos() {
  return useQuery({
    queryKey: ['repos', 'all'],
    queryFn: async () => {
      const results = await Promise.all(ORG_NAMES.map(fetchOrgRepos));
      return results
        .flat()
        .sort(
          (a, b) =>
            new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
        );
    },
    staleTime: 1000 * 60 * 5,
  });
}
