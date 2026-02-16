import { useState, useMemo, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Filter, Heart, LayoutGrid } from "lucide-react";
import { useFavorites } from "@/context";
import { RepoCard, LoaderSkeleton, SearchBar } from "@/components";
import { ORG_NAMES, ORG_LABELS } from "@/constants";
import type { Repository } from "@/types";
import { useRepos } from "@/hooks";

type OrgFilter = "All" | (typeof ORG_NAMES)[number];
type ViewMode = "all" | "favorites";

export function RepoList() {
  const { data: repos, isLoading, error } = useRepos();
  const { favoriteIds } = useFavorites();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeOrg, setActiveOrg] = useState<OrgFilter>("All");
  const [viewMode, setViewMode] = useState<ViewMode>("all");
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filteredRepos = useMemo(() => {
    if (!repos) return [];
    let list = repos;
    if (viewMode === "favorites") {
      list = list.filter((repo: { id: number }) => favoriteIds.has(repo.id));
      setActiveOrg("All");
    }
    return list.filter((repo: { name: string; orgSource: string }) => {
      const matchesSearch = repo.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesOrg = activeOrg === "All" || repo.orgSource === activeOrg;
      return matchesSearch && matchesOrg;
    });
  }, [repos, searchQuery, activeOrg, viewMode, favoriteIds]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-900 px-6 py-10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 h-10 w-64 animate-pulse rounded bg-slate-800" />
          <LoaderSkeleton />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-screen items-center justify-center text-red-400 font-medium">
        Failed to load repositories. Try again later.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-700 text-slate-200 pb-20">
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h1 className="text-3xl font-extrabold text-white mb-2">Explorer</h1>
          <p className="text-slate-400 mb-6">
            Browse repositories from Pera Wallet, Algorand Foundation, and
            Algorand.
          </p>

          <div className="flex items-center gap-2 mb-4">
            <span className="text-slate-500 text-sm font-medium">View:</span>
            <div className="flex rounded-xl bg-slate-900 border border-slate-800 p-1">
              <button
                type="button"
                onClick={() => setViewMode("all")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  viewMode === "all"
                    ? "bg-slate-800 text-white"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <LayoutGrid size={16} />
                All
              </button>
              <button
                type="button"
                onClick={() => setViewMode("favorites")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  viewMode === "favorites"
                    ? "bg-slate-800 text-white"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <Heart size={16} />
                Favorites
                {favoriteIds.size > 0 && (
                  <span className="bg-yellow-400/20 text-yellow-400 text-xs px-1.5 py-0.5 rounded">
                    {favoriteIds.size}
                  </span>
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center">
            <div className="w-full lg:max-w-md">
              <SearchBar
                ref={searchInputRef}
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="Search by name…"
              />
            </div>

            <div className="flex gap-2 overflow-x-auto pb-2 w-full lg:w-auto no-scrollbar">
              {(["All", ...ORG_NAMES] as const).map((org) => (
                <button
                  key={org}
                  type="button"
                  onClick={() => setActiveOrg(org)}
                  className={`whitespace-nowrap px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                    activeOrg === org
                      ? "bg-yellow-400 text-black shadow-lg shadow-yellow-400/20"
                      : "bg-slate-900 text-slate-400 border border-slate-800 hover:border-slate-600"
                  }`}
                >
                  {ORG_LABELS[org]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 mt-10">
        {viewMode === "favorites" && favoriteIds.size === 0 && (
          <div className="flex flex-col items-center justify-center py-20">
            <Heart className="text-slate-700 mb-4" size={48} />
            <p className="text-slate-500 font-medium text-lg mb-1">
              No favorites yet
            </p>
            <p className="text-slate-600 text-sm">
              Click the heart on any repository to add it here.
            </p>
          </div>
        )}

        {!(viewMode === "favorites" && favoriteIds.size === 0) && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRepos.map((repo: Repository) => (
                <Link
                  key={repo.id}
                  to={`/repo/${repo.owner.login}/${repo.name}`}
                >
                  <RepoCard repo={repo} />
                </Link>
              ))}
            </div>

            {filteredRepos.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20">
                <Filter className="text-slate-700 mb-4" size={48} />
                <p className="text-slate-500 font-medium text-lg">
                  No repositories match your filters.
                </p>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
