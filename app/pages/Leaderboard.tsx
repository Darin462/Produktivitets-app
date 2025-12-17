import { useFonts } from 'expo-font';
import { LinearGradient } from 'expo-linear-gradient';
import { Text, View } from "react-native";
import colors from "../styles/appColors";
import layout from "../styles/layout";
import ScrollBox from '../components/homeBox2';
import LeaderBox from '../components/leaderBox';
import UserBubble from '../components/leaderboardTopThreeBubble';
import { Background } from '@react-navigation/elements';

export default function Leaderboard() {
  const [fontsLoaded] = useFonts({
        'Milk': require('../assets/fonts/LEMONMILK-Regular.otf'),
        'Prime': require('../assets/fonts/CourierPrime-Regular.ttf'),
      });
    
      if (!fontsLoaded) {
        return null;
      }
  return (
    <View style={{ flex: 1, backgroundColor: colors.primary }}>
      <View style={{ backgroundColor: colors.primary, flex:1, padding:10}}>
        <View style={{ backgroundColor: colors.primaryLight, height:"35%", padding:15, paddingTop:25, paddingBottom:0, borderRadius:0, borderTopLeftRadius:30, borderTopRightRadius:30}}>

          <View style={{ backgroundColor: "#00000000",  flex:1, flexDirection:"row",alignItems:"flex-end",justifyContent:"space-between", gap:8}}>

            <View style={{backgroundColor: "#00000000", width:"32%", flexDirection:"column-reverse", alignItems:"center", height:"100%",justifyContent:"flex-start"}}>
              <View style={[{height:"30%"},layout.leaderboardPallBox]}>
                <Text style={{fontFamily: "Milk", marginTop:8, color:colors.secondary ,fontSize:30}}>2</Text>
              </View>
              <UserBubble name={"Navn"} score={950}/>
            </View>

            <View style={{backgroundColor: "#00000000", width:"32%", flexDirection:"column-reverse", alignItems:"center", height:"100%",justifyContent:"flex-start"}}>
              <View style={[{height:"50%"},layout.leaderboardPallBox]}>
                <Text style={{fontFamily: "Milk", marginTop:8, color:colors.secondary ,fontSize:30}}>1</Text>
              </View>
              <UserBubble name={"Navn"} score={1000}/>
            </View>

            <View style={{backgroundColor: "#00000000", width:"32%", flexDirection:"column-reverse", alignItems:"center", height:"100%",justifyContent:"flex-start"}}>
              <View style={[{height:"20%"},layout.leaderboardPallBox]}>
                <Text style={{fontFamily: "Milk", marginTop:8, color:colors.secondary ,fontSize:30}}>3</Text>
              </View>
              <UserBubble name={"Navn"} score={900}/>
            </View>

          </View>
        </View>
        <LinearGradient
          colors={[colors.primaryLight, '#00000000']}   // start → end
          style={{height:"5%",zIndex: 998}} 
        >
          <View style={{ backgroundColor: "#00000000",  flex:1, flexDirection:"row",alignItems:"flex-start",justifyContent:"space-between", gap:8, paddingRight:15, paddingLeft:15,marginTop:-0.2}}>
            <LinearGradient
              colors={[colors.primaryLighter, '#00000000']}   // start → end
              style={{height:"80%", width:"32%",zIndex: 999}}
            ></LinearGradient>
            <LinearGradient
              colors={[colors.primaryLighter, '#00000000']}   // start → end
              style={{height:"80%", width:"32%",zIndex: 999}}
            ></LinearGradient>
            <LinearGradient
              colors={[colors.primaryLighter, '#00000000']}   // start → end
              style={{height:"80%", width:"32%",zIndex: 999}}
            ></LinearGradient>
          </View>

        </LinearGradient>
        <View style={{flex:1, marginBottom:40, marginTop:-30, backgroundColor:"#00000000", zIndex: 1,}}>
          <ScrollBox color={"#00000000"}>
            <LeaderBox title={"Navn"} score={850} index={4}/>
            <LeaderBox title={"Navn"} score={800} index={5}/>
            <LeaderBox title={"Navn"} score={750} index={6}/>
            <LeaderBox title={"Navn"} score={700} index={7}/>
            <LeaderBox title={"Navn"} score={650} index={8}/>
            <LeaderBox title={"Navn"} score={600} index={9}/>
            <LeaderBox title={"Navn"} score={550} index={10}/>
            <LeaderBox title={"Navn"} score={500} index={11}/>
            <LeaderBox title={"Navn"} score={450} index={12}/>
            <LeaderBox title={"Navn"} score={400} index={13}/>
            <LeaderBox title={"Navn"} score={350} index={14}/>
            <LeaderBox title={"Navn"} score={300} index={15}/>
            <LeaderBox title={"Navn"} score={250} index={16}/>
            <LeaderBox title={"Navn"} score={200} index={17}/>
            <LeaderBox title={"Navn"} score={150} index={18}/>
            <LeaderBox title={"Navn"} score={100} index={19}/>
            <LeaderBox title={"Navn"} score={50} index={20}/>


          </ScrollBox>
        </View>



      </View>
    </View>
  );
}
/*
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
        >
          <Text style={{ fontSize: 24, fontWeight: "bold", color: colors.secondary }}>Welcome Back, User!</Text>
        <HomeBox title="Leaderboard, User!">
          <Text>Here is the page:</Text>
        </HomeBox>
      </View>
*/
