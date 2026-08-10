import { StyleSheet } from "react-native";

import { colors, spacing } from "../../../theme";

export const styles = StyleSheet.create({
  name: {
    color: colors.text,
    fontSize: 28,
    fontWeight: "700",
  },

  description: {
    color: colors.textSecondary,
    marginTop: spacing.xs,
    fontSize: 16,
  },

  info: {
    color: colors.textSecondary,
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
    fontSize: 14,
  },
});
