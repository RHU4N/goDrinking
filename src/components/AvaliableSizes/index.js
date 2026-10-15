import { View, ScrollView, Text } from "react-native";
import imageCard from "../../assets/images/size1.png";
import { CardSize } from "../CardSize";
import imageCard2 from "../../assets/images/size2.png";
import { styles } from "./style";

export const AvailableSizes = () => {
  return (
    <View style={styles.containerAvailableSizes}>
      <Text style={styles.textTitle}>
        Tamanhos <Text style={styles.textHighlight}>Disponíveis</Text>
      </Text>

      <ScrollView horizontal contentContainerStyle={styles.ScrollView}>
        <CardSize image={imageCard} amount="269" measure="ml" />
        <CardSize image={imageCard} amount="369" measure="ml" />
        <CardSize image={imageCard} amount="429" measure="ml" />
        <CardSize image={imageCard} amount="609" measure="ml" />
        <CardSize image={imageCard2} amount="1,5" measure="L" />
        <CardSize image={imageCard2} amount="2,5" measure="L" />
      </ScrollView>
    </View>
  );
};
