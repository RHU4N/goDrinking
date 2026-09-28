import { Pressable,Text } from "react-native"
import { styles } from "./style"

export const ButtonPrimary = ({title}) => {
    return (
        <Pressable style={styles.button}>
            <Text style={styles.text}>{title}</Text>
        </Pressable>
    )
}