import { Wallet } from "lucide-react-native";
import { Text } from "react-native";

import { InfoCard } from "../../common/InfoCard/InfoCard";

import { colors } from "../../../theme";

import { styles } from "./styles";

export function MensalidadeCard() {
  return (
    <InfoCard
      title="Mensalidade"
      icon={<Wallet size={22} color={colors.primary} />}
    >
      <Text style={styles.status}>Em dia</Text>

      <Text style={styles.info}>Próximo vencimento</Text>

      <Text style={styles.date}>10/08/2026</Text>
    </InfoCard>
  );
}
