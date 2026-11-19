import { ScrollView, Text, View } from "react-native"
import { CardProduct } from "../CardProduct"
import productImage from "../../assets/images/product1.png"
import { styles } from "./style"
import { useNavigation } from "@react-navigation/native"


export const OurHighlights = () => {
    const navigation = useNavigation()
    return (
        <View style={styles.container}>
            <Text style={styles.textOurHighlights}>Nossos <Text style={styles.textHighlights}>Destaques</Text></Text>
            <View style={styles.containerProducts}>
            <CardProduct onPress={() => navigation.navigate('details')}
                image={productImage} title="TNT Roxo" description="Nosso sabor conta como..."
            />
            <CardProduct
                image={productImage} title="TNT Roxo" description="Nosso sabor conta como..."/>
            <CardProduct
                image={productImage} title="TNT Roxo" description="Nosso sabor conta como..."/>
            <CardProduct
                image={productImage} title="TNT Roxo" description="Nosso sabor conta como..."/>
            <CardProduct
                image={productImage} title="TNT Roxo" description="Nosso sabor conta como..."/>
            <CardProduct
                image={productImage} title="TNT Roxo" description="Nosso sabor conta como..."/>
            <CardProduct
                image={productImage} title="TNT Roxo" description="Nosso sabor conta como..."/>
            <CardProduct
                image={productImage} title="TNT Roxo" description="Nosso sabor conta como..."/>
            </View>
        </View>
    )
}