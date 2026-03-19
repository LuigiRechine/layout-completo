import { View, Text } from "react-native";
import styles from "../css/homeStyle";

export default function Cafe() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Tela do café</Text>
      <Text style={styles.texto}>Essa é a terceira aba.</Text>
    </View>
  );
}