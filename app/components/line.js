import {View} from 'react-native';

export default function Line({
  vertical = false,
  length,
  thickness = 2,
  color = "#999",
  style={},
}) {
  return (
    <View
      style={[
        vertical
          ? { width: thickness, height: length }
          : { height: thickness, width: length },
        { backgroundColor: color },
        style,
      ]}
    />
  );
}