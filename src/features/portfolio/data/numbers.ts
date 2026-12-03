import "server-only"

import { GITHUB_USERNAME } from "@/config/site"

/**
 * Total stars on the user's public, non-fork repos. Fetched at build time, so
 * it refreshes on every deploy. Returns null when GitHub can't be reached.
 */
export async function getGitHubStars(): Promise<number | null> {
  const headers: HeadersInit = process.env.GITHUB_TOKEN
    ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
    : {}
  let total = 0

  try {
    // shortcut: one page of 100 repos, paginate if the account ever passes that.
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?type=owner&per_page=100`,
      { headers }
    )
    if (!res.ok) return null
    const repos = (await res.json()) as {
      fork: boolean
      stargazers_count: number
    }[]
    for (const repo of repos) if (!repo.fork) total += repo.stargazers_count
  } catch {
    return null
  }

  return total
}
