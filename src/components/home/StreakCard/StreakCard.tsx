import { Flame } from "lucide-react-native";
import { Text } from "react-native";

import { InfoCard } from "../../common/InfoCard/InfoCard";

import { colors } from "../../../theme";

import { styles } from "./styles";

export function StreakCard() {
  return (
    <InfoCard
      title="Sequência"
      icon={<Flame size={22} color={colors.primary} />}
    >
      <Text style={styles.days}>12 dias treinando</Text>

      <Text style={styles.info}>Continue assim!</Text>
    </InfoCard>
  );
}
