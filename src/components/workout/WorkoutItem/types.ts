export interface WorkoutItemProps {
  title: string;
  description: string;
  exercises: number;
  duration: number;
  isDefault?: boolean;
  onPress?: () => void;
}
