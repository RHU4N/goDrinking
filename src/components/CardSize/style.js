import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
  cardSize: {
    borderWidth: 2,
    borderColor: "#C531D0",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 15,
    minWidth: 75,
    minHeight: 80,
    gap:5,
    alignItems: "center",
    experimental_backgroundImage:
      "linear-gradient(135deg,#000, #050205, #210922, #481249)",
  },
  productImage: {
    width: 18,
    height: 40,
  },
  textAmount: {
    color: colors.colorWhite,
    fontSize: 15,
    fontWeight: 700,
    fontFamily: fonts.fontBody,
  },
  textMeasure: {
    color: colors.colorHotDrink,
  },
});
