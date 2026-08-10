import { StyleSheet } from "react-native";

import { colors, spacing } from "../../../theme";

export const styles = StyleSheet.create({
  status: {
    color: colors.success,
    fontSize: 22,
    fontWeight: "700",
  },

  info: {
    color: colors.textSecondary,
    marginTop: spacing.sm,
    fontSize: 14,
  },

  date: {
    color: colors.text,
    marginTop: spacing.xs,
    fontSize: 18,
    fontWeight: "600",
  },
});
