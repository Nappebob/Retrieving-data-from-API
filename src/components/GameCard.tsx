import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import type { NhlGame } from "../types/nhl";

interface GameCardProps {
  game: NhlGame;
}

const GameCard: React.FC<GameCardProps> = ({ game }) => {
  const {
    homeTeamName,
    awayTeamName,
    homeTeamAbbreviation,
    awayTeamAbbreviation,
    homeTeamLogo,
    awayTeamLogo,
    homeScore,
    awayScore,
    statusShort,
    statusDetail,
    isLive,
    isFinal,
    startTimeLocal,
  } = game;

  const statusText = isFinal
    ? "Päättynyt"
    : isLive
    ? "Käynnissä"
    : "Alkamassa";

  return (
    <View style={styles.gameCard}>
      <View style={styles.gameHeader}>
        <Text style={styles.gameLeague}>NHL • Runkosarja</Text>
        <Text
          style={[
            styles.gameStatus,
            isLive && styles.gameStatusLive,
            isFinal && styles.gameStatusFinal,
          ]}
        >
          {statusText}
        </Text>
      </View>

      <View style={styles.teamsRow}>
        <View style={styles.teamBlock}>
          <Image source={{ uri: homeTeamLogo }} style={styles.teamLogo} />
          <View>
            <Text style={styles.teamAbbr}>{homeTeamAbbreviation}</Text>
            <Text style={styles.teamName}>{homeTeamName}</Text>
          </View>
        </View>
        <Text style={styles.score}>
          {homeScore !== null ? homeScore : "-"}
        </Text>
      </View>

      <View style={[styles.teamsRow, styles.teamsRowBottom]}>
        <View style={styles.teamBlock}>
          <Image source={{ uri: awayTeamLogo }} style={styles.teamLogo} />
          <View>
            <Text style={styles.teamAbbr}>{awayTeamAbbreviation}</Text>
            <Text style={styles.teamName}>{awayTeamName}</Text>
          </View>
        </View>
        <Text style={styles.score}>
          {awayScore !== null ? awayScore : "-"}
        </Text>
      </View>

      <View style={styles.footerRow}>
        <Text style={styles.footerText}>
          {statusShort || statusDetail || statusText}
        </Text>
        <Text style={styles.footerText}>
          {startTimeLocal ? `Klo ${startTimeLocal}` : ""}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  gameCard: {
    backgroundColor: "#020617",
    borderRadius: 16,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#1e293b",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  gameHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  gameLeague: {
    color: "#9ca3af",
    fontSize: 11,
    textTransform: "uppercase",
  },
  gameStatus: {
    fontSize: 11,
    color: "#22c55e",
    fontWeight: "700",
  },
  gameStatusLive: {
    color: "#f97316",
  },
  gameStatusFinal: {
    color: "#22c55e",
  },
  teamsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 6,
  },
  teamsRowBottom: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#1e293b",
  },
  teamBlock: {
    flexDirection: "row",
    alignItems: "center",
    maxWidth: "80%",
  },
  teamLogo: {
    width: 32,
    height: 32,
    marginRight: 8,
  },
  teamAbbr: {
    color: "#9ca3af",
    fontSize: 11,
    textTransform: "uppercase",
  },
  teamName: {
    color: "#e5e7eb",
    fontSize: 14,
    fontWeight: "700",
  },
  score: {
    color: "#f9fafb",
    fontSize: 20,
    fontWeight: "800",
    minWidth: 24,
    textAlign: "right",
  },
  footerRow: {
    marginTop: 8,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  footerText: {
    color: "#6b7280",
    fontSize: 11,
  },
});

export default GameCard;

