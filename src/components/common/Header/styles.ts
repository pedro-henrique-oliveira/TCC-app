import { StyleSheet } from "react-native";

import { colors, spacing } from "../../../theme";

export const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    paddingBottom: 100,
  },
  container: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
  },

  greeting: {
    color: colors.textSecondary,
    fontSize: 16,
  },

  name: {
    color: colors.text,
    fontSize: 30,
    fontWeight: "700",
    marginTop: 4,
  },

  subtitle: {
    color: colors.textSecondary,
    marginTop: 6,
    fontSize: 15,
  },
});
