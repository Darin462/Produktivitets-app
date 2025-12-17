import { Pressable, Text, View } from "react-native";
import colors from "../styles/appColors";

export default function ListBox({ title, goToPage }) {
  return (
    <Pressable onPress={() => goToPage(3)} style={[{ padding: 16, borderRadius: 12, zIndex: 1, display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-between" },{ backgroundColor: colors.primaryLighter }]}>
      <Text style={{ fontSize: 16,color: colors.secondary, fontFamily: "Prime" }}>{title}</Text>
      <View style={{ marginTop: 0, zIndex: 2, backgroundColor: colors.secondary, height: 24, width: 24, borderRadius: 6}}></View>
    </Pressable>
  );
}