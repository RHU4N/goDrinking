import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
  containerOurOffers: {
    gap: 10,
  },
  textOffers: {
    color: colors.colorWhite,
    fontFamily: fonts.fontTitle,
    fontSize: 25,
    fontWeight: 700,
  },
  textHightlight: {
    color: colors.colorHotDrink,
  },
  scrollContent: {
    gap: 15,
  },
});
