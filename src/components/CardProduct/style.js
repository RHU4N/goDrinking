import { StyleSheet } from 'react-native';
import { colors } from '../../themes/colors';
import { fonts } from '../../themes/fonts';

export const styles = StyleSheet.create({
    cardContainer: {
        paddingVertical: 20,
        paddingHorizontal: 15,
        borderWidth: 2,
        borderColor: colors.colorDeepMagenta,
        borderRadius: 13,
        backgroundColor: "#270053",
        gap:10,
        alignItems: "center",
        width: 180
    },
    imgProduct: {
        width: 50,
        height: 110,
    },
    titleProduct:{
        fontSize:24,
        fontweight: "400",
        fontFamily: fonts.fontTitle,
        color: colors.colorWhite,
        alignSelf: "flex-start",
    },
    descriptionProduct:{
        fontSize: 15,
        fontweight: "400",
        fontFamily: fonts.fontBody,
        color: colors.colorGray,
    },

    btnLearnMore:{
        backgroundColor: colors.colorHotDrink,
        paddingVertical: 5,
        width: 155,
        borderRadius: 5,
    },
    btnText:{
        fontSize: 15,
        fontweight: "400",
        fontFamily: fonts.fontBody,
        color: colors.colorWhite,
        textAlign: "center",
    }
})