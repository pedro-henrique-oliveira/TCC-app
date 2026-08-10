import { ChevronRight, Dumbbell } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";

import { colors } from "../../../theme";
import { styles } from "./styles";

import { WorkoutItemProps } from "./types";

export function WorkoutItem({
  title,
  description,
  exercises,
  duration,
  onPress,
}: WorkoutItemProps) {
  return (
    <Pressable style={styles.container} onPress={onPress}>
      <View style={styles.iconContainer}>
        <Dumbbell size={22} color={colors.primary} />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>

        <Text style={styles.description}>{description}</Text>

        <Text style={styles.info}>
          {exercises} exercícios • {duration} min
        </Text>
      </View>

      <ChevronRight size={22} color={colors.textSecondary} />
    </Pressable>
  );
}
