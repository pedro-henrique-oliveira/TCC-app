import { ReactNode } from "react";
import { PressableProps, StyleProp, ViewStyle } from "react-native";

export interface ButtonProps extends PressableProps {
  title: string;

  loading?: boolean;

  disabled?: boolean;

  leftIcon?: ReactNode;

  rightIcon?: ReactNode;

  variant?: "primary" | "secondary";

  style?: StyleProp<ViewStyle>;
}
