import React from "react";

import { Stack } from "expo-router";

import { StudyProvider } from "../src/StudyContext";

export default function Layout() {
  return (
    <StudyProvider>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: "#F5F6FA",
          },
        }}
      />
    </StudyProvider>
  );
}