import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StartScreen } from './screens/StartPage';

export default function App() {
  return (
    <SafeAreaView>
      <StartScreen />
    </SafeAreaView>
  );
}


