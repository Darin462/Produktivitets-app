import React from 'react';
import { StyleSheet, Switch, Text, View } from "react-native";
import colors from "../styles/appColors";

export default function SwitchWithLable({ label, value, valueSet }) {
    return (
        <View style={styles.container}>
            <Switch
                value={value}
                onValueChange={valueSet}
                thumbColor={colors.secondary}
                trackColor={{ false: colors.primaryLight, true: colors.primaryLighter }}
                style={{ height: 24, marginTop: 16 }}
            />
            <Text style={styles.label}> {label}{/*  {value ? "on" : "off"} */}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 100,
    height: 80,
    marginVertical: 0,
    marginLeft: 0,
    marginRight: 0,
    padding: '5%',
    boxSizing: 'border-box',
  },
  label: {
    height: 24,
    minWidth: 78,
    fontSize: 16,
    color:colors.secondary,
    fontFamily: "Prime"
  },
});
