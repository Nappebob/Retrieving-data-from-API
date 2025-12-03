import type { NhlGame } from "../types/nhl";
import { formatEspnDateParam } from "../utils/date";


const ESPN_NHL_SCOREBOARD_URL =
  "https://site.api.espn.com/apis/site/v2/sports/hockey/nhl/scoreboard";

type RawScoreboardResponse = {
  events?: any[];
};

function formatLocalTime(isoDate?: string): string {
  if (!isoDate) return "";
  const d = new Date(isoDate);
  const hours = d.getHours().toString().padStart(2, "0");
  const minutes = d.getMinutes().toString().padStart(2, "0");
  return `${hours}:${minutes}`;
}

export async function fetchGamesForDate(date: Date): Promise<NhlGame[]> {
  const dateParam = formatEspnDateParam(date);
  const url = `${ESPN_NHL_SCOREBOARD_URL}?dates=${dateParam}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`ESPN NHL API error: ${response.status}`);
  }

  const data: RawScoreboardResponse = await response.json();
  const events = data.events ?? [];

  const games: NhlGame[] = events.flatMap((event: any) => {
    const competition = event.competitions?.[0];
    if (!competition) return [];

    const competitors = competition.competitors ?? [];

    const home = competitors.find(
      (c: any) => c.homeAway === "home"
    );
    const away = competitors.find(
      (c: any) => c.homeAway === "away"
    );

    if (!home || !away) return [];

    const status =
      competition.status?.type ?? event.status?.type ?? {};
    const state: string | undefined = status.state;
    const detail: string = status.detail ?? "";
    const shortDetail: string = status.shortDetail ?? "";

    const isFinal = state === "post" || status.completed === true;
    const isLive = state === "in";

    let statusShort = shortDetail || detail || "";
    if (isFinal) statusShort = "FT";
    else if (isLive) statusShort = "LIVE";

    const rawDate: string =
      competition.date ?? event.date ?? "";

    const homeScore =
      typeof home.score === "string"
        ? parseInt(home.score, 10)
        : typeof home.score === "number"
        ? home.score
        : null;

    const awayScore =
      typeof away.score === "string"
        ? parseInt(away.score, 10)
        : typeof away.score === "number"
        ? away.score
        : null;

    const game: NhlGame = {
      id: String(event.id),

      homeTeamName: home.team?.displayName ?? "Home",
      awayTeamName: away.team?.displayName ?? "Away",
      homeTeamAbbreviation: home.team?.abbreviation ?? "",
      awayTeamAbbreviation: away.team?.abbreviation ?? "",
      homeTeamLogo: home.team?.logos?.[0]?.href ?? "",
      awayTeamLogo: away.team?.logos?.[0]?.href ?? "",

      homeScore,
      awayScore,

      statusShort,
      statusDetail: detail || shortDetail || "",
      isLive,
      isFinal,

      startTimeLocal: formatLocalTime(rawDate),
    };

    return [game];
  });

  return games.sort((a, b) =>
    a.startTimeLocal.localeCompare(b.startTimeLocal)
  );
}
