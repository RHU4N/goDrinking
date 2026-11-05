import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
  containerProductsScreen: {
    backgroundColor: colors.colorDarkPurple,
    gap: 40,
    paddingLeft: 20,
  },
  logoProduct: {
    width: 140,
    height: 55,
  },
    containerProducts: {
    flexDirection: "row",
    flexWrap:"wrap",
    gap: 10,
  },
  searchInput: {
    backgroundColor: "rgba(222, 30, 236, 0.21)",
    width: 338,
    height: 40,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: "#DE1EEC",
    color: colors.colorWhite,
  },
  containerSearch: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    gap: 10,
  },
  textProducts: {
    color: colors.colorWhite,
    fontSize: 24,
    fontweight: "700",
    fontFamily: fonts.fontTitle,
  },
    textProductsBold: {
    color: colors.colorHotDrink,
  },

});
