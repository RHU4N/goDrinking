import { View, Text, Image } from "react-native";
import { styles } from "./style";

export const CardSize = ({ image, amount, measure }) => {
  return (
    <View style={styles.cardSize}>
      <Image style={styles.productImage} resizeMode="contain" source={image} />
      <Text style={styles.textAmount}>
        {amount}
        <Text style={styles.textMeasure}>{measure}</Text>
      </Text>
    </View>
  );
};
