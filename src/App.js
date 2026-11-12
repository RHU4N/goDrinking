import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import AppRoutes from "./routes/routes";

export default function App() {
  
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: "#0C001A" }}>
        <AppRoutes />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
