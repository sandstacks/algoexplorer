import { Star, GitFork, Heart } from "lucide-react";
import type { Repository } from "@/types";
import { useFavorites } from "@/context";

interface RepoCardProps {
  repo: Repository;
}

export function RepoCard({ repo }: RepoCardProps) {
  const { favoriteIds, toggle } = useFavorites();
  const isFavorite = favoriteIds.has(repo.id);

  return (
    <div className="group bg-slate-900/50 border border-slate-800/60 rounded-2xl p-6 hover:bg-slate-900 hover:border-yellow-400/40 transition-all duration-300 flex flex-col h-full">
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-4">
          <div className="p-0 bg-white rounded-xl border border-slate-800 group-hover:border-yellow-400/20 transition-colors">
            <img
              src={repo.owner.avatar_url}
              className="w-12 h-12 rounded-md"
              alt=""
            />
          </div>
          <div className="overflow-hidden">
            <h3 className="text-white font-bold text-lg truncate group-hover:text-yellow-400 transition-colors">
              {repo.name}
            </h3>
            <span className="text-slate-500 text-[10px] font-black uppercase tracking-tighter">
              {repo.orgSource}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggle(repo.id);
          }}
          className={`p-1 transition-colors ${
            isFavorite ? "text-red-400" : "text-slate-600 hover:text-red-400"
          }`}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart size={20} fill={isFavorite ? "currentColor" : "none"} />
        </button>
      </div>

      <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-2 min-h-[40px]">
        {repo.description ?? "No description."}
      </p>

      <div className="mt-auto pt-6 border-t border-slate-800/50 flex items-center justify-between text-slate-500">
        <div className="flex gap-4">
          <span className="flex items-center gap-1.5 text-xs font-medium">
            <Star className="text-yellow-400" size={14} />
            {repo.stargazers_count}
          </span>
          <span className="flex items-center gap-1.5 text-xs font-medium">
            <GitFork className="text-slate-400" size={14} />
            {repo.forks_count}
          </span>
        </div>
        {repo.language && (
          <span className="text-[10px] font-bold px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-300">
            {repo.language}
          </span>
        )}
      </div>
    </div>
  );
}
