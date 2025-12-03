import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import type { RelativeDayKey } from "../utils/date";

interface DateSelectorProps {
  activeDay: RelativeDayKey;
  label: string;
  onChangeDay: (day: RelativeDayKey) => void;
}

const DateSelector: React.FC<DateSelectorProps> = ({
  activeDay,
  label,
  onChangeDay,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.chipsRow}>
        <Pressable
          onPress={() => onChangeDay("yesterday")}
          style={[
            styles.chip,
            activeDay === "yesterday" && styles.chipActive,
          ]}
        >
          <Text
            style={[
              styles.chipText,
              activeDay === "yesterday" && styles.chipTextActive,
            ]}
          >
            EILEN
          </Text>
        </Pressable>

        <Pressable
          onPress={() => onChangeDay("today")}
          style={[
            styles.chip,
            activeDay === "today" && styles.chipActive,
          ]}
        >
          <Text
            style={[
              styles.chipText,
              activeDay === "today" && styles.chipTextActive,
            ]}
          >
            TÄNÄÄN
          </Text>
        </Pressable>

        <Pressable
          onPress={() => onChangeDay("tomorrow")}
          style={[
            styles.chip,
            activeDay === "tomorrow" && styles.chipActive,
          ]}
        >
          <Text
            style={[
              styles.chipText,
              activeDay === "tomorrow" && styles.chipTextActive,
            ]}
          >
            HUOMENNA
          </Text>
        </Pressable>
      </View>

      <Text style={styles.dateLabel}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 4,
    backgroundColor: "#020617",
  },
  chipsRow: {
    flexDirection: "row",
  },
  chip: {
    marginRight: 8,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#1f2937",
  },
  chipActive: {
    backgroundColor: "#0f766e",
    borderColor: "#14b8a6",
  },
  chipText: {
    fontSize: 11,
    color: "#9ca3af",
  },
  chipTextActive: {
    color: "#ecfeff",
    fontWeight: "700",
  },
  dateLabel: {
    marginTop: 6,
    fontSize: 12,
    color: "#e5e7eb",
  },
});

export default DateSelector;
