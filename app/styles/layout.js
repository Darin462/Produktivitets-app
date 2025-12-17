import { StyleSheet } from "react-native";
import colors from "./appColors";

export default StyleSheet.create({
  page: {
    flex: 1,
    padding: 20,
  },
  pagealt: {
    flex: 1,
    justifyContent: "flex-start",
    scrollEnabled: true,
    alignItems: "center",
    top: 0,
    backgroundColor: colors.primary,
    padding: 20,
    boxSizing: "border-box",
  },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  leaderboardPallBox: {
    backgroundColor: colors.primaryLighter, 
    width:"100%", 
    alignItems:"center", 
    borderTopRightRadius:15,
    borderTopLeftRadius:15
  }
});
