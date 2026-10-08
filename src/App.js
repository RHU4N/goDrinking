import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
// import { StartScreen } from './screens/StartScreen';
import { HomeScreen } from "./screens/HomeScreen";

export default function App() {
  
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        {/* <StartScreen /> */}
        <HomeScreen />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
