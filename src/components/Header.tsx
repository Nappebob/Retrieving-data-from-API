import React from "react";
import { View, Text, StyleSheet } from "react-native";

const Header: React.FC = () => {
  return (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>NHL Tulokset</Text>
      <Text style={styles.headerSubtitle}>Runkosarjan pelit</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingTop: 16,
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: "#020617",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: "#f9fafb",
  },
  headerSubtitle: {
    marginTop: 4,
    fontSize: 12,
    color: "#9ca3af",
  },
});

export default Header;
