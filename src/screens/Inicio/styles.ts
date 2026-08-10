import { StyleSheet } from "react-native";

import { colors, radius, spacing } from "../../theme";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {},

  card: {
    backgroundColor: colors.surface,

    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,

    padding: spacing.lg,

    borderRadius: radius.lg,

    borderWidth: 1,
    borderColor: colors.border,
  },

  cardTitle: {
    color: colors.primary,
    fontSize: 18,
    fontWeight: "700",
    marginBottom: spacing.md,
  },

  workoutName: {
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
    fontSize: 14,
  },

  progressBackground: {
    height: 10,
    backgroundColor: colors.border,
    borderRadius: 999,
    overflow: "hidden",
    marginTop: spacing.sm,
  },

  progressFill: {
    width: "80%",
    height: "100%",
    backgroundColor: colors.primary,
  },

  status: {
    color: colors.success,
    fontSize: 22,
    fontWeight: "700",
  },

  date: {
    color: colors.text,
    marginTop: spacing.xs,
    fontSize: 18,
    fontWeight: "600",
  },

  streak: {
    color: colors.text,
    fontSize: 24,
    fontWeight: "700",
  },
});
