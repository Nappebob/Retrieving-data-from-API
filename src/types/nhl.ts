export interface NhlGame {
  id: string;

  homeTeamName: string;
  awayTeamName: string;
  homeTeamAbbreviation: string;
  awayTeamAbbreviation: string;
  homeTeamLogo: string;
  awayTeamLogo: string;

  homeScore: number | null;
  awayScore: number | null;

  // Pelin tila
  statusShort: string;
  statusDetail: string;
  isLive: boolean;
  isFinal: boolean;

  // Käyttäjän laitteeseen lokalisoitu alkamisaika (HH:MM)
  startTimeLocal: string;
}
