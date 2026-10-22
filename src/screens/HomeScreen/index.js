import { View, Text, Image, ScrollView } from "react-native";
import logo from "../../assets/images/logo.png";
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
      <Image source={logo} style={styles.logoHome} />
      <OurOffers />
      <AvailableSizes />
      <OurHighlights />
    </ScrollView>
  );
};
