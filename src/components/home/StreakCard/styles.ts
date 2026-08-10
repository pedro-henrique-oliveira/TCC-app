import { StyleSheet } from "react-native";

import { colors, spacing } from "../../../theme";

export const styles = StyleSheet.create({
  days: {
    color: colors.text,
    fontSize: 24,
    fontWeight: "700",
  },

  info: {
    color: colors.textSecondary,
    marginTop: spacing.sm,
    fontSize: 14,
  },
});
