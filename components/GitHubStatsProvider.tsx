"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { GitHubProfileStats } from "@/lib/github";

const GitHubStatsContext = createContext<GitHubProfileStats | null>(null);

export function GitHubStatsProvider({
  stats,
  children,
}: {
  stats: GitHubProfileStats | null;
  children: ReactNode;
}) {
  return (
    <GitHubStatsContext.Provider value={stats}>
      {children}
    </GitHubStatsContext.Provider>
  );
}

export function useGitHubStats(): GitHubProfileStats | null {
  return useContext(GitHubStatsContext);
}
