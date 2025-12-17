import { Ionicons } from '@expo/vector-icons';
import { useFonts } from 'expo-font';
import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";
import Line from '../components/line';
import MapComponent from '../components/mapComponent';
import RadioButton from '../components/radioButton';
import SwitchWithLable from '../components/switchWithLable';

import colors from "../styles/appColors";

type PageProps = {
  goToPage: (pageNumber: number) => void;
};

export default function MapPage({ goToPage }: PageProps ) {
  const [overlayOn, setOverlayOn] = useState(true);
  const [timearea, setTimearea] = useState('day');

  const [fontsLoaded] = useFonts({
        'Milk': require('../assets/fonts/LEMONMILK-Regular.otf'),
        'Prime': require('../assets/fonts/CourierPrime-Regular.ttf'),
      });
    
      if (!fontsLoaded) {
        return null;
      }

  return (
    <View style={{ flex: 1 }}>
      <View style={{ flex: 1}}>
        <MapComponent overlay={overlayOn} time={timearea}/>
      </View>
      <Pressable onPress={() => goToPage(4)} style={{width:"50%", height:30, backgroundColor: colors.primary, paddingBottom:3 ,position:"absolute", bottom:"15%", right:0, alignItems: "flex-end", flexDirection:"row", justifyContent:"space-evenly", borderTopLeftRadius: 18}}>
        <View style={{width:20, height:20, backgroundColor: colors.secondary, borderRadius:"50%"}}>
            <Ionicons name="information-outline" size={20} color={colors.primary} />
          </View>
          <Text style={{fontSize: 14, color:colors.secondary, fontFamily: "Prime"}}>About your data</Text>
        </Pressable>
      <View
        style={[{
          height:"15%",
          justifyContent: "center",
          alignItems: "center",
          
        },{ backgroundColor: colors.primary }]}
        >
        <View style={{display:"flex", flexDirection:"row", justifyContent:"space-between", padding: 10, boxSizing: "border-box", alignItems: "center"}}>

          <Line vertical length={55} thickness={5} color="#00000000" style={{}}/>
          <RadioButton
            label="Day"
            value="day"
            selected={timearea === 'day'}
            onPress={setTimearea}
          />
          <RadioButton
            label="Week"
            value="week"
            selected={timearea === 'week'}
            onPress={setTimearea}
          />
          <RadioButton
            label="All"
            value="forever"
            selected={timearea === 'forever'}
            onPress={setTimearea}
          />
          <Line vertical length={55} thickness={2} color={colors.colorDark1} style={{marginLeft:4,marginRight:-2}}/>
          <SwitchWithLable label="Overlay" value={overlayOn} valueSet={setOverlayOn}/>
        </View>
      </View>
    </View>
  );
}

//        <MyBox title="Hello World" />
