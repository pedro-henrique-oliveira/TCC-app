import { StyleSheet } from "react-native";

import { colors, radius, spacing } from "../../../theme";

export const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,

    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,

    padding: spacing.lg,

    borderRadius: radius.lg,

    borderWidth: 1,
    borderColor: colors.border,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    marginBottom: spacing.md,
  },

  title: {
    color: colors.primary,
    fontSize: 18,
    fontWeight: "700",
  },
});
