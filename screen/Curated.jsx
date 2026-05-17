import { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { db, auth } from "../firebase/config";
import {
  collection,
  onSnapshot,
  deleteDoc,
  doc,
} from "firebase/firestore";

export default function Curated({ navigation }) {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "curated"),
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setRecipes(data);
      }
    );

    return () => unsubscribe();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, "curated", id));
    } catch (error) {
      console.log(error);
    }
  };

  const curatedRecipes = recipes.filter((item) => {
    const uid = auth.currentUser?.uid;
    if (!uid) return true;
    return item.updatedBy === uid;
  });

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F1EA" }}>

      {/* HEADER*/}
      <View
        style={{
          paddingTop: 50,
          paddingHorizontal: 15,
          alignItems: "center",
        }}
      >
        <Text
          style={{
            fontSize: 30,
            fontWeight: "700",
            color: "#2C1A12",
            letterSpacing: 2,
            fontFamily: "CormorantGaramond_700Bold",
            textAlign: "center",
          }}
        >
          CRAFTED
        </Text>

        <Text
          style={{
            color: "#5F6F65",
            fontSize: 13,
            marginTop: 4,
            textAlign: "center",
          }}
        >
          Your personalized drink creations
        </Text>
      </View>

      {/* EMPTY STATE */}
      {curatedRecipes.length === 0 ? (
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text style={{ color: "#5F6F65", fontSize: 14 }}>
            No crafted drinks yet
          </Text>
        </View>
      ) : (
        <FlatList
          data={curatedRecipes}
          numColumns={2}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{
            paddingHorizontal: 10,
            paddingTop: 10,
            paddingBottom: 100,
          }}
          renderItem={({ item }) => (
            <View
              style={{
                flex: 1,
                margin: 7,
                height: 220,
                borderRadius: 20,
                overflow: "hidden",
                backgroundColor: "#fff",
                elevation: 4,
              }}
            >

              {/* IMAGE */}
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate("RecipeDetail", {
                    id: item.id,
                    name: item.name || "",
                    image: item.image || "",
                    ingredients: item.ingredients || [],
                    instructions: item.instructions || [],
                    prepTime: item.prepTime || "",
                    servings: item.servings || "",
                    difficulty: item.difficulty || "",
                    description: item.description || "",
                  })
                }
                style={{ flex: 1 }}
              >
                <Image
                  source={{ uri: item.image }}
                  style={{ width: "100%", height: "100%" }}
                  resizeMode="cover"
                />

                {/* NAME OVERLAY */}
                <View
                  style={{
                    position: "absolute",
                    bottom: 0,
                    width: "100%",
                    padding: 10,
                    backgroundColor: "rgba(0,0,0,0.35)",
                  }}
                >
                  <Text
                    style={{
                      color: "white",
                      fontWeight: "600",
                      fontSize: 15,
                      textAlign: "center",
                    }}
                  >
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>

              {/* DELETE BUTTON*/}
              <TouchableOpacity
                onPress={() => handleDelete(item.id)}
                style={{
                  position: "absolute",
                  top: 10,
                  right: 10,
                  backgroundColor: "rgba(255,255,255,0.85)",
                  padding: 7,
                  borderRadius: 20,
                }}
              >
                <Text style={{ color: "#2C1A12", fontSize: 14 }}>
                  ✕
                </Text>
              </TouchableOpacity>

            </View>
          )}
        />
      )}
    </View>
  );
}