import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
} from "react-native";

import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

import {
  useFonts,
  CormorantGaramond_700Bold,
} from "@expo-google-fonts/cormorant-garamond";

import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/config";

export default function Register({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [fontsLoaded] = useFonts({
    CormorantGaramond_700Bold,
  });

  const handleRegister = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      navigation.replace("Home");
    } catch (error) {
      Alert.alert("Register Error", error.message);
    }
  };

  if (!fontsLoaded) return null;

  return (
    <LinearGradient
      colors={["#1E3A34", "#29443D", "#142320"]}
      style={{ flex: 1 }}
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: "center",
            alignItems: "center",
            paddingHorizontal: 25,
          }}
          keyboardShouldPersistTaps="handled"
        >
          {/* Marble Lines */}
          <View style={styles.marble1} />
          <View style={styles.marble2} />
          <View style={styles.marble3} />

          {/* Logo */}
          <View style={styles.logoContainer}>
            <Text style={styles.logo}>SIPCRAFT</Text>
            <Text style={styles.subtitle}>
              Crafted Drinks & Favorites
            </Text>
          </View>
              
          {/* Glass Card */}
          <BlurView intensity={30} tint="light" style={styles.card} >
            <Text style={styles.welcome}>Create Account</Text> 

            {/* Email */}
            <View style={styles.inputContainer}>
              <Ionicons
                name="mail-outline"
                size={20}
                color="#D6D6D6"
                style={styles.icon}
              />
              <TextInput
                placeholder="Email"
                placeholderTextColor="#D6D6D6"
                value={email}
                onChangeText={setEmail}
                style={styles.input}
              />
            </View>

            {/* Password */}
            <View style={styles.inputContainer}>
              <Ionicons
                name="lock-closed-outline"
                size={20}
                color="#D6D6D6"
                style={styles.icon}
              />
              <TextInput
                placeholder="Password"
                placeholderTextColor="#D6D6D6"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                style={styles.input}
              />
            </View>

            {/* Register Button */}
            <TouchableOpacity
              style={styles.registerButton}
              onPress={handleRegister}
            >
              <Text style={styles.registerButtonText}>
                Register
              </Text>
            </TouchableOpacity>

            {/* Back to Login */}
            <TouchableOpacity
              style={styles.loginButton}
              onPress={() => navigation.navigate("Login")}
           >
                <Text style={styles.loginText}>
                Already have an account?
              </Text>
            </TouchableOpacity>
          </BlurView>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  /* Marble Lines */
  marble1: {
    position: "absolute",
    width: 300,
    height: 2,
    backgroundColor: "rgba(255,255,255,0.15)",
    top: 120,
    left: -40,
    transform: [{ rotate: "25deg" }],
  },

  marble2: {
    position: "absolute",
    width: 250,
    height: 2,
    backgroundColor: "rgba(255,255,255,0.1)",
    bottom: 180,
    right: -30,
    transform: [{ rotate: "-30deg" }],
  },

  marble3: {
    position: "absolute",
    width: 220,
    height: 2,
    backgroundColor: "rgba(255,255,255,0.08)",
    top: 350,
    right: 20,
    transform: [{ rotate: "40deg" }],
  },

  /* Logo */
  logoContainer: {
    position: "absolute",
    top: 110,
    alignItems: "center",
  },

  logo: {
    fontSize: 52,
    color: "#F5EEE6",
    letterSpacing: 8,
    fontFamily: "CormorantGaramond_700Bold",
  },

  subtitle: {
    color: "rgba(255,255,255,0.75)",
    fontSize: 13,
    letterSpacing: 3,
    marginTop: 5,
  },

  /* Card */
  card: {
    width: "100%",
    borderRadius: 35,
    padding: 30,
    overflow: "hidden",
    backgroundColor: "rgba(255,255,255,0.08)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
  },

  welcome: {
    color: "#FFFFFF",
    fontSize: 30,
    textAlign: "center",
    marginBottom: 30,
    fontWeight: "600",
  },

  /* Inputs */
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 20,
    marginBottom: 18,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },

  icon: {
    marginRight: 10,
  },

  input: {
    flex: 1,
    color: "#FFFFFF",
    paddingVertical: 16,
    fontSize: 16,
  },

  /* Register Button */
  registerButton: {
    backgroundColor: "#7BA27A",
    paddingVertical: 17,
    borderRadius: 20,
    alignItems: "center",
    marginTop: 10,
    shadowColor: "#7BA27A",
    shadowOpacity: 0.5,
    shadowRadius: 15,
    elevation: 8,
  },

  registerButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "600",
    letterSpacing: 1,
  },

  /* Back to Login */
  loginButton: {
    marginTop: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
    borderRadius: 20,
    paddingVertical: 15,
    alignItems: "center",
  },

  loginText: {
    color: "#FFFFFF",
    fontSize: 15,
    letterSpacing: 1,
  },
});