import { View, Text, ScrollView } from "react-native";
import { Logo } from "../../components/Logo";
import { OurOffers } from "../../components/OurOffers";
import { AvailableSizes } from "../../components/AvaliableSizes";
import { styles } from "./style";
import { useFonts } from "expo-font";
import { OurHighlights } from "../../components/OurHighlights";

export const HomeScreen = () => {
  useFonts({
    Oswald: require("../../assets/fonts/Oswald-VariableFont_wght.ttf"),
  });

  return (
    <ScrollView contentContainerStyle={styles.containerHomeScreen}>
      <Logo />
      <OurOffers />
      <AvailableSizes />
      <OurHighlights />
    </ScrollView>
  );
};
