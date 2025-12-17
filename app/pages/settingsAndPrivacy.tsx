import React, { useState } from "react";
import { Text, View } from "react-native";

import Line from '../components/line';
import SwitchWithLable from '../components/switchWithLable';

import ScrollBox from '../components/homeBox2';
import { useFonts } from 'expo-font';
import colors from "../styles/appColors";
import layout from "../styles/layout";

export default function SettingsAndPrivacy() {
  const [darkMode, setDarkMode] = useState(true);

  const [fontsLoaded] = useFonts({
        'Milk': require('../assets/fonts/LEMONMILK-Regular.otf'),
        'Prime': require('../assets/fonts/CourierPrime-Regular.ttf'),
      });
    
      if (!fontsLoaded) {
        return null;
      }

  return (
    
    <View style={{ flex: 1}}>
      <View
        style={{
          height:"8%",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: colors.primaryLight
        }}
        >
          <Text style={{ fontSize: 20, color: colors.secondary, fontFamily: "Milk" }}>Settings And Privacy</Text>
      </View>

      <ScrollBox color={"#00000000"}>
        <Text style={{ fontSize: 18, color: colors.secondary, fontFamily: "Milk" }}>Settings</Text>
        <Line length="100%" thickness={3} color={colors.primaryLight} style={{marginVertical: 5}}/>
          <View style={{justifyContent: "space-evenly", alignItems: "flex-start", flexDirection: "column"}}>
            <SwitchWithLable label="Light Mode" value={darkMode} valueSet={setDarkMode}/>  
          </View>

        <Line length="100%" thickness={3} color={colors.primaryLight} style={{marginVertical: 10, marginBottom: 15}}/>
        <Text style={{ fontSize: 18, color: colors.secondary, fontFamily: "Milk" }}>Privacy</Text>
        <Line length="100%" thickness={3} color={colors.primaryLight} style={{marginVertical: 5}}/>

        <Line length="100%" thickness={0} color={"#00000000"} style={{marginVertical: 10}}/>
        <Text style={{ fontSize: 16, color: colors.secondary, fontFamily: "Milk" }}>GPS-data</Text>
        <Line length="80%" thickness={2} color={colors.primaryLight} style={{marginVertical: 5}}/>

        <Text style={{ fontSize: 14, color: colors.secondary, fontFamily: "Prime" }}>GPS kart dataen din, blir bare lagert lokalt på din enhet, og aldri lagret av oss i skyen.</Text>
        <Text style={{ fontSize: 14, color: colors.secondary, fontFamily: "Prime" }}>Den eneste GPS-relevante dataen som blir lastet opp, er informasjon om hvor mye du har beveget deg og/eller om du har nådd gang-målene dine.</Text>
        <Text style={{ fontSize: 14, color: colors.secondary, fontFamily: "Prime" }}>Om du ikke ønsker att appen skal bruke GPS-lokasjonen til telefonen din, kan du skru det av i settings appen - under "Zero" - og skru av tilatelse til å bruke GPS.</Text>

        <Line length="100%" thickness={0} color={"#00000000"} style={{marginVertical: 10}}/>
        <Text style={{ fontSize: 16, color: colors.secondary, fontFamily: "Milk" }}>Bilder</Text>
        <Line length="80%" thickness={2} color={colors.primaryLight} style={{marginVertical: 5}}/>

        <Text style={{ fontSize: 14, color: colors.secondary, fontFamily: "Prime" }}>Å laste opp bilder i appen er helt frivillig, men nøvendig for å ta bruk av lekse-verifikasjons-målet.</Text>
        <Text style={{ fontSize: 14, color: colors.secondary, fontFamily: "Prime" }}>Når du laster opp et bilde i appen og tillater oss å analysere det, blir det sent til vår database for å verifiseres som lekser eller annet arbeid, via vår KI-model. Bildene dine blir ikke tatt vare på av oss, men bilder kan eksistere på serveren opp til 30 dager.</Text>
        <Text style={{ fontSize: 14, color: colors.secondary, fontFamily: "Prime" }}>Vi har bare tilgang til bildene du selv velger.</Text>
        <Text style={{ fontSize: 14, color: colors.secondary, fontFamily: "Prime" }}>OBS: venligst ikke del noen bilder med personinformasjon eller bilder av verdken deg eller andre.</Text>

        <Line length="100%" thickness={0} color={"#00000000"} style={{marginVertical: 10}}/>
        <Text style={{ fontSize: 16, color: colors.secondary, fontFamily: "Milk" }}>App-data</Text>
        <Line length="80%" thickness={2} color={colors.primaryLight} style={{marginVertical: 5}}/>

        <Text style={{ fontSize: 14, color: colors.secondary, fontFamily: "Prime" }}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis, laudantium! In a mollitia sapiente iure sint fugit ipsam, ab nihil vel, cum dolorem tenetur corrupti sit, excepturi praesentium eaque corporis.</Text>

        <Line length="100%" thickness={0} color={"#00000000"} style={{marginVertical: 10}}/>
        <Line length="100%" thickness={3} color={colors.primaryLight} style={{marginVertical: 5}}/>

      </ScrollBox>
    </View>
  );
}
