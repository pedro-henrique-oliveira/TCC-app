import { StyleSheet } from "react-native";

import { colors, radius, spacing } from "../../../theme";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",

    backgroundColor: colors.surface,

    padding: spacing.lg,
    marginBottom: spacing.md,

    borderRadius: radius.lg,

    borderWidth: 1,
    borderColor: colors.border,
  },

  iconContainer: {
    width: 48,
    height: 48,

    borderRadius: 24,

    backgroundColor: colors.secondary,

    justifyContent: "center",
    alignItems: "center",
  },

  content: {
    flex: 1,
    marginLeft: spacing.md,
  },

  title: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "700",
  },

  description: {
    color: colors.textSecondary,
    marginTop: 2,
  },

  info: {
    color: colors.textSecondary,
    marginTop: spacing.xs,
    fontSize: 13,
  },
});
