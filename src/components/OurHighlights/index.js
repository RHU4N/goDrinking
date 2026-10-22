import { ScrollView, Text, View } from "react-native"
import { CardProduct } from "../CardProduct"
import productImage from "../../assets/images/product1.png"
import { styles } from "./style"


export const OurHighlights = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.textOurHighlights}>Nossos <Text style={styles.textHighlights}>Destaques</Text></Text>
            <View style={styles.containerProducts}>
            <CardProduct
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