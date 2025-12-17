// Stopwatch.js
import { useEffect, useRef, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import colors from "../styles/appColors";

const Stopwatch = () => {
  const [time, setTime] = useState(0); // in ms
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      const startTime = Date.now() - time; // continue from current time

      intervalRef.current = setInterval(() => {
        setTime(Date.now() - startTime);
      }, 10); // update every 10ms

    } else if (!isRunning && intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    // cleanup on unmount
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  const handleStartStop = () => {
    setIsRunning(prev => !prev);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
  };

  const formatTime = ms => {
    const totalCentiseconds = Math.floor(ms / 10);
    const centiseconds = totalCentiseconds % 100;
    const totalSeconds = Math.floor(totalCentiseconds / 100);
    const seconds = totalSeconds % 60;
    const minutes = Math.floor(totalSeconds / 60);

    const pad = n => n.toString().padStart(2, "0");

    return `${pad(minutes)}:${pad(seconds)}.${pad(centiseconds)}`;
  };

  return (
    <View style={styles.container}>
      {/* <Text style={styles.label}>Stopwatch</Text> */}
      <Text style={styles.time}>{formatTime(time)}</Text>

      <View style={styles.buttonsRow}>
        <TouchableOpacity
          style={[styles.button, isRunning ? styles.stopButton : styles.startButton]}
          onPress={handleStartStop}
        >
          <Text style={styles.buttonText}>
            {isRunning ? "Stop" : "Start"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.resetButton]}
          onPress={handleReset}
          disabled={time === 0 && !isRunning}
        >
          <Text
            style={[
              styles.buttonText,
              time === 0 && !isRunning && { opacity: 0.5 },
            ]}
          >
            Reset
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Stopwatch;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    borderRadius: 16,
    backgroundColor: colors.primaryLighter,
    gap: 16,
  },
  label: {
    fontSize: 18,
    color: "#9CA3AF",
    fontFamily: "Prime",
  },
  time: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#F9FAFB",
    fontVariant: ["tabular-nums"],
  },
  buttonsRow: {
    flexDirection: "row",
    gap: 12,
  },
  button: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 999,
    minWidth: 100,
    alignItems: "center",
  },
  startButton: {
    backgroundColor: colors.secondary,
    color: colors.primary,
  },
  stopButton: {
    backgroundColor: colors.secondary,

    color: colors.secondary,
  },
  resetButton: {
    backgroundColor: colors.secondary,
    color: colors.primary,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
    fontFamily: "Prime",
    color: colors.primary,
  },
});
