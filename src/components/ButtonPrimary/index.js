import { Pressable,Text } from "react-native"
import { styles } from "./style"

export const ButtonPrimary = ({title, onPress}) => {
    return (
        <Pressable onPress={onPress} style={styles.btnPrimary}>
            <Text style={styles.txtBtnPrimary}>{title}</Text>
        </Pressable>
    )
}