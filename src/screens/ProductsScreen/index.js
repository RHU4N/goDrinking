import { ScrollView, Image, TextInput, View,Text } from "react-native";
import logoImage from "../../assets/images/logo.png";
import filterImage from "../../assets/images/filter.png";
import productImage from "../../assets/images/product1.png";
import { CardProduct } from "../../components/CardProduct";
import { styles } from "./style";

export const ProductsScreen = () => {
  return (
    <ScrollView contentContainerStyle={styles.containerProductsScreen}> 
      <Image source={logoImage} style={styles.logoProduct} />
      <View style={styles.containerSearch}>
        <TextInput style={styles.searchInput}  />
        <Image source={filterImage} />
      </View>
      <Text style={styles.textProducts}>Nossos <Text style={styles.textProductsBold}>Produtos</Text></Text>
      <View style={styles.containerProducts} >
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
        <CardProduct
          image={productImage}
          title="TNT Roxo"
          description="Nosso sabor conta como..."
        />
      </View>
    </ScrollView>
  );
};
