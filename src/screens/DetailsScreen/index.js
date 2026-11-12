import { View, Image, Text } from "react-native";
import ProductImage from "../../assets/images/size1.png";
import CardDetails from "../../assets/images/cardProductDetail.png";
import { useFonts } from "expo-font";
import { styles } from "./style";
import { ButtonPrimary } from "../../components/ButtonPrimary";

export const DetailsScreen = () => {
  useFonts({
    Oswald: require("../../assets/fonts/Oswald-VariableFont_wght.ttf"),
  });
  return (
    <View style ={styles.containerDetails}>
      <View style={styles.featuredProducts}>
        <Image source={ProductImage} />
        <View style={styles.imagesProducts}>
          <Image source={CardDetails} />
          <Image source={CardDetails} />
          <Image source={CardDetails} />
          <Image source={CardDetails} />
        </View>
      </View>
      <View style={styles.detailsProducts}>
        <Text style={styles.volumeProduct}>269ml</Text>
        <View>
          <View>
            <Text style={styles.TextTitle}>TNT ENERGY</Text>
            <Text style={styles.textHighlight}>Açai com Guaraná</Text>
          </View>
          <Text style={styles.textDescription}>
            Combina o sabor marcante do açaí com o toque do guaraná em uma bebida energética refrescante. Ideal para quem bus...
          </Text>
        </View>
        <ButtonPrimary title="Comprar" />
      </View>
    </View>
  );
};
