import { initializeApp, getApp, getApps } from 'firebase/app';
import { initializeAuth, getReactNativePersistence, getAuth } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyByYHrveWbMeH7PgUxrzVxxpO1rHgOR33k",
  authDomain: "meuprimeiroprojeto-b893c.firebaseapp.com",
  projectId: "meuprimeiroprojeto-b893c",
  storageBucket: "meuprimeiroprojeto-b893c.firebasestorage.app",
  messagingSenderId: "960476010402",
  appId: "1:960476010402:web:3bf7b2e8cc3f4a1778c4fb",
  measurementId: "G-S59RYSHS58"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

let auth;
try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch (error) {
  auth = getAuth(app);
}

export { auth };