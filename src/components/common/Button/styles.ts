import { StyleSheet } from "react-native";
import { colors, radius, spacing } from "../../../theme";

export const styles = StyleSheet.create({
  button: {
    height: 56,
    borderRadius: radius.lg,

    backgroundColor: colors.primary,

    justifyContent: "center",
    alignItems: "center",

    paddingHorizontal: spacing.lg,
  },

  disabled: {
    opacity: 0.5,
  },

  text: {
    color: colors.surface,
    fontSize: 16,
    fontWeight: "700",
  },
  content: {
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingBottom: spacing.xs,
  },

  primary: {
    backgroundColor: colors.primary,
  },

  secondary: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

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
    marginTop: 4,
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
    borderRadius: 99,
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
    marginTop: 4,
    fontSize: 18,
    fontWeight: "600",
  },

  streak: {
    color: colors.text,
    fontSize: 24,
    fontWeight: "700",
  },
});
