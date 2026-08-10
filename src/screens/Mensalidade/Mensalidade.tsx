import React, { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../theme";

type FormaPagamento = "cartao" | "pix";

export function Mensalidade() {
  const [formaPagamento, setFormaPagamento] =
    useState<FormaPagamento>("cartao");

  const [numeroCartao, setNumeroCartao] = useState("");
  const [nomeCartao, setNomeCartao] = useState("");
  const [validade, setValidade] = useState("");
  const [cvv, setCvv] = useState("");
  const [salvarCartao, setSalvarCartao] = useState(false);
  const [pagando, setPagando] = useState(false);

  const valorPlano = 99.9;
  const desconto = 0;
  const total = valorPlano - desconto;

  function formatarCartao(texto: string) {
    const apenasNumeros = texto.replace(/\D/g, "").slice(0, 16);

    return apenasNumeros.replace(/(\d{4})(?=\d)/g, "$1 ");
  }

  function formatarValidade(texto: string) {
    const apenasNumeros = texto.replace(/\D/g, "").slice(0, 4);

    if (apenasNumeros.length >= 3) {
      return `${apenasNumeros.slice(0, 2)}/${apenasNumeros.slice(2)}`;
    }

    return apenasNumeros;
  }

  function formatarValor(valor: number) {
    return valor.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  }

  function realizarPagamento() {
    if (formaPagamento === "cartao") {
      if (!numeroCartao || numeroCartao.replace(/\D/g, "").length < 16) {
        Alert.alert(
          "Cartão inválido",
          "Digite um número de cartão válido."
        );
        return;
      }

      if (!nomeCartao.trim()) {
        Alert.alert(
          "Nome obrigatório",
          "Digite o nome que está no cartão."
        );
        return;
      }

      if (validade.length < 5) {
        Alert.alert(
          "Validade inválida",
          "Digite a validade do cartão."
        );
        return;
      }

      if (cvv.length < 3) {
        Alert.alert(
          "Código inválido",
          "Digite o código de segurança."
        );
        return;
      }
    }

    setPagando(true);

    // Aqui futuramente entra a integração
    // com o gateway de pagamento.
    setTimeout(() => {
      setPagando(false);

      Alert.alert(
        "Pagamento realizado!",
        `Sua mensalidade de ${formatarValor(
          total
        )} foi processada com sucesso.`,
        [
          {
            text: "OK",
          },
        ]
      );
    }, 1500);
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          {/* TÍTULO */}
          <View style={styles.header}>
            <Text style={styles.title}>Pagamento</Text>

            <Text style={styles.subtitle}>
              Finalize o pagamento da sua mensalidade
            </Text>
          </View>

          <View style={styles.layout}>
            {/* =========================
                PAGAMENTO
            ========================== */}
            <View style={styles.paymentSection}>
              <Text style={styles.sectionTitle}>
                Pagar com
              </Text>

              {/* APPLE PAY / PAGAMENTO RÁPIDO */}
              <TouchableOpacity
                style={styles.applePay}
                activeOpacity={0.8}
                onPress={() => {
                  Alert.alert(
                    "Pagamento rápido",
                    "Pagamento rápido disponível somente após configurar o provedor de pagamentos."
                  );
                }}
              >
                <Ionicons
                  name="logo-apple"
                  size={22}
                  color="#000"
                />

                <Text style={styles.applePayText}>
                  Pay
                </Text>
              </TouchableOpacity>

              <View style={styles.dividerContainer}>
                <View style={styles.divider} />

                <Text style={styles.orText}>Ou</Text>

                <View style={styles.divider} />
              </View>

              {/* FORMAS DE PAGAMENTO */}
              <View style={styles.paymentMethods}>
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.paymentMethod,
                    formaPagamento === "cartao" &&
                      styles.paymentMethodActive,
                  ]}
                  onPress={() =>
                    setFormaPagamento("cartao")
                  }
                >
                  <Ionicons
                    name="card"
                    size={22}
                    color={
                      formaPagamento === "cartao"
                        ? "#fff"
                        : "#aaa"
                    }
                  />

                  <Text
                    style={[
                      styles.paymentMethodText,
                      formaPagamento === "cartao" &&
                        styles.paymentMethodTextActive,
                    ]}
                  >
                    Cartão
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.paymentMethod,
                    formaPagamento === "pix" &&
                      styles.paymentMethodActive,
                  ]}
                  onPress={() =>
                    setFormaPagamento("pix")
                  }
                >
                  <Ionicons
                    name="qr-code-outline"
                    size={22}
                    color={
                      formaPagamento === "pix"
                        ? "#fff"
                        : "#aaa"
                    }
                  />

                  <Text
                    style={[
                      styles.paymentMethodText,
                      formaPagamento === "pix" &&
                        styles.paymentMethodTextActive,
                    ]}
                  >
                    Pix
                  </Text>
                </TouchableOpacity>
              </View>

              {/* =========================
                  CARTÃO
              ========================== */}
              {formaPagamento === "cartao" && (
                <View style={styles.form}>
                  <TextInput
                    style={styles.input}
                    placeholder="Número do cartão"
                    placeholderTextColor="#888"
                    keyboardType="numeric"
                    value={numeroCartao}
                    onChangeText={(texto) =>
                      setNumeroCartao(
                        formatarCartao(texto)
                      )
                    }
                  />

                  <TextInput
                    style={styles.input}
                    placeholder="Nome no cartão"
                    placeholderTextColor="#888"
                    autoCapitalize="words"
                    value={nomeCartao}
                    onChangeText={setNomeCartao}
                  />

                  <View style={styles.inputRow}>
                    <TextInput
                      style={[
                        styles.input,
                        styles.inputHalf,
                      ]}
                      placeholder="Data de validade"
                      placeholderTextColor="#888"
                      keyboardType="numeric"
                      value={validade}
                      onChangeText={(texto) =>
                        setValidade(
                          formatarValidade(texto)
                        )
                      }
                    />

                    <View style={styles.inputSpace} />

                    <View style={styles.cvvContainer}>
                      <TextInput
                        style={styles.cvvInput}
                        placeholder="Código de segurança"
                        placeholderTextColor="#888"
                        keyboardType="numeric"
                        secureTextEntry
                        maxLength={4}
                        value={cvv}
                        onChangeText={(texto) =>
                          setCvv(
                            texto.replace(/\D/g, "")
                          )
                        }
                      />

                      <Ionicons
                        name="card-outline"
                        size={23}
                        color="#777"
                      />
                    </View>
                  </View>

                  {/* SALVAR CARTÃO */}
                  <TouchableOpacity
                    style={styles.saveCard}
                    activeOpacity={0.8}
                    onPress={() =>
                      setSalvarCartao(!salvarCartao)
                    }
                  >
                    <View
                      style={[
                        styles.checkbox,
                        salvarCartao &&
                          styles.checkboxActive,
                      ]}
                    >
                      {salvarCartao && (
                        <Ionicons
                          name="checkmark"
                          size={15}
                          color="#fff"
                        />
                      )}
                    </View>

                    <Text style={styles.saveCardText}>
                      Salvar dados do pagamento
                    </Text>
                  </TouchableOpacity>
                </View>
              )}

              {/* =========================
                  PIX
              ========================== */}
              {formaPagamento === "pix" && (
                <View style={styles.pixContainer}>
                  <View style={styles.pixIcon}>
                    <Ionicons
                      name="qr-code"
                      size={70}
                      color={colors.primary}
                    />
                  </View>

                  <Text style={styles.pixTitle}>
                    Pague com Pix
                  </Text>

                  <Text style={styles.pixDescription}>
                    Após clicar em pagar, o código Pix
                    será gerado para você realizar o
                    pagamento.
                  </Text>

                  <View style={styles.pixInfo}>
                    <Ionicons
                      name="shield-checkmark-outline"
                      size={20}
                      color={colors.primary}
                    />

                    <Text style={styles.pixInfoText}>
                      Pagamento rápido e seguro
                    </Text>
                  </View>
                </View>
              )}
            </View>

            {/* =========================
                RESUMO
            ========================== */}
            <View style={styles.summary}>
              <Text style={styles.planTitle}>
                Plano Premium
              </Text>

              <Text style={styles.planSubtitle}>
                Principais benefícios
              </Text>

              <View style={styles.benefits}>
                <Benefit text="Acesso à academia" />

                <Benefit text="Treinos personalizados" />

                <Benefit text="Acompanhamento do professor" />

                <Benefit text="Histórico de evolução" />

                <Benefit text="Acesso aos exercícios" />
              </View>

              <View style={styles.summaryDivider} />

              <View style={styles.priceRow}>
                <Text style={styles.priceLabel}>
                  Mensalidade
                </Text>

                <Text style={styles.price}>
                  {formatarValor(valorPlano)}
                </Text>
              </View>

              <View style={styles.priceRow}>
                <Text style={styles.priceLabel}>
                  Desconto
                </Text>

                <Text style={styles.discount}>
                  -{formatarValor(desconto)}
                </Text>
              </View>

              <View style={styles.priceRow}>
                <Text style={styles.priceLabel}>
                  Impostos
                </Text>

                <Text style={styles.price}>
                  R$ 0,00
                </Text>
              </View>

              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>
                  A pagar hoje
                </Text>

                <Text style={styles.total}>
                  {formatarValor(total)}
                </Text>
              </View>

              <TouchableOpacity
                style={[
                  styles.payButton,
                  pagando && styles.payButtonDisabled,
                ]}
                activeOpacity={0.8}
                disabled={pagando}
                onPress={realizarPagamento}
              >
                {pagando ? (
                  <Text style={styles.payButtonText}>
                    Processando...
                  </Text>
                ) : (
                  <>
                    <Text style={styles.payButtonText}>
                      Pagar mensalidade
                    </Text>

                    <Ionicons
                      name="arrow-forward"
                      size={20}
                      color="#000"
                    />
                  </>
                )}
              </TouchableOpacity>

              <Text style={styles.legalText}>
                Ao realizar o pagamento, você confirma
                a contratação do plano e concorda com
                os termos de pagamento da academia.
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

