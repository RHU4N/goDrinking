import {View, Text, Image, Pressable} from 'react-native'
import { ButtonPrimary } from '../../components/ButtonPrimary'
import { ButtonOutline } from '../../components/ButtonOutline'
import logo from "../../assets/images/logo.png"
import { styles } from './style'
import { useFonts } from 'expo-font'
import { fonts } from '../../themes/fonts'

export const StartScreen = () => {

    useFonts({
        Oswald: require('../../assets/fonts/Oswald-VariableFont_wght.ttf'),
    })

    return(
        <View style={styles.containerStartScreen}>
            <Image source={logo}/>
            <Text style={styles.textWelcome}>Seu app para comprar energéticos de forma rápida,prática e segura. Encontre suas marcas favoritas e receba onde estiver.</Text>
            <Pressable>
                
            </Pressable>
            <ButtonPrimary title="Entrar"/>
            <ButtonOutline title="Cadastrar"/>
        </View>
    )
}