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
  searchInput: {
    width: 310,
    height: 40,
    backgroundColor: "rgba(222, 30, 236, 0.21)",
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "#DE1EEC",
    color: colors.colorWhite,
  },
  containerSearch: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    gap: 10,
  },
  ourProducts: {
    gap: 20,
  },
  textOurProducts: {
    color: colors.colorWhite,
    fontSize: 40,
    fontWeight: "700",
    fontFamily: fonts.fontTitle,
  },
  textHighlightOurProducts: {
    color: colors.colorHotDrink,
    fontFamily: fonts.fontTitle,
    fontWeight: "700",
    fontSize: 40,
  },
  containerProducts: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap:10,
  },
});
