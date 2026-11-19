import { ScrollView, Image, TextInput, View, Text } from "react-native";
import filterImage from "../../assets/images/filter.png";
import productImage from "../../assets/images/product1.png";
import { CardProduct } from "../../components/CardProduct";
import { Logo } from "../../components/Logo";
import { styles } from "./style";
import { useFonts } from "expo-font";
import { useNavigation } from "@react-navigation/native";

export const ProductsScreen = () => {
  const navigation = useNavigation();
  useFonts({
    Oswald: require("../../assets/fonts/Oswald-VariableFont_wght.ttf"),
  });

  return (
    <ScrollView contentContainerStyle={styles.containerProductsScreen}>
      <Logo />
      <View style={styles.containerSearch}>
        <TextInput style={styles.searchInput} />
        <Image source={filterImage} />
      </View>
      <View style={styles.ourProducts}>
        <View>
          <Text style={styles.textOurProducts}>Nossos </Text>
          <Text style={styles.textHighlightOurProducts}>Produtos</Text>
        </View>
        <View style={styles.containerProducts}>
          <CardProduct
            onPress={() => navigation.navigate("details")}
            image={productImage}
            title="TNT Roxo"
            description="Nosso sabor conta como..."
          />
          <CardProduct
            image={productImage}
            title="TNT Roxo"
            description="Nosso sabor conta como..."
          />
          <CardProduct
            image={productImage}
            title="TNT Roxo"
            description="Nosso sabor conta como..."
          />
          <CardProduct
            image={productImage}
            title="TNT Roxo"
            description="Nosso sabor conta como..."
          />
          <CardProduct
            image={productImage}
            title="TNT Roxo"
            description="Nosso sabor conta como..."
          />
          <CardProduct
            image={productImage}
            title="TNT Roxo"
            description="Nosso sabor conta como..."
          />
          <CardProduct
            image={productImage}
            title="TNT Roxo"
            description="Nosso sabor conta como..."
          />
          <CardProduct
            image={productImage}
            title="TNT Roxo"
            description="Nosso sabor conta como..."
          />
        </View>
      </View>
    </ScrollView>
  );
};
