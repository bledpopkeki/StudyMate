import { StyleSheet } from "react-native";

export const s = StyleSheet.create({

  safe: {
    flex: 1,
    backgroundColor: "#F5F6FA",
  },

  page: {
    padding: 20,
    gap: 16,
    maxWidth: 680,
    width: "100%",
    alignSelf: "center",
    paddingBottom: 60,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    flexWrap: "wrap",
  },

  between: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },

  title: {
    fontWeight: "800",
    fontSize: 32,
    color: "#172943",
    letterSpacing: -1,
  },

  label: {
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1.2,
    color: "#20665B",
  },

  sub: {
    color: "#5D6980",
    fontSize: 15,
    lineHeight: 21,
  },

  bold: {
    fontSize: 17,
    fontWeight: "700",
    color: "#172943",
  },

  hero: {
    borderRadius: 24,
    backgroundColor: "#152F40",
    padding: 22,
    gap: 10,
  },

  panel: {
    borderRadius: 19,
    backgroundColor: "white",
    padding: 17,
    gap: 10,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
  },

  icon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    textAlign: "center",
    lineHeight: 40,
    fontSize: 24,
    fontWeight: "700",
    overflow: "hidden",
  },

  button: {
    backgroundColor: "#166659",
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
  },

  white: {
    color: "white",
    fontWeight: "700",
    fontSize: 16,
  },

  link: {
    color: "#166659",
    fontWeight: "700",
    fontSize: 16,
    paddingVertical: 8,
  },

  input: {
    borderRadius: 12,
    padding: 13,
    borderWidth: 1,
    borderColor: "#CFD6E0",
    fontSize: 16,
    color: "#172943",
    backgroundColor: "#FBFCFF",
  },

  chip: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: "#EEF2F7",
    borderRadius: 12,
  },

  danger: {
    color: "#AB3434",
  },

});