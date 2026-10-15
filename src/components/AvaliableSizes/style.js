import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
  containerAvailableSizes: {
    gap: 10,
  },
  textTitle: {
    fontSize: 25,
    fontWeight: 700,
    color: colors.colorWhite,
    fontFamily: fonts.fontTitle,
  },
  textHighlight: {
    color: colors.colorHotDrink,
  },
  ScrollView: {
    gap: 20,
  },
});
