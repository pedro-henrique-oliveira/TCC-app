import { Text, View } from "react-native";

import { styles } from "./styles";

interface HeaderProps {
  name: string;
}

export function Header({ name }: HeaderProps) {
  const hour = new Date().getHours();

  const greeting =
    hour < 12 ? "Bom dia" : hour < 18 ? "Boa tarde" : "Boa noite";

  return (
    <View style={styles.container}>
      <Text style={styles.greeting}>{greeting} 👋</Text>

      <Text style={styles.name}>{name}</Text>

      <Text style={styles.subtitle}>Continue evoluindo hoje.</Text>
    </View>
  );
}
