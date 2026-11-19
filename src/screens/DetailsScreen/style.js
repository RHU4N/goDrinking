import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    containerDetails: {
        backgroundColor: '#000',
        flex: 1,
    },
  featuredProducts: {
    flexDirection: "row",
    gap: 45,
    justifyContent: "flex-end",
    alignItems: "center",
    paddingRight: 25,
    paddingVertical: 25,
    backgroundColor: colors.colorDarkPurple,
  },
  imagesProducts: {
    gap: 20,
  },
  detailsProducts: {
    backgroundColor: "#000",
    paddingTop: 25,
    paddingLeft: 25,
    borderTopColor: colors.colorHotDrink,
    borderTopWidth: 2,
    gap: 20,
  },
  volumeProduct: {
    backgroundColor: colors.colorHotDrink,
    color: colors.colorWhite,
    paddingHorizontal: 25,
    paddingVertical: 5,
    fontWeight: "600",
    position: "absolute",
    fontSize: 20,
    fontFamily: fonts.fontTitle,
    top: -15,
    left: 25,
  },
  TextTitle: {
    fontSize: 40,
    fontWeight: "700",
    color: colors.colorWhite,
    fontFamily: fonts.fontTitle,
    paddingTop: 10,
    lineHeight: 45,
  },
  textHighlight: {
    fontSize: 40,
    fontWeight: "700",
    color: colors.colorHotDrink,
    lineHeight: 45,
    fontFamily: fonts.fontTitle,
  },
  textDescription: {
    color: colors.colorGray,
    width: 380,
    fontSize: 18,
  },
  returnImage: {
    width: 30,
    height: 30,
    selfAlign: "flex-start",
    marginTop: 20,
    marginLeft: 20,
  },
});
