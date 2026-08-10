import { Workout } from "../types/workout";

export const workouts: Workout[] = [
  {
    id: "1",
    title: "Treino A",
    description: "Peito e Tríceps",
    exercises: 8,
    duration: 55,
    isDefault: true,
  },

  {
    id: "2",
    title: "Treino B",
    description: "Costas e Bíceps",
    exercises: 7,
    duration: 50,
    isDefault: true,
  },

  {
    id: "3",
    title: "Upper",
    description: "Criado por você",
    exercises: 6,
    duration: 40,
    isDefault: false,
  },
];
