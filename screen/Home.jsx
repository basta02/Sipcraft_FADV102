import { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  TextInput,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { signOut } from "firebase/auth";

import { db, auth } from "../firebase/config";
import {
  collection,
  onSnapshot,
  addDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

export default function Home({ navigation }) {
  const [recipes, setRecipes] = useState([]);
  const [selected, setSelected] = useState("all");
  const [favorites, setFavorites] = useState([]);
  const [search, setSearch] = useState("");

  // LOGOUT
  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigation.replace("Login");
    } catch (error) {
      console.log(error);
    }
  };

  // FETCH RECIPES
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "recipes"), (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setRecipes(data);
    });

    return () => unsubscribe();
  }, []);

  // FETCH FAVORITES
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "favorites"), (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setFavorites(data);
    });

    return () => unsubscribe();
  }, []);

  // FAVORITES
  const addToFavorites = async (item) => {
    try {
      await addDoc(collection(db, "favorites"), {
        userId: auth.currentUser?.uid,
        recipeId: item.id,
        name: item.name,
        image: item.image,
        category: item.category,
      });
    } catch (error) {
      console.log(error);
    }
  };

  const removeFromFavorites = async (itemId) => {
    try {
      const fav = favorites.find(
        (f) =>
          f.recipeId === itemId &&
          f.userId === auth.currentUser?.uid
      );

      if (fav) {
        await deleteDoc(doc(db, "favorites", fav.id));
      }
    } catch (error) {
      console.log(error);
    }
  };

  const toggleFavorite = (item) => {
    if (isFavorite(item.id)) {
      removeFromFavorites(item.id);
    } else {
      addToFavorites(item);
    }
  };

  const isFavorite = (itemId) => {
    return favorites.some(
      (fav) =>
        fav.recipeId === itemId &&
        fav.userId === auth.currentUser?.uid
    );
  };

  // FILTER
  const filtered = recipes.filter((item) => {
    const matchesCategory =
      selected === "all"
        ? true
        : item.category?.toLowerCase() === selected;

    const matchesSearch = item.name
      ?.toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#F5F1EA",
        paddingTop: 50,
        paddingHorizontal: 15,
      }}
    >

      {/* HEADER */}
      <View
        style={{
          marginBottom: 18,
          width: "100%",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >

        {/* LOGOUT */}
        <TouchableOpacity
          onPress={handleLogout}
          style={{
            position: "absolute",
            right: 0,
            top: 2,
            backgroundColor: "rgba(63,95,74,0.10)",
            padding: 10,
            borderRadius: 30,
            borderWidth: 1,
            borderColor: "rgba(63,95,74,0.20)",
          }}
        >
          <Ionicons name="log-out-outline" size={20} color="#3F5F4A" />
        </TouchableOpacity>

        {/* TITLE */}
        <Text
          style={{
            fontSize: 32,
            fontWeight: "700",
            color: "#2C1A12",
            letterSpacing: 3,
            fontFamily: "CormorantGaramond_700Bold",
          }}
        >
          SIPCRAFT
        </Text>

      </View>

      {/* SEARCH */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: "#FFFFFF",
          marginBottom: 15,
          paddingHorizontal: 15,
          borderRadius: 30,
          height: 55,
          shadowColor: "#000",
          shadowOpacity: 0.08,
          shadowRadius: 10,
          elevation: 4,
        }}
      >
        <Ionicons name="search" size={20} color="#3F5F4A" style={{ marginRight: 10 }} />

        <TextInput
          placeholder="Search drinks..."
          placeholderTextColor="#8A8A8A"
          value={search}
          onChangeText={setSearch}
          style={{ flex: 1, fontSize: 15, color: "#2C1A12" }}
        />
      </View>

      {/* CATEGORY */}
      <View style={{ flexDirection: "row", marginBottom: 15 }}>
        {["all", "coffee", "mocktail", "cocktail"].map((cat) => {
          const isActive = selected === cat;

          return (
            <TouchableOpacity
              key={cat}
              onPress={() => setSelected(cat)}
              style={{
                paddingVertical: 9,
                paddingHorizontal: 16,
                marginRight: 10,
                borderRadius: 30,
                backgroundColor: isActive ? "#3F5F4A" : "rgba(63,95,74,0.08)",
                borderWidth: 1.2,
                borderColor: "#3F5F4A",
              }}
            >
              <Text
                style={{
                  color: isActive ? "#F5F1EA" : "#3F5F4A",
                  fontSize: 13,
                  fontWeight: "700",
                }}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* GRID */}
      <FlatList
        data={filtered}
        numColumns={2}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 120 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() =>
              navigation.navigate("RecipeDetail", {
                id: item.id, // 🔥 THIS IS THE IMPORTANT ADDITION
                name: item.name,
                image: item.image,
                ingredients: item.ingredients,
                instructions: item.instructions,
                prepTime: item.prepTime,
                servings: item.servings,
                difficulty: item.difficulty,
                description: item.description,
              })
            }
            style={{
              flex: 1,
              margin: 7,
              height: 220,
              borderRadius: 20,
              overflow: "hidden",
              backgroundColor: "#fff",
              shadowColor: "#000",
              shadowOpacity: 0.08,
              shadowRadius: 10,
              elevation: 4,
            }}
          >

            {/* HEART */}
            <TouchableOpacity
              onPress={() => toggleFavorite(item)}
              style={{
                position: "absolute",
                top: 10,
                right: 10,
                zIndex: 10,
                backgroundColor: "rgba(255,255,255,0.85)",
                padding: 6,
                borderRadius: 20,
              }}
            >
              <Text style={{ color: "#2C1A12", fontSize: 16 }}>
                {isFavorite(item.id) ? "♥" : "♡"}
              </Text>
            </TouchableOpacity>

            {/* IMAGE */}
            <Image
              source={{ uri: item.image }}
              style={{ width: "100%", height: "100%" }}
            />

            {/* NAME */}
            <View
              style={{
                position: "absolute",
                bottom: 10,
                left: 10,
                right: 10,
                backgroundColor: "rgba(20,20,20,0.25)",
                borderRadius: 14,
                padding: 7,
              }}
            >
              <Text
                numberOfLines={1}
                style={{
                  color: "#fff",
                  textAlign: "center",
                  fontWeight: "700",
                }}
              >
                {item.name}
              </Text>
            </View>

          </TouchableOpacity>
        )}
      />

      {/* BUTTONS */}
      <View
        style={{
          position: "absolute",
          bottom: 25,
          alignSelf: "center",
          flexDirection: "row",
          gap: 12,
        }}
      >

        {/* FAVORITES */}
        <TouchableOpacity
          onPress={() => navigation.navigate("Favorites")}
          style={{
            backgroundColor: "#3F5F4A",
            paddingVertical: 14,
            paddingHorizontal: 28,
            borderRadius: 40,
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <Ionicons name="heart-outline" size={16} color="#F5F1EA" />
          <Text style={{ color: "#F5F1EA", marginLeft: 6 }}>Favorites</Text>
        </TouchableOpacity>

        {/* CRAFTED */}
        <TouchableOpacity
          onPress={() => navigation.navigate("Curated")}
          style={{
            backgroundColor: "#3F5F4A",
            paddingVertical: 14,
            paddingHorizontal: 28,
            borderRadius: 40,
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <Ionicons name="wine-outline" size={16} color="#F5F1EA" />
          <Text style={{ color: "#F5F1EA", marginLeft: 6 }}>Crafted</Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}