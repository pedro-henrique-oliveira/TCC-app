import { ChartNoAxesColumn } from "lucide-react-native";
import { Text, View } from "react-native";

import { InfoCard } from "../../common/InfoCard/InfoCard";

import { colors } from "../../../theme";

import { styles } from "./styles";

export function ProgressCard() {
  return (
    <InfoCard
      title="Progresso semanal"
      icon={<ChartNoAxesColumn size={22} color={colors.primary} />}
    >
      <View style={styles.background}>
        <View style={styles.fill} />
      </View>

      <Text style={styles.info}>4 de 5 treinos concluídos</Text>
    </InfoCard>
  );
}
