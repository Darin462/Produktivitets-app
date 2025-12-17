import * as NavigationBar from "expo-navigation-bar";
import React, { useEffect, useRef, useState } from "react";
import { StyleSheet, useWindowDimensions, View, } from "react-native";
import PagerView from "react-native-pager-view";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import HomePage from "./pages/HomePage";
import MapPage from "./pages/map";

import Goals from "./pages/Goals";
import Leaderboard from "./pages/Leaderboard";
import SettingsAndPrivacy from "./pages/settingsAndPrivacy";

import colors from "./styles/appColors";

const DOT_SIZE = 8;

async function hideNavBar() {
  try {
    await NavigationBar.setVisibilityAsync("hidden");
    await NavigationBar.setBehaviorAsync("overlay-swipe");
    console.log("Navigation bar is now hidden and swipeable!");
  } catch (e) {
    console.log("Failed to hide nav bar:", e);
  }
}

export default function SwipePages() {
  const pagerRef = useRef<PagerView>(null);   // ← IMPORTANT
  const [activeIndex, setActiveIndex] = useState(0);
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  useEffect(() => {
    hideNavBar();
  }, []);

  const goToPage = (pageNumber: number) => {
    pagerRef.current?.setPage(pageNumber);
  };

  return (
    <View style={{ flex: 1, paddingTop: insets.top, paddingBottom: insets.bottom, boxSizing: "border-box", backgroundColor: "black" }}>
      <PagerView
        ref={pagerRef}   
        style={{ flex: 1 }}
        initialPage={2}
        onPageSelected={(e) => {
          const index = e.nativeEvent.position;
          setActiveIndex(index);
        }}
      >

        <View key="0" style={{ width, flex: 1 }}>
          <MapPage goToPage={goToPage}/>
        </View>

        <View key="1" style={{ width, flex: 1 }}>
          <Leaderboard />
        </View>

        <View key="2" style={{ width, flex: 1 }}>
          <HomePage goToPage={goToPage}/>
        </View>

        <View key="3" style={{ width, flex: 1 }}>
          <Goals />
        </View>

        <View key="4" style={{ width, flex: 1 }}>
          <SettingsAndPrivacy />
        </View>

      </PagerView>

      {/* Pagination dots */}
      <View style={[styles.dotsContainer, { backgroundColor: colors.primary }]}>
        {[0, 1, 2, 3, 4].map((index) => {
          const isActive = activeIndex === index;
          return (
            <View
              key={index}
              style={[
                styles.dot,
                isActive && styles.dotActive,
              ]}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    padding: 20,
  },
  dot: {
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: DOT_SIZE / 2,
    marginHorizontal: 4,
    backgroundColor: "#bababaff",
  },
  dotActive: {
    width: DOT_SIZE * 2,
    backgroundColor: "#ffffffff",
  },
});
