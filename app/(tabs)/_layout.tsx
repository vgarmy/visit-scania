import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#D97706",

        tabBarStyle: {
          height: 90,
          paddingTop: 5,
          paddingBottom: 10,
          borderTopLeftRadius: 10,
          borderTopRightRadius: 10,
        },

        tabBarItemStyle: {
          paddingVertical: 5,
        },
      }}
    >
      {/* Hem */}
      <Tabs.Screen
        name="index"
        options={{
          title: "Hem",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      />

      {/* Sevärdheter (lista) */}
      <Tabs.Screen
        name="sevardheter"
        options={{
          title: "Sevärdheter",
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="map-outline" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profil",
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="map-outline" size={size} color={color} />
          ),
        }}
      />

      {/* ✅ Dölj detaljsidan från tab-baren */}
      <Tabs.Screen
        name="sevardheter/[id]"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}
