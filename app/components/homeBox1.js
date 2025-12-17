import { ScrollView, Text, View } from "react-native";
import colors from "../styles/appColors";

export default function HomeBox({ children, title }) {
  return (
    <ScrollView style={[{ boxSizing: "border-box", padding: 20, borderRadius: 12, zIndex: 1 },{ backgroundColor: colors.primaryLight }]}>
      <Text style={{ fontSize: 16,color: colors.secondary, fontFamily: "Prime" }}>{title}</Text>
      <View style={{ marginTop: 10, marginBottom: 40, zIndex: 2}}>
        {children}
      </View>
    </ScrollView>
  );
}