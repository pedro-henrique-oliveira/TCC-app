import { ActivityIndicator, Pressable, Text, View } from "react-native";

import { styles } from "./styles";
import { ButtonProps } from "./types";

export function Button({
  title,
  onPress,
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  variant = "primary",
  style,
}: ButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.button,
        styles[variant],
        (disabled || loading) && styles.disabled,
        pressed && { opacity: 0.85 },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color="#000" />
      ) : (
        <View style={styles.content}>
          {leftIcon}

          <Text style={styles.text}>{title}</Text>

          {rightIcon}
        </View>
      )}
    </Pressable>
  );
}
