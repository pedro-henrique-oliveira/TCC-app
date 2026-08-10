import React from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {
  User,
  Mail,
  Phone,
  CreditCard,
  Calendar,
  Lock,
  LogOut,
  Pencil,
} from "lucide-react-native";

import { styles } from "./styles";
import { colors } from "../../theme";

export function ProfileScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Cabeçalho */}
      <View style={styles.header}>
        <View style={styles.avatar}>
          <User size={42} color={colors.primary} />
        </View>

        <View style={styles.headerInfo}>
          <Text style={styles.name}>João da Silva</Text>
          <Text style={styles.subtitle}>Aluno</Text>
        </View>

        <TouchableOpacity style={styles.editButton}>
          <Pencil size={20} color={colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Informações pessoais */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Informações pessoais</Text>

        <View style={styles.inputContainer}>
          <User size={20} color={colors.primary} />

          <View style={styles.inputContent}>
            <Text style={styles.label}>Nome</Text>
            <Text style={styles.value}>João da Silva</Text>
          </View>
        </View>

        <View style={styles.inputContainer}>
          <Mail size={20} color={colors.primary} />

          <View style={styles.inputContent}>
            <Text style={styles.label}>E-mail</Text>
            <Text style={styles.value}>joao@email.com</Text>
          </View>
        </View>

        <View style={styles.inputContainer}>
          <Phone size={20} color={colors.primary} />

          <View style={styles.inputContent}>
            <Text style={styles.label}>Telefone</Text>
            <Text style={styles.value}>(41) 99999-9999</Text>
          </View>
        </View>

        <View style={styles.inputContainer}>
          <CreditCard size={20} color={colors.primary} />

          <View style={styles.inputContent}>
            <Text style={styles.label}>CPF</Text>
            <Text style={styles.value}>000.000.000-00</Text>
          </View>
        </View>

        <View style={styles.inputContainer}>
          <Calendar size={20} color={colors.primary} />

          <View style={styles.inputContent}>
            <Text style={styles.label}>Data de nascimento</Text>
            <Text style={styles.value}>01/01/2000</Text>
          </View>
        </View>
      </View>

      {/* Plano */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Plano</Text>

        <View style={styles.planCard}>
          <View>
            <Text style={styles.planTitle}>Plano Premium</Text>
            <Text style={styles.planDescription}>
              Acesso completo à academia
            </Text>
          </View>

          <Text style={styles.planStatus}>ATIVO</Text>
        </View>
      </View>

      {/* Conta */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Conta</Text>

        <TouchableOpacity style={styles.option}>
          <View style={styles.optionIcon}>
            <Lock size={20} color={colors.primary} />
          </View>

          <Text style={styles.optionText}>Alterar senha</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.logoutButton}>
          <LogOut size={20} color="#EF4444" />

          <Text style={styles.logoutText}>Sair da conta</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

export default ProfileScreen;
