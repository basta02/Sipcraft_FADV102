import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";


const firebaseConfig = {
    apiKey: "AIzaSyDv3eKOcda8e-zByhbbm-48RZEX3S5MT0I",
    authDomain: "sipcraft-32050.firebaseapp.com",
    databaseURL: "https://sipcraft-32050-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "sipcraft-32050",
    storageBucket: "sipcraft-32050.firebasestorage.app",
    messagingSenderId: "918966869986",
    appId: "1:918966869986:web:ed4cfa237299fbb663a3bb",
};

const app = initializeApp(firebaseConfig);

const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

const db = getFirestore(app);

export { auth, db };