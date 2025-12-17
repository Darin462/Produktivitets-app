import { useFonts } from 'expo-font';
import { Animated, Image, Text, View } from "react-native";
import HomeBox from "../components/homeBox1";
import Line from "../components/line";
import ListBox from "../components/listBox";
import Stopwatch from "../components/stopWatch";
import colors from "../styles/appColors";
import layout from "../styles/layout";
type PageProps = {
  goToPage: (pageNumber: number) => void;
};

export default function HomePage({ goToPage }: PageProps ) {
  const [fontsLoaded] = useFonts({
    'Milk': require('../assets/fonts/LEMONMILK-Regular.otf'),
    'Prime': require('../assets/fonts/CourierPrime-Regular.ttf'),
  });

  if (!fontsLoaded) {
    return null;
  }
  return (
    <View style={ layout.pagealt }>
      <View style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "center", marginBottom: 16, marginTop: 0 }}>
        <Image style={{ width: 32, height: 32, position: "relative"}} source={require("../assets/images/ZLogo.png")} /> 
        <Text style={{ color: colors.secondary, fontSize: 18, fontWeight: "regular", fontFamily: "Milk", marginTop: 16, marginBottom: 16 }}>
          Zero
        </Text>
      </View>
      
        <HomeBox title="Start being productive!">
          <Stopwatch />
          <Animated.View style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%" }}>
            <Line length={"80%"} color={colors.primaryLighter} style={{ marginTop: 16 }} />
          </Animated.View>
          <Animated.View style={{ display: "flex", alignItems: "center", justifyContent: "center", marginTop: 16 }}>
            <Text style={{ color: colors.secondary, fontSize: 16, textAlign: "center", fontFamily: "Milk" }}>
              Goals:
            </Text>
            <View style={{width: "100%", marginTop: 12, gap: 12 }}>
              <ListBox title="Focus" goToPage={goToPage} />
              <ListBox title="Productivity" goToPage={goToPage} />
              <ListBox title="Time Management" goToPage={goToPage} />
            </View>
          </Animated.View>
        </HomeBox>
    </View>
  );
}
