import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

export default function RecipeDetail({ route, navigation }) {
  const {
    id = "",
    name = "",
    image = "",
    ingredients = [],
    instructions = [],
    prepTime = "",
    servings = "",
    difficulty = "",
    description = "",
  } = route.params || {};

  const green = "#3F5F4A";

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#F5F1EA" }}
      showsVerticalScrollIndicator={false}
    >
      <View
        style={{
          height: 6,
          backgroundColor: green,
          width: "100%",
        }}
      />

      {/* HERO IMAGE */}
      <View
        style={{
          width: "100%",
          height: 360,
          backgroundColor: "#000",
          overflow: "hidden",
        }}
      >
        {/* BACK BUTTON */}
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{
            position: "absolute",
            top: 40,
            left: 15,
            zIndex: 10,
            backgroundColor: "rgba(0,0,0,0.35)",
            width: 38,
            height: 38,
            borderRadius: 19,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Ionicons name="chevron-back" size={24} color="#fff" />
        </TouchableOpacity>

        <Image
          source={{
            uri:
              image ||
              "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
          }}
          style={{
            width: "100%",
            height: "100%",
          }}
          resizeMode="cover"
        />
      </View>

      {/* CONTENT */}
      <View style={{ padding: 20, marginTop: 10 }}>
        {/* TITLE */}
        <Text
          style={{
            fontSize: 32,
            fontWeight: "700",
            color: "#2C1A12",
            letterSpacing: 2,
            fontFamily: "CormorantGaramond_700Bold",
          }}
        >
          {name || "Untitled Drink"}
        </Text>

        {/* DESCRIPTION */}
        <View
          style={{
            backgroundColor: "#fff",
            padding: 14,
            borderRadius: 18,
            marginTop: 12,
            borderWidth: 1,
            borderColor: "#E6D5C3",
          }}
        >
          <Text
            style={{
              fontSize: 14,
              color: "#5A4638",
              lineHeight: 20,
            }}
          >
            {description ||
              "A carefully crafted drink designed for a smooth and refreshing experience."}
          </Text>
        </View>

        {/* EDIT BUTTON */}
        <TouchableOpacity
          onPress={() =>
            navigation.navigate("EditRecipe", {
              id: id || "",
              name: name || "",
              image: image || "",
              ingredients: ingredients || [],
              instructions: instructions || [],
              prepTime: prepTime || "",
              servings: servings || "",
              difficulty: difficulty || "",
              description: description || "",
            })
          }
          style={{
            marginTop: 18,
            backgroundColor: "#3F5F4A",
            paddingVertical: 14,
            borderRadius: 18,
            alignItems: "center",
            shadowColor: "#000",
            shadowOpacity: 0.12,
            shadowRadius: 10,
            elevation: 5,
          }}
        >
          <Text
            style={{
              color: "#F5F1EA",
              fontSize: 15,
              fontWeight: "700",
              letterSpacing: 1,
            }}
          >
            Edit Recipe
          </Text>
        </TouchableOpacity>

        {/* INFO CARDS */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginTop: 18,
          }}
        >
          {[
            { label: "Prep", value: prepTime || "N/A" },
            { label: "Servings", value: servings || "N/A" },
            { label: "Level", value: difficulty || "N/A" },
          ].map((item, index) => (
            <View
              key={index}
              style={{
                flex: 1,
                backgroundColor: "#fff",
                marginHorizontal: 4,
                padding: 12,
                borderRadius: 15,
                alignItems: "center",
                borderWidth: 1,
                borderColor: green,
              }}
            >
              <Text style={{ fontSize: 12, color: green }}>
                {item.label}
              </Text>

              <Text
                style={{
                  fontSize: 14,
                  fontWeight: "700",
                  color: "#2C1A12",
                  marginTop: 4,
                }}
              >
                {item.value}
              </Text>
            </View>
          ))}
        </View>

        {/* INGREDIENTS */}
        <View
          style={{
            marginTop: 22,
            backgroundColor: "#fff",
            padding: 16,
            borderRadius: 18,
            borderWidth: 1,
            borderColor: "#E6D5C3",
          }}
        >
          <Text
            style={{
              fontSize: 18,
              fontWeight: "700",
              color: "#2C1A12",
              marginBottom: 12,
            }}
          >
            Ingredients
          </Text>

          {Array.isArray(ingredients) ? (
            ingredients.map((item, index) => (
              <Text
                key={index}
                style={{
                  fontSize: 15,
                  color: "#5A4638",
                  marginVertical: 3,
                }}
              >
                • {item}
              </Text>
            ))
          ) : (
            <Text style={{ fontSize: 15, color: "#5A4638" }}>
              • {ingredients}
            </Text>
          )}
        </View>

        {/* INSTRUCTIONS */}
        <View
          style={{
            marginTop: 22,
            backgroundColor: "#fff",
            padding: 16,
            borderRadius: 18,
            borderWidth: 1,
            borderColor: "#E6D5C3",
            marginBottom: 30,
          }}
        >
          <Text
            style={{
              fontSize: 18,
              fontWeight: "700",
              color: "#2C1A12",
              marginBottom: 12,
            }}
          >
            Instructions
          </Text>

          {Array.isArray(instructions) ? (
            instructions.map((item, index) => (
              <View
                key={index}
                style={{
                  flexDirection: "row",
                  marginBottom: 12,
                  alignItems: "flex-start",
                }}
              >
                <View
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: 13,
                    backgroundColor: green,
                    justifyContent: "center",
                    alignItems: "center",
                    marginRight: 10,
                  }}
                >
                  <Text style={{ color: "#fff", fontSize: 12 }}>
                    {index + 1}
                  </Text>
                </View>

                <Text
                  style={{
                    fontSize: 15,
                    color: "#5A4638",
                    flex: 1,
                    lineHeight: 20,
                  }}
                >
                  {item}
                </Text>
              </View>
            ))
          ) : (
            (instructions || "")
              .split(".")
              .filter((i) => i.trim().length > 0)
              .map((item, index) => (
                <View
                  key={index}
                  style={{
                    flexDirection: "row",
                    marginBottom: 12,
                    alignItems: "flex-start",
                  }}
                >
                  <View
                    style={{
                      width: 26,
                      height: 26,
                      borderRadius: 13,
                      backgroundColor: green,
                      justifyContent: "center",
                      alignItems: "center",
                      marginRight: 10,
                    }}
                  >
                    <Text style={{ color: "#fff", fontSize: 12 }}>
                      {index + 1}
                    </Text>
                  </View>

                  <Text
                    style={{
                      fontSize: 15,
                      color: "#5A4638",
                      flex: 1,
                      lineHeight: 20,
                    }}
                  >
                    {item.trim()}
                  </Text>
                </View>
              ))
          )}
        </View>
      </View>
    </ScrollView>
  );
}