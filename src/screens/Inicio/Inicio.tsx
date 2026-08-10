import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Header } from "../../components/common/Header/Header";
import { ProgressCard } from "../../components/home/ProgressCard/ProgressCard";
import { StreakCard } from "../../components/home/StreakCard/StreakCard";
import { MensalidadeCard } from "../../components/payment/PaymentCard/PaymentCard";
import { WorkoutCard } from "../../components/workout/WorkoutCard/WorkoutCard";
import { styles } from "./styles";

export function Inicio() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Header name="Kauan" />

        <WorkoutCard />

        <ProgressCard />

        <MensalidadeCard />

        <StreakCard />
      </ScrollView>
    </SafeAreaView>
  );
}
