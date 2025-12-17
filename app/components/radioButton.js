import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import colors from "../styles/appColors";

export default function RadioButton({ label, value, selected, onPress }) {
  return (
    <Pressable style={styles.container} onPress={() => onPress(value)}>
      <View style={[styles.circle, selected && styles.checked]} />
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    alignItems: 'center',
    marginVertical: 0,
    width: 80,
    height: 80,
    paddingTop: '5%',
    paddingBottom: '5%',
    paddingLeft: "4%",
    paddingRight: "4%",
  },
  circle: {
    height: 30,
    width: 30,
    borderRadius: 15,
    borderWidth: 3,
    borderColor: '#333',
  },
  checked: {
    backgroundColor: colors.colorLight1,
  },
  label: {
    marginVertical:2,
    fontSize: 16,
    color:colors.secondary,
    fontFamily: "Prime"
  },
});
