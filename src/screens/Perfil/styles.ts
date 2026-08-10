import { StyleSheet } from "react-native";
import { colors } from "../../theme";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 28,
  },

  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.primary + "20",
    alignItems: "center",
    justifyContent: "center",
  },

  headerInfo: {
    flex: 1,
    marginLeft: 15,
  },

  name: {
    fontSize: 22,
    fontWeight: "700",
    color: colors.text,
  },

  subtitle: {
    marginTop: 4,
    fontSize: 14,
    color: colors.textSecondary,
  },

  editButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.primary + "15",
    alignItems: "center",
    justifyContent: "center",
  },

  section: {
    marginBottom: 24,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 12,
  },

  inputContainer: {
  flexDirection: "row",
  alignItems: "center",
  backgroundColor: colors.surface,
  borderRadius: 14,
  padding: 15,
  marginBottom: 10,
},


  inputContent: {
    marginLeft: 13,
    flex: 1,
  },

  label: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 3,
  },

  value: {
    fontSize: 15,
    fontWeight: "500",
    color: colors.text,
  },

  planCard: {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  backgroundColor: colors.surface,
  borderRadius: 16,
  padding: 18,
},

  planTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
  },

  planDescription: {
    marginTop: 5,
    fontSize: 13,
    color: colors.textSecondary,
  },

  planStatus: {
    backgroundColor: "#22C55E20",
    color: "#22C55E",
    fontSize: 11,
    fontWeight: "800",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },

  option: {
  flexDirection: "row",
  alignItems: "center",
  backgroundColor: colors.surface,
  borderRadius: 14,
  padding: 16,
  marginBottom: 10,
},

  optionIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.primary + "15",
    alignItems: "center",
    justifyContent: "center",
  },

  optionText: {
    marginLeft: 13,
    fontSize: 15,
    fontWeight: "600",
    color: colors.text,
  },

  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#EF444415",
    borderRadius: 14,
    padding: 16,
    marginTop: 8,
  },

  logoutText: {
    marginLeft: 10,
    fontSize: 15,
    fontWeight: "700",
    color: "#EF4444",
  },
});