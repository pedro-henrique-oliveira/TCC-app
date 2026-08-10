import { StyleSheet, Text, View } from "react-native";
import { colors } from "../../theme";

export function Login() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    color: colors.text,
    fontSize: 30,
    fontWeight: "700",
  },
});
