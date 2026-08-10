import { Text, View } from "react-native";

import { styles } from "./styles";
import { InfoCardProps } from "./types";

export function InfoCard({ title, icon, children }: InfoCardProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {icon}

        <Text style={styles.title}>{title}</Text>
      </View>

      {children}
    </View>
  );
}
