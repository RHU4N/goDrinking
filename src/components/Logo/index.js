import { Image, Pressable } from "react-native";
import logoImage from "../../assets/images/logo.png";
import { styles } from "./style";
import { useNavigation } from "@react-navigation/native";

export const Logo = ({ style }) => {
  const navigation = useNavigation();

  return (
    <Pressable onPress={() => navigation.navigate("home")}>
      <Image source={logoImage} style={[styles.logo, style]} />
    </Pressable>
  );
};
