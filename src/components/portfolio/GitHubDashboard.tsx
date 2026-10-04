import { useEffect, useMemo, useState } from "react";
import { BookMarked, ExternalLink, GitFork, Github, Search, Star, Users } from "lucide-react";
import { Section } from "./Section";

const USER = "Rizwan-bm";

type Repo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
};
type Profile = { public_repos: number; followers: number; following: number; avatar_url: string };

export function GitHubDashboard() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [repos, setRepos] = useState<Repo[]>([]);
  const [status, setStatus] = useState<"loading" | "ok" | "error">("loading");
  const [lang, setLang] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<"updated" | "stars">("updated");

  useEffect(() => {
    Promise.all([
      fetch(`https://api.github.com/users/${USER}`).then((r) => (r.ok ? r.json() : Promise.reject())),
      fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=updated`).then((r) =>
        r.ok ? r.json() : Promise.reject(),
      ),
    ])
      .then(([p, r]) => {
        setProfile(p);
        setRepos((r as Repo[]).filter((x) => !x.fork));
        setStatus("ok");
      })
      .catch(() => setStatus("error"));
  }, []);

  const languages = useMemo(
    () => ["All", ...Array.from(new Set(repos.map((r) => r.language).filter(Boolean) as string[]))],
    [repos],
  );
  const stars = repos.reduce((n, r) => n + r.stargazers_count, 0);

  const visible = repos
    .filter((r) => lang === "All" || r.language === lang)
    .filter((r) => (r.name + (r.description ?? "")).toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) =>
      sort === "stars"
        ? b.stargazers_count - a.stargazers_count
        : +new Date(b.updated_at) - +new Date(a.updated_at),
    );

  const stats = [
    { icon: BookMarked, label: "Repositories", value: profile?.public_repos ?? "—" },
    { icon: Star, label: "Stars", value: status === "ok" ? stars : "—" },
    { icon: Users, label: "Followers", value: profile?.followers ?? "—" },
    { icon: GitFork, label: "Languages", value: status === "ok" ? languages.length - 1 : "—" },
  ];

  return (
    <Section
      id="github"
      eyebrow="Live from GitHub"
      title="Project Dashboard"
      description="Explore my open-source work — filter, search and sort repositories pulled live from GitHub."
      className="pt-8 md:pt-10"
    >
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="glass-card rounded-2xl p-5">
            <s.icon className="size-5 text-primary" />
            <p className="mt-3 font-display text-3xl font-bold text-gradient">{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by language">
          {languages.map((l) => (
            <button
              key={l}
              type="button"
              role="tab"
              aria-selected={lang === l}
              onClick={() => setLang(l)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all hover:-translate-y-0.5 ${
                lang === l
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
              }`}
            >
              {l}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <label className="relative flex-1 md:w-56">
            <span className="sr-only">Search repositories</span>
            <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search repos…"
              className="h-10 w-full rounded-full border border-input bg-background/50 pr-3 pl-9 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </label>
          <select
            aria-label="Sort repositories"
            value={sort}
            onChange={(e) => setSort(e.target.value as "updated" | "stars")}
            className="h-10 rounded-full border border-input bg-background px-3 text-sm"
          >
            <option value="updated">Recent</option>
            <option value="stars">Stars</option>
          </select>
        </div>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {status === "loading" &&
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="glass-card h-40 animate-pulse rounded-2xl" />
          ))}
        {status === "error" && (
          <p className="col-span-full text-center text-sm text-muted-foreground">
            GitHub is unavailable right now — visit my profile directly below.
          </p>
        )}
        {status === "ok" && visible.length === 0 && (
          <p className="col-span-full text-center text-sm text-muted-foreground">No repositories match.</p>
        )}
        {visible.map((r) => (
          <article key={r.id} className="glass-card group flex flex-col rounded-2xl p-6">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display font-semibold break-all">{r.name}</h3>
              <Github className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
            </div>
            <p className="mt-2 line-clamp-2 flex-1 text-sm text-muted-foreground">
              {r.description ?? "No description provided."}
            </p>
            <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
              {r.language && (
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-accent" /> {r.language}
                </span>
              )}
              <span className="flex items-center gap-1"><Star className="size-3.5" /> {r.stargazers_count}</span>
              <span className="flex items-center gap-1"><GitFork className="size-3.5" /> {r.forks_count}</span>
            </div>
            <div className="mt-4 flex gap-3 text-xs font-medium">
              <a href={r.html_url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                Source
              </a>
              {r.homepage && (
                <a href={r.homepage} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline">
                  Live demo <ExternalLink className="size-3" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-8 text-center">
        <a
          href={`https://github.com/${USER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-5 text-sm font-medium transition-all hover:-translate-y-0.5 hover:border-primary/50"
        >
          <Github className="size-4" /> View full GitHub profile
        </a>
      </div>
    </Section>
  );
}
