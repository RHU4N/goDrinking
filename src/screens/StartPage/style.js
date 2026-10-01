import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import {fonts} from "../../themes/fonts"


export const styles = StyleSheet.create({
    containerStartScreen:{
        backgroundColor: colors.colorDarkPurple,
        height:"100vh"

               
    }, 
    textWelcome:{
        color: colors.colorGray,
        fontFamily: fonts.fontBody,
        fontSize: 20,

    }
})