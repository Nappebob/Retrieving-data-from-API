import React, { useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Text,
} from "react-native";
import Header from "../components/Header";
import GameCard from "../components/GameCard";
import DateSelector from "../components/DataSelector";
import { fetchGamesForDate } from "../api/nhlScoreboard";
import type { NhlGame } from "../types/nhl";
import {
  getDateForRelativeKey,
  formatHumanDate,
  type RelativeDayKey,
} from "../utils/date";

const HomeScreen: React.FC = () => {
  const [games, setGames] = useState<NhlGame[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [activeDay, setActiveDay] =
    useState<RelativeDayKey>("today");

  useEffect(() => {
    const loadGames = async () => {
      try {
        setLoading(true);
        setError(null);

        const date = getDateForRelativeKey(activeDay);
        const result = await fetchGamesForDate(date);
        setGames(result);
      } catch (err: any) {
        console.error("Failed to load games", err);
        setError("Otteluiden lataus epäonnistui.");
      } finally {
        setLoading(false);
      }
    };

    loadGames();
  }, [activeDay]);

  const currentDate = getDateForRelativeKey(activeDay);
  const currentDateLabel = formatHumanDate(currentDate);

  return (
    <View style={styles.container}>
      <Header />
      <DateSelector
        activeDay={activeDay}
        label={currentDateLabel}
        onChangeDay={setActiveDay}
      />

      <ScrollView contentContainerStyle={styles.content}>

        {loading && (
          <View style={styles.center}>
            <ActivityIndicator size="small" />
            <Text style={styles.centerText}>
              Ladataan {currentDateLabel.toLowerCase()} NHL-otteluita...
            </Text>
          </View>
        )}

        {!loading && error && (
          <View style={styles.center}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {!loading && !error && games.length === 0 && (
          <View style={styles.center}>
            <Text style={styles.centerText}>
              Ei otteluita valitulle päivälle.
            </Text>
          </View>
        )}

        {!loading &&
          !error &&
          games.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
  },
  content: {
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 24,
  },
  center: {
    paddingVertical: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  centerText: {
    marginTop: 8,
    color: "#9ca3af",
    fontSize: 13,
    textAlign: "center",
  },
  errorText: {
    color: "#f97373",
    fontSize: 13,
  },
});

export default HomeScreen;
