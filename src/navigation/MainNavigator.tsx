import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import { Inicio } from "../screens/Inicio/Inicio";
import  Profile  from "../screens/Perfil/Perfil"
import { Workouts } from "../screens/Treinos/Treinos";
import Mensalidade from "../screens/Mensalidade/Mensalidade"
import { colors } from "../theme";

import { Dumbbell, House, User, Wallet } from "lucide-react-native";

const Tab = createBottomTabNavigator();

export function MainNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,

        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: 65,
        },

        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
      }}
    >
      <Tab.Screen
        name="Inicio"
        component={Inicio}
        options={{
          tabBarIcon: ({ color, size }) => <House color={color} size={size} />,
        }}
      />

      <Tab.Screen
        name="Treinos"
        component={Workouts}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Dumbbell color={color} size={size} />
          ),
        }}
      />

      <Tab.Screen
        name="Mensalidade"
        component={Mensalidade}
        options={{
          tabBarIcon: ({ color, size }) => <Wallet color={color} size={size} />,
        }}
      />

      <Tab.Screen
        name="Perfil"
        component={Profile}
        options={{
          tabBarIcon: ({ color, size }) => <User color={color} size={size} />,
        }}
      />
    </Tab.Navigator>
  );
}
