import {Text, View } from "react-native";
import { Ionicons } from '@expo/vector-icons';
import colors from "../styles/appColors";

export default function UserBubble({ score, name }) {
  return (
    <View style={{width:"100%", alignItems:"center", height:"53%",flexDirection:"column",justifyContent:"space-evenly"}}>
      <Text style={{fontFamily: "Prime",color:colors.secondary}}>{name}</Text>
      <View style={{backgroundColor:colors.primaryLight,height:90,width:90,borderRadius:"50%",overflow:"hidden",borderWidth:5,borderColor:colors.primaryLighter,paddingTop:5}}>
        <Ionicons name="person" size={80} color={colors.secondary}/>
      </View>
      <Text style={{fontFamily: "Prime",color:colors.secondary}}>Score:{score}</Text>
    </View>
  );
}