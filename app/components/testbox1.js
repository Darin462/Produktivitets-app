import { View, Text } from "react-native";
import colors from "../styles/appColors";

export default function MyBox({ title }) {
  return (
    <View style={[{ padding: 20, borderRadius: 12 },{ backgroundColor: colors.primary }]}>
      <Text style={{ fontSize: 18,color: colors.secondary }}>{title}</Text>
    </View>
  );
}