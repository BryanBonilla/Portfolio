"use client";

import { Star } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { techIcons } from "@/lib/techIcons";
import type { GitHubStats } from "@/lib/github";

export function GitHubPanel({ stats }: { stats: GitHubStats | null }) {
  const { t } = useLanguage();

  if (!stats) {
    return (
      <p className="rounded-sm border border-dashed border-ink-3/60 bg-ink/30 px-4 py-3 text-xs leading-relaxed text-mist/50">
        {t.ui.githubUnavailable}
      </p>
    );
  }

  return (
    <div className="rounded-sm border border-ink-3/60 bg-ink/40 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[0.62rem] uppercase tracking-wide text-gold/70">
          {t.ui.githubLive}
        </span>
        <span className="font-mono text-[0.65rem] text-mist/50">
          {stats.publicRepos} {t.ui.githubRepos} &middot; {stats.followers}{" "}
          {t.ui.githubFollowers}
        </span>
      </div>

      {stats.topLanguages.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {stats.topLanguages.map((lang) => {
            const Icon = techIcons[lang.name];
            return (
              <span
                key={lang.name}
                className="inline-flex items-center gap-1.5 rounded-sm bg-ink-3/50 px-2 py-1 text-[0.7rem] text-foam/90"
              >
                {Icon && <Icon className="h-3 w-3 text-gold" />}
                {lang.name}
              </span>
            );
          })}
        </div>
      )}

      {stats.topRepos.length > 0 && (
        <ul className="mt-3 space-y-1.5">
          {stats.topRepos.map((repo) => (
            <li key={repo.name}>
              <a
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 text-xs text-mist transition-colors hover:text-gold"
              >
                <span className="truncate">{repo.name}</span>
                {repo.stars > 0 && (
                  <span className="flex shrink-0 items-center gap-1 text-mist/50">
                    <Star className="h-3 w-3" />
                    {repo.stars}
                  </span>
                )}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
