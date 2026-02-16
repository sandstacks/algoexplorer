import React from "react";
import { useParams, Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import {
  Calendar,
  Eye,
  Shield,
  Terminal,
  Clock,
  ArrowLeft,
  Star,
  GitFork,
  ExternalLink,
  AlertCircle,
  Tag,
  BookOpen,
} from "lucide-react";
import { useRepo, useRepoIssues, useRepoRelease, useRepoReadme } from "@/hooks";
import { ORG_LABELS } from "@/constants";
import { Loader } from "@/components";

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function RepoDetail() {
  const { owner, name } = useParams<{ owner: string; name: string }>();
  const repoQuery = useRepo(owner, name);
  const issuesQuery = useRepoIssues(owner, name);
  const releaseQuery = useRepoRelease(owner, name);
  const readmeQuery = useRepoReadme(owner, name);

  const { data: repo, isLoading, error } = repoQuery;

  if (!owner || !name) {
    return (
      <div className="min-h-screen bg-slate-700 flex items-center justify-center">
        <Link to="/" className="text-yellow-400 hover:underline">
          Back to list
        </Link>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  if (error || !repo) {
    return (
      <div className="min-h-screen bg-slate-700 flex flex-col items-center justify-center gap-4 text-red-400">
        <p>Repository not found.</p>
        <Link to="/" className="text-yellow-400 hover:underline">
          Back to list
        </Link>
      </div>
    );
  }

  const issues = issuesQuery.data ?? [];
  const release = releaseQuery.data;
  const readme = readmeQuery.data;
  const readmeText =
    readme && readme.length > 15000 ? readme.slice(0, 15000) + "\n\n…" : readme ?? "";

  return (
    <div className="min-h-screen bg-slate-700 text-slate-200 pb-20 overflow-x-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10 min-w-0">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-slate-400 mb-6 sm:mb-8 transition-colors group"
        >
          <ArrowLeft
            size={20}
            className="shrink-0"
          />
          <span className="truncate">Back to Ecosystem</span>
        </Link>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6 mb-8 sm:mb-10">
          <div className="flex items-center gap-3 sm:gap-5 min-w-0">
            <img
              src={repo.owner.avatar_url}
              alt=""
              className="w-14 h-14 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl border-2 border-slate-800 bg-white shrink-0"
            />
            <div className="min-w-0">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight mb-1 wrap-break-word">
                {repo.name}
              </h1>
              <div className="flex items-center gap-2 flex-wrap gap-y-1">
                <span className="px-2 py-0.5 rounded bg-yellow-400/10 text-yellow-400 text-[10px] font-bold uppercase shrink-0">
                  {ORG_LABELS[repo.orgSource]}
                </span>
                <span className="text-slate-500 text-xs sm:text-sm truncate">{repo.full_name}</span>
              </div>
            </div>
          </div>
          <a
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 bg-white text-black px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl font-bold hover:bg-yellow-400 transition-colors shrink-0 w-full sm:w-auto text-sm sm:text-base"
          >
            View Source <ExternalLink size={18} />
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-8 sm:mb-10">
          <StatCard
            icon={<Star size={18} />}
            label="Stars"
            value={repo.stargazers_count}
            color="text-yellow-400"
          />
          <StatCard
            icon={<GitFork size={18} />}
            label="Forks"
            value={repo.forks_count}
            color="text-blue-400"
          />
          <StatCard
            icon={<Eye size={18} />}
            label="Watchers"
            value={repo.subscribers_count ?? 0}
            color="text-purple-400"
          />
          <StatCard
            icon={<Terminal size={18} />}
            label="Open Issues"
            value={repo.open_issues_count}
            color="text-emerald-400"
          />
        </div>

        <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
          <div className="md:col-span-2 space-y-6 sm:space-y-8 min-w-0">
            <section className="bg-slate-900/40 border border-slate-800 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8">
              <h2 className="text-lg font-bold text-white mb-4">About</h2>
              <p className="text-slate-400 leading-relaxed">
                {repo.description || "No description provided."}
              </p>
              {repo.homepage && (
                <div className="mt-6 pt-6 border-t border-slate-800">
                  <span className="text-slate-500 text-sm block mb-2">
                    Project website
                  </span>
                  <a
                    href={repo.homepage}
                    target="_blank"
                    rel="noreferrer"
                    className="text-yellow-400 hover:underline break-all"
                  >
                    {repo.homepage}
                  </a>
                </div>
              )}
            </section>

            {repo.open_issues_count > 0 && (
              <section className="bg-slate-900/40 border border-slate-800 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8">
                <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <AlertCircle size={20} className="text-emerald-400" />
                  Open issues
                </h2>
                {issuesQuery.isLoading ? (
                  <p className="text-slate-500 text-sm">Loading…</p>
                ) : issues.length === 0 ? (
                  <p className="text-slate-500 text-sm">No open issues.</p>
                ) : (
                  <ul className="space-y-3">
                    {issues.map((issue) => (
                      <li key={issue.id}>
                        <a
                          href={issue.html_url}
                          target="_blank"
                          rel="noreferrer"
                          className="block p-3 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-slate-600 transition-colors group min-w-0"
                        >
                          <span className="text-slate-300 group-hover:text-yellow-400 font-medium wrap-break-word">
                            #{issue.number} {issue.title}
                          </span>
                          {issue.user && (
                            <span className="text-slate-500 text-xs mt-1 block">
                              {issue.user.login}
                            </span>
                          )}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
                <a
                  href={`${repo.html_url}/issues`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 mt-4 text-sm text-yellow-400 hover:underline"
                >
                  View all issues <ExternalLink size={14} />
                </a>
              </section>
            )}

            <section className="bg-slate-900/40 border border-slate-800 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8">
              <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Tag size={20} className="text-blue-400" />
                Latest release
              </h2>
              {releaseQuery.isLoading ? (
                <p className="text-slate-500 text-sm">Loading…</p>
              ) : release ? (
                <div className="p-3 sm:p-4 rounded-xl bg-slate-950/80 border border-slate-800 overflow-x-auto">
                  <a
                    href={release.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-bold text-yellow-400 hover:underline break-all"
                  >
                    {release.name || release.tag_name}
                  </a>
                  <span className="text-slate-500 text-sm ml-2 break-all">
                    {release.tag_name}
                  </span>
                  {release.published_at && (
                    <p className="text-slate-500 text-xs mt-2">
                      {formatDate(release.published_at)}
                    </p>
                  )}
                  {release.body && (
                    <div className="mt-3 text-slate-400 text-sm prose prose-invert prose-sm max-w-none">
                      <ReactMarkdown
                        components={{
                          p: ({ children }) => <p className="mb-2">{children}</p>,
                          a: ({ href, children }) => (
                            <a
                              href={href}
                              target="_blank"
                              rel="noreferrer"
                              className="text-yellow-400 hover:underline"
                            >
                              {children}
                            </a>
                          ),
                        }}
                      >
                        {release.body.slice(0, 500) + (release.body.length > 500 ? "…" : "")}
                      </ReactMarkdown>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-slate-500 text-sm">No releases yet.</p>
              )}
            </section>

            <section className="bg-slate-900/40 border border-slate-800 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 min-w-0">
              <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <BookOpen size={20} className="text-slate-400" />
                README
              </h2>
              {readmeQuery.isLoading ? (
                <p className="text-slate-500 text-sm">Loading…</p>
              ) : readme ? (
                <div className="repo-readme text-slate-400 text-sm leading-relaxed overflow-x-auto max-w-full">
                  <ReactMarkdown
                    components={{
                      h1: ({ children }) => (
                        <h3 className="text-white font-bold text-lg mt-4 mb-2 first:mt-0">
                          {children}
                        </h3>
                      ),
                      h2: ({ children }) => (
                        <h4 className="text-white font-bold mt-4 mb-2">
                          {children}
                        </h4>
                      ),
                      h3: ({ children }) => (
                        <h5 className="text-slate-200 font-semibold mt-3 mb-1">
                          {children}
                        </h5>
                      ),
                      p: ({ children }) => <p className="mb-3">{children}</p>,
                      ul: ({ children }) => (
                        <ul className="list-disc list-inside mb-3 space-y-1">
                          {children}
                        </ul>
                      ),
                      ol: ({ children }) => (
                        <ol className="list-decimal list-inside mb-3 space-y-1">
                          {children}
                        </ol>
                      ),
                      code: ({ className, children }) =>
                        className ? (
                          <code className={className}>{children}</code>
                        ) : (
                          <code className="px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800 text-yellow-400/90">
                            {children}
                          </code>
                        ),
                      pre: ({ children }) => (
                        <pre className="p-3 sm:p-4 rounded-xl bg-slate-950 border border-slate-800 overflow-x-auto mb-3 text-xs max-w-full">
                          {children}
                        </pre>
                      ),
                      a: ({ href, children }) => (
                        <a
                          href={href}
                          target="_blank"
                          rel="noreferrer"
                          className="text-yellow-400 hover:underline"
                        >
                          {children}
                        </a>
                      ),
                      blockquote: ({ children }) => (
                        <blockquote className="border-l-2 border-slate-600 pl-4 my-2 text-slate-500">
                          {children}
                        </blockquote>
                      ),
                    }}
                  >
                    {readmeText}
                  </ReactMarkdown>
                </div>
              ) : (
                <p className="text-slate-500 text-sm">No README.</p>
              )}
            </section>
          </div>

          <aside className="space-y-6 min-w-0">
            <div className="bg-slate-900/40 border border-slate-800 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:sticky md:top-24">
              <h2 className="text-sm font-bold text-white uppercase tracking-widest mb-4">
                Quick info
              </h2>
              <ul className="space-y-4">
                <InfoItem
                  icon={<Shield size={16} />}
                  label="License"
                  value={repo.license?.name || "—"}
                />
                <InfoItem
                  icon={<Terminal size={16} />}
                  label="Language"
                  value={repo.language || "—"}
                />
                <InfoItem
                  icon={<Clock size={16} />}
                  label="Last updated"
                  value={
                    repo.pushed_at ? formatDate(repo.pushed_at) : "—"
                  }
                />
                <InfoItem
                  icon={<Calendar size={16} />}
                  label="Created"
                  value={formatDate(repo.created_at)}
                />
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="bg-slate-900/40 border border-slate-800 p-3 sm:p-5 rounded-xl sm:rounded-2xl min-w-0">
      <div className={`${color} mb-1 sm:mb-2`}>{icon}</div>
      <div className="text-xl sm:text-2xl font-black text-white truncate">{value}</div>
      <div className="text-slate-500 text-[10px] sm:text-xs font-medium uppercase tracking-wider">
        {label}
      </div>
    </div>
  );
}

function InfoItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <li className="flex items-start gap-3 min-w-0">
      <div className="text-slate-500 mt-1 shrink-0">{icon}</div>
      <div className="min-w-0">
        <div className="text-slate-500 text-[10px] uppercase font-bold tracking-tight">
          {label}
        </div>
        <div className="text-slate-200 text-sm font-medium wrap-break-word">{value}</div>
      </div>
    </li>
  );
}
