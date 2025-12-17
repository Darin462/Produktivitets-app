import { Pressable, Text, View } from "react-native";
import { Ionicons } from '@expo/vector-icons';
import colors from "../styles/appColors";

export default function LeaderBox({ title, score, index }) {
  return (
    <View style={{paddingTop:7}}>
      <View style={[{ padding: 7, paddingRight:10,paddingLeft:10, borderRadius: 12, zIndex: 1, display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-between", borderColor:colors.colorDark1, borderWidth:3 },{ backgroundColor: colors.primary }]}>
        <View style={{display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-between",minWidth:105}}>
          <Text style={{ fontSize: 16,color: colors.secondary, fontFamily: "Prime" }}>{index} {title}</Text>
          <View style={{backgroundColor:colors.primaryLight, height:30,width:30,borderRadius:"50%",overflow:"hidden",borderWidth:2,borderColor:colors.primaryLighter}}>
            <Ionicons name="person" size={27} color={colors.secondary}/>
          </View>
        </View>
        <Text style={{ fontSize: 16,color: colors.secondary, fontFamily: "Prime" }}>Score: {score}</Text>
      </View>
    </View>
  );
}