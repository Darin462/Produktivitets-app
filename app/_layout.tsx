import * as navigationBar from "expo-navigation-bar";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import colors from "./styles/appColors";

navigationBar.setBackgroundColorAsync("black");
navigationBar.setButtonStyleAsync("light");

export default function RootLayout() {
  return (
    <View style={{ flex: 1, backgroundColor: colors.primary }}>
      <StatusBar style="light" />
      <SafeAreaProvider style={{ flex: 1, backgroundColor: colors.primary }}>
      <Stack
        screenOptions={{
          headerShown: false
        }}
      />
    </SafeAreaProvider>
    </View>
  );
}
