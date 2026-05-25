import { Stack } from "expo-router";
import { View } from "react-native";
import "./global.css";

export default function Layout() {
  return (
    <View style={{ flex: 1, backgroundColor: "#6B4E2E" }}>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: "#6B4E2E",
          },
        }}
      />
    </View>
  );
}