/* =========================
   BENEFÍCIO
========================= */

function Benefit({ text }: { text: string }) {
  return (
    <View style={styles.benefit}>
      <Ionicons
        name="checkmark-circle"
        size={19}
        color={colors.primary}
      />

      <Text style={styles.benefitText}>
        {text}
      </Text>
    </View>
  );
}

/* =========================
   ESTILOS
========================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  header: {
    marginBottom: 25,
  },

  title: {
    color: colors.text,
    fontSize: 30,
    fontWeight: "700",
  },

  subtitle: {
    color: "#888",
    fontSize: 14,
    marginTop: 5,
  },

  layout: {
    gap: 20,
  },

  paymentSection: {
    backgroundColor: "#111",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: "#252525",
  },

  sectionTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 15,
  },

  applePay: {
    height: 48,
    backgroundColor: "#fff",
    borderRadius: 13,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },

  applePayText: {
    color: "#000",
    fontSize: 19,
    fontWeight: "600",
    marginLeft: 5,
  },

  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 20,
  },

  divider: {
    flex: 1,
    height: 1,
    backgroundColor: "#333",
  },

  orText: {
    color: "#888",
    marginHorizontal: 12,
    fontSize: 13,
  },

  paymentMethods: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 14,
  },

  paymentMethod: {
    flex: 1,
    minHeight: 75,
    backgroundColor: "#252525",
    borderRadius: 15,
    padding: 14,
    justifyContent: "center",
  },

  paymentMethodActive: {
    borderWidth: 2,
    borderColor: "#aaa",
    backgroundColor: "#222",
  },

  paymentMethodText: {
    color: "#999",
    fontSize: 15,
    fontWeight: "700",
    marginTop: 7,
  },

  paymentMethodTextActive: {
    color: "#fff",
  },

  form: {
    marginTop: 5,
  },

  input: {
    height: 58,
    backgroundColor: "#292929",
    borderRadius: 14,
    color: colors.text,
    paddingHorizontal: 16,
    fontSize: 15,
    marginBottom: 12,
  },

  inputRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  inputHalf: {
    flex: 1,
    marginBottom: 0,
  },

  inputSpace: {
    width: 10,
  },

  cvvContainer: {
    flex: 1,
    height: 58,
    backgroundColor: "#292929",
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    paddingRight: 13,
  },

  cvvInput: {
    flex: 1,
    height: 58,
    color: colors.text,
    paddingHorizontal: 16,
    fontSize: 14,
  },

  saveCard: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 18,
  },

  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "#666",
    marginRight: 9,
    justifyContent: "center",
    alignItems: "center",
  },

  checkboxActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },

  saveCardText: {
    color: "#aaa",
    fontSize: 13,
    flex: 1,
  },

  pixContainer: {
    backgroundColor: "#1b1b1b",
    borderRadius: 16,
    padding: 25,
    alignItems: "center",
    marginTop: 5,
  },

  pixIcon: {
    width: 120,
    height: 120,
    backgroundColor: "#111",
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 18,
  },

  pixTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: "700",
  },

  pixDescription: {
    color: "#888",
    textAlign: "center",
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
  },

  pixInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 18,
  },

  pixInfoText: {
    color: "#aaa",
    marginLeft: 7,
    fontSize: 13,
  },

  summary: {
    backgroundColor: "#2d2d2d",
    borderRadius: 22,
    padding: 22,
    borderWidth: 1,
    borderColor: "#444",
  },

  planTitle: {
    color: colors.text,
    fontSize: 28,
    fontWeight: "700",
  },

  planSubtitle: {
    color: "#aaa",
    fontSize: 14,
    marginTop: 25,
    marginBottom: 14,
  },

  benefits: {
    gap: 14,
  },

  benefit: {
    flexDirection: "row",
    alignItems: "center",
  },

  benefitText: {
    color: "#ddd",
    fontSize: 14,
    marginLeft: 10,
    flex: 1,
  },

  summaryDivider: {
    height: 1,
    backgroundColor: "#555",
    marginVertical: 22,
  },

  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 13,
  },

  priceLabel: {
    color: "#aaa",
    fontSize: 14,
  },

  price: {
    color: "#ddd",
    fontSize: 14,
  },

  discount: {
    color: "#7fc8ff",
    fontSize: 14,
  },

  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 4,
  },

  totalLabel: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "700",
  },

  total: {
    color: colors.text,
    fontSize: 17,
    fontWeight: "700",
  },

  payButton: {
    height: 56,
    backgroundColor: "#fff",
    borderRadius: 28,
    marginTop: 25,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
  },

  payButtonDisabled: {
    opacity: 0.6,
  },

  payButtonText: {
    color: "#000",
    fontSize: 15,
    fontWeight: "700",
  },

  legalText: {
    color: "#888",
    fontSize: 10,
    lineHeight: 15,
    marginTop: 20,
    textAlign: "center",
  },
});

export default Mensalidade;