import { useEffect, useState } from "react";
import { GITHUB_PROFILE_FALLBACK, CURATED_REPOS } from "../data/githubCache";

const CACHE_KEY = "ak_github_sync_v2";
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour cache to avoid GitHub unauthenticated rate limits

function formatRepoTitle(name) {
  return name
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function mergeRepos(liveRepos) {
  const curatedMap = new Map(
    CURATED_REPOS.map((item) => [item.repoName.toLowerCase(), item])
  );

  const merged = [];
  const seen = new Set();

  for (const repo of liveRepos) {
    if (repo.fork || repo.private) continue;
    const key = repo.name.toLowerCase();
    seen.add(key);
    const curated = curatedMap.get(key);

    if (curated) {
      merged.push({
        ...curated,
        stars: repo.stargazers_count ?? curated.stars,
        forks: repo.forks_count ?? curated.forks,
        updatedAt: repo.updated_at || curated.updatedAt,
        createdAt: repo.created_at || curated.createdAt,
        language: repo.language || curated.language,
        github: repo.html_url || curated.github
      });
    } else {
      merged.push({
        repoName: repo.name,
        title: formatRepoTitle(repo.name),
        tagline: repo.language ? `${repo.language} Software Project` : "Open-Source Repository",
        featured: false,
        category: "Web Development",
        categories: ["Web Development"],
        status: repo.homepage ? "Live" : "Completed",
        description:
          repo.description ||
          `Public GitHub repository ${repo.name} authored by Abhishek Kumar.`,
        features: [
          `Primary language: ${repo.language || "Multiple"}`,
          "Synchronized automatically from GitHub public repositories"
        ],
        tech: repo.topics?.length
          ? repo.topics
          : [repo.language || "JavaScript"],
        language: repo.language || "JavaScript",
        languages: repo.language ? { [repo.language]: Math.max(1000, (repo.size || 10) * 100) } : {},
        github: repo.html_url,
        live: "",
        stars: repo.stargazers_count || 0,
        forks: repo.forks_count || 0,
        updatedAt: repo.updated_at,
        createdAt: repo.created_at,
        accent: "#3b82f6",
        visualTheme: "web"
      });
    }
  }

  for (const curated of CURATED_REPOS) {
    if (!seen.has(curated.repoName.toLowerCase())) {
      merged.push(curated);
    }
  }

  return merged;
}

function computeLanguageStats(repos) {
  const totals = {};
  for (const repo of repos) {
    if (repo.languages && Object.keys(repo.languages).length > 0) {
      for (const [lang, bytes] of Object.entries(repo.languages)) {
        totals[lang] = (totals[lang] || 0) + bytes;
      }
    } else if (repo.language) {
      totals[repo.language] = (totals[repo.language] || 0) + 10000;
    }
  }
  const grandTotal = Object.values(totals).reduce((sum, v) => sum + v, 0) || 1;
  return Object.entries(totals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, bytes]) => ({
      name,
      bytes,
      percentage: Math.max(1, Math.round((bytes / grandTotal) * 1000) / 10)
    }));
}

export function useGitHubData(username = "Abhishek4-ui") {
  const [state, setState] = useState(() => {
    const fallbackLanguages = computeLanguageStats(CURATED_REPOS);
    return {
      profile: GITHUB_PROFILE_FALLBACK,
      projects: CURATED_REPOS,
      languages: fallbackLanguages,
      events: [],
      syncStatus: "cached",
      lastSyncedAt: null
    };
  });

  useEffect(() => {
    let cancelled = false;

    async function syncGitHub() {
      try {
        const raw = localStorage.getItem(CACHE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Date.now() - parsed.timestamp < CACHE_TTL_MS && Array.isArray(parsed.projects)) {
            if (!cancelled) {
              setState({
                profile: parsed.profile || GITHUB_PROFILE_FALLBACK,
                projects: parsed.projects,
                languages: computeLanguageStats(parsed.projects),
                events: parsed.events || [],
                syncStatus: "live-cached",
                lastSyncedAt: parsed.timestamp
              });
            }
            return;
          }
        }
      } catch {
        // Ignore storage read issues
      }

      try {
        const [profileRes, reposRes, eventsRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`),
          fetch(`https://api.github.com/users/${username}/events/public?per_page=8`)
        ]);

        if (!profileRes.ok || !reposRes.ok) {
          throw new Error("GitHub API rate limit or network unavailable");
        }

        const [liveProfile, liveRepos] = await Promise.all([
          profileRes.json(),
          reposRes.json()
        ]);

        let liveEvents = [];
        if (eventsRes.ok) {
          const evData = await eventsRes.json();
          if (Array.isArray(evData)) {
            liveEvents = evData.slice(0, 6).map((ev) => ({
              id: ev.id,
              type: ev.type,
              repo: ev.repo?.name?.replace(`${username}/`, "") || "repository",
              createdAt: ev.created_at
            }));
          }
        }

        const mergedProjects = Array.isArray(liveRepos)
          ? mergeRepos(liveRepos)
          : CURATED_REPOS;

        const nextPayload = {
          timestamp: Date.now(),
          profile: {
            ...GITHUB_PROFILE_FALLBACK,
            ...liveProfile
          },
          projects: mergedProjects,
          events: liveEvents
        };

        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify(nextPayload));
        } catch {
          // Ignore quota errors
        }

        if (!cancelled) {
          setState({
            profile: nextPayload.profile,
            projects: mergedProjects,
            languages: computeLanguageStats(mergedProjects),
            events: liveEvents,
            syncStatus: "live",
            lastSyncedAt: nextPayload.timestamp
          });
        }
      } catch {
        if (!cancelled) {
          setState((prev) => ({
            ...prev,
            syncStatus: "fallback"
          }));
        }
      }
    }

    syncGitHub();
    return () => {
      cancelled = true;
    };
  }, [username]);

  return state;
}
