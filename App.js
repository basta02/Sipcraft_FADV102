import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Screens
import Login from "./screen/Login";
import Register from "./screen/Register";
import Home from "./screen/Home";
import RecipeDetail from "./screen/RecipeDetail";
import Favorites from "./screen/Favorites";
import Landing from "./screen/Landing";
import Curated from "./screen/Curated";
import EditRecipe from "./screen/EditRecipe"; 

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerShown: false,
        }}
      >
        {/* AUTH FLOW */}
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Register" component={Register} />

        {/* LANDING */}
        <Stack.Screen name="Landing" component={Landing} />

        {/* MAIN APP */}
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="RecipeDetail" component={RecipeDetail} />
        <Stack.Screen name="Favorites" component={Favorites} />
        <Stack.Screen name="Curated" component={Curated} />

        {/* EDIT SCREEN */}
        <Stack.Screen name="EditRecipe" component={EditRecipe} />
      </Stack.Navigator>
    </NavigationContainer>
  );
} 