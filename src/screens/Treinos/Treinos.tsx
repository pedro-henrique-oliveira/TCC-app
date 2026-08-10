import React, { useMemo, useState } from "react";
import {
  FlatList,
  Modal,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { ComponentProps } from "react";
import { colors } from "../../theme";

type IoniconName = ComponentProps<typeof Ionicons>["name"];

type Treino = {
  id: string;
  nome: string;
  objetivo: string;
  professor: string;
  exercicios: number;
  alunos: number;
  dias: string[];
};

const TREINOS_INICIAIS: Treino[] = [
  {
    id: "1",
    nome: "Hipertrofia A",
    objetivo: "Ganho de Massa",
    professor: "Pedro",
    exercicios: 8,
    alunos: 15,
    dias: ["Seg", "Ter", "Qui", "Sex"],
  },
  {
    id: "2",
    nome: "Hipertrofia B",
    objetivo: "Ganho de Massa",
    professor: "Kauan",
    exercicios: 9,
    alunos: 11,
    dias: ["Seg", "Qua", "Sex"],
  },
  {
    id: "3",
    nome: "Emagrecimento",
    objetivo: "Perda de Peso",
    professor: "Carlos",
    exercicios: 10,
    alunos: 22,
    dias: ["Ter", "Qui", "Sab"],
  },
  {
    id: "4",
    nome: "Funcional",
    objetivo: "Condicionamento",
    professor: "Amanda",
    exercicios: 7,
    alunos: 18,
    dias: ["Seg", "Qua", "Sex"],
  },
];

interface BotaoProps {
  onPress: () => void;
  label?: string;
  icon?: IoniconName;
  variant?: "primary" | "secondary";
  size?: "small" | "medium" | "large";
  style?: any;
}

function Botao({
  onPress,
  label,
  icon,
  variant = "primary",
  size = "medium",
  style,
}: BotaoProps) {
  const buttonStyles = {
    primary: styles.botaoPrimary,
    secondary: styles.botaoSecondary,
  };

  const sizeStyles = {
    small: styles.botaoSmall,
    medium: styles.botaoMedium,
    large: styles.botaoLarge,
  };

  return (
    <TouchableOpacity
      activeOpacity={0.75}
      onPress={onPress}
      style={[
        buttonStyles[variant],
        sizeStyles[size],
        style,
      ]}
    >
      {icon && (
        <Ionicons
          name={icon}
          size={size === "small" ? 17 : size === "medium" ? 20 : 23}
          color={variant === "secondary" ? colors.text : "#fff"}
        />
      )}

      {label && (
        <Text
          style={[
            styles.botaoTexto,
            variant === "secondary" && styles.botaoTextoSecondary,
          ]}
        >
          {label}
        </Text>
      )}
    </TouchableOpacity>
  );
}

export function Workouts() {
  const [pesquisa, setPesquisa] = useState("");
  const [treinoSelecionado, setTreinoSelecionado] =
    useState<Treino | null>(null);

  /*
   * Treinos disponíveis para o aluno.
   *
   * Aqui você poderá futuramente substituir
   * TREINOS_INICIAIS pelos treinos vindos da API.
   */
  const [treinosLista] = useState<Treino[]>(TREINOS_INICIAIS);

  const treinos = useMemo(() => {
    const texto = pesquisa.toLowerCase().trim();

    if (!texto) {
      return treinosLista;
    }

    return treinosLista.filter(
      (treino) =>
        treino.nome.toLowerCase().includes(texto) ||
        treino.objetivo.toLowerCase().includes(texto) ||
        treino.professor.toLowerCase().includes(texto)
    );
  }, [pesquisa, treinosLista]);

  const totalTreinos = treinosLista.length;

  const totalExercicios = treinosLista.reduce(
    (total, treino) => total + treino.exercicios,
    0
  );

  function abrirTreino(treino: Treino) {
    setTreinoSelecionado(treino);
  }

  function fecharTreino() {
    setTreinoSelecionado(null);
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Meus Treinos</Text>
          <Text style={styles.subtitle}>
            Confira seus treinos de hoje
          </Text>
        </View>

        <View style={styles.profileIcon}>
          <Ionicons
            name="person"
            size={22}
            color={colors.primary}
          />
        </View>
      </View>

      {/* PESQUISA */}
      <View style={styles.search}>
        <Ionicons
          name="search"
          size={20}
          color="#888"
          style={styles.searchIcon}
        />

        <TextInput
          placeholder="Pesquisar treino..."
          placeholderTextColor="#777"
          style={styles.input}
          value={pesquisa}
          onChangeText={setPesquisa}
        />

        {pesquisa.length > 0 && (
          <TouchableOpacity
            onPress={() => setPesquisa("")}
            style={styles.clearButton}
          >
            <Ionicons
              name="close-circle"
              size={20}
              color="#777"
            />
          </TouchableOpacity>
        )}
      </View>

      {/* RESUMO DO ALUNO */}
      <View style={styles.stats}>
        <View style={styles.card}>
          <View style={styles.cardIcon}>
            <Ionicons
              name="barbell-outline"
              size={22}
              color={colors.primary}
            />
          </View>

          <Text style={styles.number}>{totalTreinos}</Text>
          <Text style={styles.label}>Treinos</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.cardIcon}>
            <Ionicons
              name="fitness-outline"
              size={22}
              color={colors.primary}
            />
          </View>

          <Text style={styles.number}>{totalExercicios}</Text>
          <Text style={styles.label}>Exercícios</Text>
        </View>
      </View>

      {/* TÍTULO DA LISTA */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Seus treinos</Text>

        <Text style={styles.resultCount}>
          {treinos.length}{" "}
          {treinos.length === 1 ? "treino" : "treinos"}
        </Text>
      </View>

      {/* LISTA */}
      <FlatList
        data={treinos}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <Ionicons
                name="search-outline"
                size={40}
                color="#666"
              />
            </View>

            <Text style={styles.emptyTitle}>
              Nenhum treino encontrado
            </Text>

            <Text style={styles.emptyText}>
              Tente pesquisar por outro nome, objetivo ou professor.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.workoutCard}>
            {/* CABEÇALHO DO TREINO */}
            <View style={styles.workoutHeader}>
              <View style={styles.workoutIcon}>
                <Ionicons
                  name="barbell"
                  size={24}
                  color="#fff"
                />
              </View>

              <View style={styles.workoutTitleContainer}>
                <Text style={styles.workoutTitle}>
                  {item.nome}
                </Text>

                <Text style={styles.workoutSubtitle}>
                  {item.objetivo}
                </Text>
              </View>
            </View>

            {/* INFORMAÇÕES */}
            <View style={styles.infoContainer}>
              <View style={styles.infoRow}>
                <Ionicons
                  name="person-outline"
                  size={18}
                  color="#999"
                />

                <Text style={styles.info}>
                  Professor:{" "}
                  <Text style={styles.infoValue}>
                    {item.professor}
                  </Text>
                </Text>
              </View>

              <View style={styles.infoRow}>
                <Ionicons
                  name="fitness-outline"
                  size={18}
                  color="#999"
                />

                <Text style={styles.info}>
                  Exercícios:{" "}
                  <Text style={styles.infoValue}>
                    {item.exercicios}
                  </Text>
                </Text>
              </View>
            </View>

            {/* DIAS */}
            <Text style={styles.daysTitle}>
              Dias do treino
            </Text>

            <View style={styles.days}>
              {item.dias.map((dia, index) => (
                <View key={`${dia}-${index}`} style={styles.day}>
                  <Text style={styles.dayText}>{dia}</Text>
                </View>
              ))}
            </View>

            {/* BOTÃO VER TREINO */}
            <Botao
              label="Ver treino"
              icon="eye-outline"
              size="large"
              onPress={() => abrirTreino(item)}
              style={styles.viewButton}
            />
          </View>
        )}
      />

      {/* MODAL DO TREINO */}
      <Modal
        visible={treinoSelecionado !== null}
        animationType="slide"
        transparent
        onRequestClose={fecharTreino}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>
            <View style={styles.modalHeader}>
              <View style={{ flex: 1 }}>
                <Text style={styles.modalTitle}>
                  {treinoSelecionado?.nome}
                </Text>

                <Text style={styles.modalSubtitle}>
                  {treinoSelecionado?.objetivo}
                </Text>
              </View>

              <TouchableOpacity
                onPress={fecharTreino}
                style={styles.closeButton}
              >
                <Ionicons
                  name="close"
                  size={24}
                  color={colors.text}
                />
              </TouchableOpacity>
            </View>

            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.modalContent}
            >
              {/* OBJETIVO */}
              <View style={styles.detailCard}>
                <View style={styles.detailIcon}>
                  <Ionicons
                    name="flag-outline"
                    size={23}
                    color={colors.primary}
                  />
                </View>

                <View style={styles.detailTextContainer}>
                  <Text style={styles.detailLabel}>
                    Objetivo
                  </Text>

                  <Text style={styles.detailValue}>
                    {treinoSelecionado?.objetivo}
                  </Text>
                </View>
              </View>

              {/* PROFESSOR */}
              <View style={styles.detailCard}>
                <View style={styles.detailIcon}>
                  <Ionicons
                    name="person-outline"
                    size={23}
                    color={colors.primary}
                  />
                </View>

                <View style={styles.detailTextContainer}>
                  <Text style={styles.detailLabel}>
                    Professor
                  </Text>

                  <Text style={styles.detailValue}>
                    {treinoSelecionado?.professor}
                  </Text>
                </View>
              </View>

              {/* EXERCÍCIOS */}
              <View style={styles.detailCard}>
                <View style={styles.detailIcon}>
                  <Ionicons
                    name="fitness-outline"
                    size={23}
                    color={colors.primary}
                  />
                </View>

                <View style={styles.detailTextContainer}>
                  <Text style={styles.detailLabel}>
                    Exercícios
                  </Text>

                  <Text style={styles.detailValue}>
                    {treinoSelecionado?.exercicios} exercícios
                  </Text>
                </View>
              </View>

              {/* DIAS */}
              <View style={styles.modalSection}>
                <Text style={styles.modalSectionTitle}>
                  Dias do treino
                </Text>

                <View style={styles.modalDays}>
                  {treinoSelecionado?.dias.map(
                    (dia, index) => (
                      <View
                        key={`${dia}-${index}`}
                        style={styles.modalDay}
                      >
                        <Ionicons
                          name="calendar-outline"
                          size={17}
                          color="#fff"
                        />

                        <Text style={styles.modalDayText}>
                          {dia}
                        </Text>
                      </View>
                    )
                  )}
                </View>
              </View>

              {/* EXERCÍCIOS */}
              <View style={styles.exerciseInfo}>
                <View style={styles.exerciseInfoIcon}>
                  <Ionicons
                    name="information-circle-outline"
                    size={22}
                    color={colors.primary}
                  />
                </View>

                <Text style={styles.exerciseInfoText}>
                  Este treino possui{" "}
                  <Text style={styles.exerciseInfoBold}>
                    {treinoSelecionado?.exercicios}
                  </Text>{" "}
                  exercícios definidos pelo seu professor.
                </Text>
              </View>

              <Botao
                label="Fechar"
                icon="checkmark"
                variant="primary"
                size="large"
                onPress={fecharTreino}
                style={styles.closeModalButton}
              />
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 20,
    paddingTop: 10,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 22,
  },

  title: {
    color: colors.text,
    fontSize: 30,
    fontWeight: "700",
  },

  subtitle: {
    color: "#888",
    fontSize: 14,
    marginTop: 4,
  },

  profileIcon: {
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: "#1f1f1f",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#333",
  },

  search: {
    backgroundColor: "#1f1f1f",
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    height: 52,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#292929",
  },

  searchIcon: {
    marginLeft: 14,
    marginRight: 8,
  },

  input: {
    flex: 1,
    color: colors.text,
    height: 52,
    fontSize: 15,
  },

  clearButton: {
    padding: 12,
  },

  stats: {
    flexDirection: "row",
    marginBottom: 24,
    gap: 10,
  },

  card: {
    flex: 1,
    backgroundColor: "#1f1f1f",
    borderRadius: 16,
    padding: 15,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#292929",
  },

  cardIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.05)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 7,
  },

  number: {
    color: colors.primary,
    fontSize: 25,
    fontWeight: "700",
  },

  label: {
    color: "#999",
    marginTop: 3,
    fontSize: 13,
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  sectionTitle: {
    color: colors.text,
    fontSize: 21,
    fontWeight: "700",
  },

  resultCount: {
    color: "#777",
    fontSize: 13,
  },

  list: {
    paddingBottom: 30,
  },

  workoutCard: {
    backgroundColor: "#1f1f1f",
    borderRadius: 18,
    padding: 18,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#292929",
  },

  workoutHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },

  workoutIcon: {
    width: 52,
    height: 52,
    borderRadius: 15,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 13,
  },

  workoutTitleContainer: {
    flex: 1,
  },

  workoutTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: "700",
  },

  workoutSubtitle: {
    color: colors.primary,
    fontSize: 14,
    marginTop: 4,
  },

  infoContainer: {
    backgroundColor: "#181818",
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 4,
  },

  info: {
    color: "#aaa",
    marginLeft: 9,
    fontSize: 14,
  },

  infoValue: {
    color: colors.text,
    fontWeight: "600",
  },

  daysTitle: {
    color: "#999",
    fontSize: 13,
    marginBottom: 9,
  },

  days: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 8,
  },

  day: {
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 20,
    paddingHorizontal: 13,
    paddingVertical: 7,
    marginRight: 7,
    marginBottom: 7,
    borderWidth: 1,
    borderColor: "#333",
  },

  dayText: {
    color: colors.text,
    fontWeight: "600",
    fontSize: 13,
  },

  viewButton: {
    width: "100%",
    marginTop: 5,
  },

  botaoPrimary: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },

  botaoSecondary: {
    backgroundColor: "#2d2d2d",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#444",
  },

  botaoSmall: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    minHeight: 34,
  },

  botaoMedium: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 44,
  },

  botaoLarge: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    minHeight: 48,
    borderRadius: 12,
  },

  botaoTexto: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
    marginLeft: 8,
  },

  botaoTextoSecondary: {
    color: colors.text,
  },

  empty: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
    paddingHorizontal: 30,
  },

  emptyIcon: {
    width: 75,
    height: 75,
    borderRadius: 38,
    backgroundColor: "#1f1f1f",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 18,
  },

  emptyTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
  },

  emptyText: {
    color: "#777",
    fontSize: 14,
    textAlign: "center",
    marginTop: 8,
    lineHeight: 21,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "flex-end",
  },

  modal: {
    backgroundColor: "#1f1f1f",
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    padding: 20,
    maxHeight: "88%",
  },

  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },

  modalTitle: {
    color: colors.text,
    fontSize: 24,
    fontWeight: "700",
  },

  modalSubtitle: {
    color: colors.primary,
    fontSize: 14,
    marginTop: 4,
  },

  closeButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#2d2d2d",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
  },

  modalContent: {
    paddingBottom: 20,
  },

  detailCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#181818",
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
  },

  detailIcon: {
    width: 45,
    height: 45,
    borderRadius: 13,
    backgroundColor: "rgba(255,255,255,0.05)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  detailTextContainer: {
    flex: 1,
  },

  detailLabel: {
    color: "#777",
    fontSize: 12,
    marginBottom: 3,
  },

  detailValue: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "600",
  },

  modalSection: {
    marginTop: 15,
    marginBottom: 15,
  },

  modalSectionTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 10,
  },

  modalDays: {
    flexDirection: "row",
    flexWrap: "wrap",
  },

  modalDay: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.primary,
    borderRadius: 20,
    paddingHorizontal: 13,
    paddingVertical: 8,
    marginRight: 8,
    marginBottom: 8,
  },

  modalDayText: {
    color: "#fff",
    fontWeight: "600",
    marginLeft: 6,
  },

  exerciseInfo: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.04)",
    borderRadius: 14,
    padding: 14,
    marginTop: 5,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#303030",
  },

  exerciseInfoIcon: {
    marginRight: 10,
  },

  exerciseInfoText: {
    flex: 1,
    color: "#aaa",
    fontSize: 14,
    lineHeight: 20,
  },

  exerciseInfoBold: {
    color: colors.text,
    fontWeight: "700",
  },

  closeModalButton: {
    width: "100%",
  },
});