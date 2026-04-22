import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button } from 'react-native';

import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";

// Config Firebase
const firebaseConfig = {
  apiKey: "AIzaSyByYHrveWbMeH7PgUxrzVxxpO1rHgOR33k",
  authDomain: "meuprimeiroprojeto-b893c.firebaseapp.com",
  projectId: "meuprimeiroprojeto-b893c",
  storageBucket: "meuprimeiroprojeto-b893c.firebasestorage.app",
  messagingSenderId: "960476010402",
  appId: "1:960476010402:web:06ccfc7f873f333678c4fb",
  measurementId: "G-K42752EGF5"
};

// Inicializa Firebase fora do componente
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const cadastrar = () => {
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        alert("Usuário criado: " + user.email);
      })
      .catch((error) => {
        alert(error.message);
      });
  };

  return (
    <View style={styles.container}>
      <Text>Cadastro Firebase</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />

      <TextInput
        placeholder="Senha"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />

      <Button title="Cadastrar" onPress={cadastrar} />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    width: '80%',
    borderWidth: 1,
    margin: 10,
    padding: 10,
    borderRadius: 5
  }
});