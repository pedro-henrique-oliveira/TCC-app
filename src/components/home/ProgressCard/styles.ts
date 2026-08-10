import { StyleSheet } from "react-native";

import { colors, spacing } from "../../../theme";

export const styles = StyleSheet.create({
  background: {
    height: 10,
    backgroundColor: colors.border,
    borderRadius: 999,
    overflow: "hidden",
    marginTop: spacing.sm,
  },

  fill: {
    width: "80%",
    height: "100%",
    backgroundColor: colors.primary,
  },

  info: {
    color: colors.textSecondary,
    marginTop: spacing.md,
    fontSize: 14,
  },
});
