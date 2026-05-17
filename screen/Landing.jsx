import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { BlurView } from "expo-blur";
import { auth } from "../firebase/config";

export default function Landing({ navigation }) {
  const user = auth.currentUser;

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#F5F1EA",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}
    >
      <View
        style={{
          position: "absolute",
          width: 240,
          height: 240,
          backgroundColor: "rgba(63,95,74,0.12)",
          borderRadius: 200,
          top: 100,
          left: -70,
        }}
      />

      <View
        style={{
          position: "absolute",
          width: 280,
          height: 280,
          backgroundColor: "rgba(63,95,74,0.08)",
          borderRadius: 200,
          bottom: 90,
          right: -90,
        }}
      />

      {/* TITLE */}
      <Text
        style={{
          fontSize: 40,
          fontWeight: "700",
          color: "#2C1A12",
          letterSpacing: 3,
          textAlign: "center",
          fontFamily: "CormorantGaramond_700Bold",
        }}
      >
        SIPCRAFT
      </Text>

      {/* SUBTITLE */}
      <Text
        style={{
          fontSize: 13,
          color: "#5F6F65",
          letterSpacing: 2,
          marginTop: 6,
          textAlign: "center",
        }}
      >
        Sip • Shake • Serve
      </Text>

      {/* GLASSMORPHISM CARD */}
      <BlurView
        intensity={35}
        tint="light"
        style={{
          width: "100%",
          marginTop: 40,
          borderRadius: 28,
          padding: 25,
          overflow: "hidden",

          backgroundColor: "rgba(255,255,255,0.25)",

          borderWidth: 1,
          borderColor: "rgba(63,95,74,0.25)",
        }}
      >
        {/* GREETING */}
        <Text
          style={{
            fontSize: 26,
            fontWeight: "700",
            color: "#2C1A12",
            textAlign: "center",
          }}
        >
          WELCOME
        </Text>

        {/* USER */}
        <Text
          style={{
            fontSize: 15,
            color: "#3F5F4A",
            marginTop: 8,
            textAlign: "center",
            fontWeight: "600",
          }}
        >
          {user?.email || "Coffee Lover"}
        </Text>

        {/* TAGLINE */}
        <Text
          style={{
            fontSize: 13,
            color: "#5F6F65",
            textAlign: "center",
            marginTop: 10,
            lineHeight: 18,
          }}
        >
          Brew coffee, mix mocktails, and craft cocktails — all in one place.
        </Text>

        {/* BUTTON */}
        <TouchableOpacity
          onPress={() => navigation.replace("Home")}
          style={{
            marginTop: 25,
            backgroundColor: "#3F5F4A",
            paddingVertical: 14,
            borderRadius: 25,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              color: "#F5F1EA",
              fontSize: 16,
              fontWeight: "700",
              letterSpacing: 1,
            }}
          >
            Pour & Discover
          </Text>
        </TouchableOpacity>
      </BlurView>
    </View>
  );
}