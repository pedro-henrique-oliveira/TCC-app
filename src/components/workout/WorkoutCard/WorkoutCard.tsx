import { Dumbbell } from "lucide-react-native";
import { Text } from "react-native";

import { Button } from "../../common/Button/Button";
import { InfoCard } from "../../common/InfoCard/InfoCard";

import { colors } from "../../../theme";

import { styles } from "./styles";

export function WorkoutCard() {
  return (
    <InfoCard
      title="Próximo treino"
      icon={<Dumbbell size={22} color={colors.primary} />}
    >
      <Text style={styles.name}>Treino A</Text>

      <Text style={styles.description}>Peito e Tríceps</Text>

      <Text style={styles.info}>8 exercícios • 55 minutos</Text>

      <Button title="Iniciar treino" onPress={() => {}} />
    </InfoCard>
  );
}
