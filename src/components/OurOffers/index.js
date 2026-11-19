import { View, Image, ScrollView, Text,Pressable } from "react-native";
import { styles } from "./styles";
import card1 from "../../assets/images/card1.png";
import card2 from "../../assets/images/card2.png";
import card3 from "../../assets/images/card3.png";
import { useNavigation } from "@react-navigation/native";

export const OurOffers = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.containerOurOffers}>
      <Text style={styles.textOffers}>
        Nossas
        <Text style={styles.textHightlight}> Ofertas</Text>
      </Text>
      <ScrollView horizontal contentContainerStyle={styles.scrollContent}>
        <Pressable onPress={() => navigation.navigate("products")}>
        <Image source={card1}  />
        </Pressable>
        <Image source={card2}  />
        <Image source={card3}  />
      </ScrollView>
    </View>
  );
};
