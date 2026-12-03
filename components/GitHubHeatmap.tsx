import { SocialHoverLink } from "@/components/SocialHoverLink";

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionsResponse {
  total?: {
    lastYear?: number;
  };
  contributions?: ContributionDay[];
}

const GITHUB_USERNAME = "Rick7118";
const API_URL = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`;

async function fetchContributions(): Promise<{
  total: number;
  days: ContributionDay[];
} | null> {
  try {
    const response = await fetch(API_URL, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      return null;
    }

    const data = (await response.json()) as ContributionsResponse;
    if (!Array.isArray(data.contributions) || data.contributions.length === 0) {
      return null;
    }

    const total =
      typeof data.total?.lastYear === "number"
        ? data.total.lastYear
        : data.contributions.reduce((sum, day) => sum + (day.count || 0), 0);

    return {
      total,
      days: data.contributions,
    };
  } catch {
    return null;
  }
}

function buildCalendarCells(days: ContributionDay[]): (ContributionDay | null)[] {
  const firstDate = days[0]?.date;
  const startWeekday = firstDate
    ? new Date(`${firstDate}T00:00:00Z`).getUTCDay()
    : 0;

  const leadingPadding: null[] = Array.from(
    { length: startWeekday },
    () => null
  );

  // Keep the most recent 53 calendar weeks so the grid spans cleanly across 680px.
  const combined: (ContributionDay | null)[] = [...leadingPadding, ...days];
  const maxCells = 53 * 7;
  return combined.length > maxCells
    ? combined.slice(combined.length - maxCells)
    : combined;
}

export async function GitHubHeatmap() {
  const data = await fetchContributions();
  const cells = data
    ? buildCalendarCells(data.days)
    : Array.from({ length: 52 * 7 }, () => null);

  const label = data
    ? `GitHub contribution heatmap showing ${data.total} contributions in the last year`
    : "GitHub contribution activity grid";

  return (
    <section className="heatmap-section" aria-label="GitHub activity">
      <div className="heatmap-scroll">
        <div className="heatmap-grid" role="img" aria-label={label}>
          {cells.map((day, index) => {
            if (!day) {
              return (
                <span
                  key={`pad-${index}`}
                  className="heatmap-cell heatmap-cell--level-0"
                  aria-hidden="true"
                />
              );
            }
            const level = Math.min(4, Math.max(0, day.level)) as 0 | 1 | 2 | 3 | 4;
            const title = `${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`;
            return (
              <span
                key={day.date}
                className={`heatmap-cell heatmap-cell--level-${level}`}
                title={title}
                aria-hidden="true"
              />
            );
          })}
        </div>
      </div>

      <p className="heatmap-caption">
        {data
          ? `${data.total.toLocaleString("en-US")} contributions in the last year`
          : "Recent GitHub activity"}{" "}
        ·{" "}
        <SocialHoverLink
          id="github"
          ariaLabel="GitHub (opens in a new tab)"
          placement="top"
          align="center"
          inline
        >
          github.com/{GITHUB_USERNAME}
          <span className="visually-hidden"> (opens in a new tab)</span>
        </SocialHoverLink>
      </p>
    </section>
  );
}
