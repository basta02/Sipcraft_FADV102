import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
  Platform,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db, auth } from "../firebase/config";

export default function EditRecipe({ route, navigation }) {
  const {
    id = "",
    name = "",
    description = "",
    ingredients = [],
    instructions = [],
    prepTime = "",
    servings = "",
    difficulty = "",
    image = "",
  } = route.params || {};

  const [newName, setNewName] = useState(name);
  const [newDescription, setNewDescription] = useState(description);

  const [newIngredients, setNewIngredients] = useState(
    Array.isArray(ingredients)
      ? ingredients.join(", ")
      : typeof ingredients === "string"
      ? ingredients
      : ""
  );

  const [newInstructions, setNewInstructions] = useState(
    Array.isArray(instructions)
      ? instructions.join(". ")
      : typeof instructions === "string"
      ? instructions
      : ""
  );

  const [newPrepTime, setNewPrepTime] = useState(prepTime?.toString() || "");
  const [newServings, setNewServings] = useState(servings?.toString() || "");
  const [newDifficulty, setNewDifficulty] = useState(difficulty || "");

  const handleUpdate = async () => {
    try {
      console.log("🔥 SAVING TO FIRESTORE...");

      await addDoc(collection(db, "curated"), {
        originalId: id || "",
        name: newName || "",
        description: newDescription || "",
        image: image || "",

        ingredients: (newIngredients || "")
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),

        instructions: (newInstructions || "")
          .split(".")
          .map((item) => item.trim())
          .filter(Boolean),

        prepTime: newPrepTime || "",
        servings: newServings || "",
        difficulty: newDifficulty || "",

        updatedBy: auth.currentUser?.uid || null,
        updatedAt: serverTimestamp(),
      });

      console.log("✅ SAVED SUCCESSFULLY");

      navigation.navigate("Curated");
    } catch (error) {
      console.log("❌ CURATED SAVE ERROR:", error);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#F5F1EA" }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            padding: 20,
            paddingBottom: 80,
          }}
          showsVerticalScrollIndicator={false}
        >

          {/* HEADER */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              marginTop: 20,
              marginBottom: 25,
              position: "relative",
            }}
          >
            {/* BACK BUTTON */}
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={{
                position: "absolute",
                left: 0,
                backgroundColor: "rgba(0,0,0,0.35)",
                width: 36,
                height: 36,
                borderRadius: 18,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Ionicons name="chevron-back" size={22} color="#fff" />
            </TouchableOpacity>

            {/* TITLE */}
            <Text
              style={{
                fontSize: 24,
                fontWeight: "700",
                color: "#2C1A12",
                textAlign: "center",
              }}
            >
              Curate Your Drink
            </Text>
          </View>

          {/* FIELDS */}
          {[
            { label: "Drink Name", value: newName, setter: setNewName },
            {
              label: "Description",
              value: newDescription,
              setter: setNewDescription,
              multiline: true,
            },
            {
              label: "Ingredients (comma separated)",
              value: newIngredients,
              setter: setNewIngredients,
              multiline: true,
            },
            {
              label: "Instructions (period separated)",
              value: newInstructions,
              setter: setNewInstructions,
              multiline: true,
            },
            { label: "Prep Time", value: newPrepTime, setter: setNewPrepTime },
            { label: "Servings", value: newServings, setter: setNewServings },
            { label: "Difficulty", value: newDifficulty, setter: setNewDifficulty },
          ].map((field, index) => (
            <View key={index} style={{ marginBottom: 18 }}>
              <Text
                style={{
                  color: "#3F5F4A",
                  marginBottom: 8,
                  fontWeight: "700",
                }}
              >
                {field.label}
              </Text>

              <TextInput
                value={field.value}
                onChangeText={field.setter}
                multiline={field.multiline}
                placeholder={field.label}
                placeholderTextColor="#999"
                style={{
                  backgroundColor: "#fff",
                  borderRadius: 18,
                  padding: 15,
                  minHeight: field.multiline ? 100 : 55,
                  borderWidth: 1,
                  borderColor: "#D8CBBE",
                  textAlignVertical: "top",
                  color: "#2C1A12",
                }}
              />
            </View>
          ))}

          {/* SAVE BUTTON */}
          <TouchableOpacity
            onPress={handleUpdate}
            style={{
              backgroundColor: "#3F5F4A",
              paddingVertical: 16,
              borderRadius: 20,
              alignItems: "center",
              marginTop: 10,
            }}
          >
            <Text style={{ color: "#F5F1EA", fontSize: 16, fontWeight: "700" }}>
              Save to Crafted Drinks
            </Text>
          </TouchableOpacity>

        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}