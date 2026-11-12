import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import appRoutes from "./routes/router";

export default function App() {
  
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: "#0C001A" }}>
        <appRoutes />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
