import { useFonts } from 'expo-font';
import { Text, View } from "react-native";
import HomeBox from "../components/homeBox1";
import colors from "../styles/appColors";
import layout from "../styles/layout";

export default function Goals() {
  const [fontsLoaded] = useFonts({
      'Milk': require('../assets/fonts/LEMONMILK-Regular.otf'),
      'Prime': require('../assets/fonts/CourierPrime-Regular.ttf'),
    });
  
    if (!fontsLoaded) {
      return null;
    }
  return (
    <View style={{ flex: 1, backgroundColor: colors.primary}}>
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
        >
          <Text style={{ fontSize: 24, color: colors.secondary, fontFamily: "Prime" }}>Welcome Back, User!</Text>
        <HomeBox title="GOALS, User!">
          <Text style={{ fontFamily: "Milk" }}>Here is the page:</Text>
        </HomeBox>
      </View>
      
      <View style={[layout.page, { backgroundColor: colors.primary }]}>

      </View>
    </View>
  );
}
