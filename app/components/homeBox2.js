import { ScrollView, View } from "react-native";
import colors from "../styles/appColors";

export default function ScrollBox({ children, color }) {
  return (
    <ScrollView style={[{ boxSizing: "border-box", padding: 20, borderRadius: 12, zIndex: 1 },{ backgroundColor: color || colors.primaryLight }]}>
      <View style={{ marginTop: 10, marginBottom: 40, zIndex: 2}}>
        {children}
      </View>
    </ScrollView>
  );
}