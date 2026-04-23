import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import {
  EmailAuthProvider,
  reauthenticateWithCredential,
  updateProfile,
  updateEmail,
  updatePassword,
  signOut,
} from 'firebase/auth';
import { auth } from '../firebase';

export default function ProfileScreen({ user, onBackToMenu }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senhaAtual, setSenhaAtual] = useState('');
  const [novaSenha, setNovaSenha] = useState('');

  useEffect(() => {
    setNome(user?.displayName || '');
    setEmail(user?.email || '');
  }, [user]);

  const salvar = async () => {
    try {
      const currentUser = auth.currentUser;

      if (!currentUser) {
        Alert.alert('Erro', 'Usuário não encontrado.');
        return;
      }

      if (nome !== currentUser.displayName) {
        await updateProfile(currentUser, { displayName: nome });
      }

      const emailMudou = email.trim() && email.trim() !== currentUser.email;
      const senhaMudou = novaSenha.trim().length > 0;

      if (emailMudou || senhaMudou) {
        if (!senhaAtual.trim()) {
          Alert.alert('Atenção', 'Digite sua senha atual para confirmar a alteração.');
          return;
        }

        const credential = EmailAuthProvider.credential(
          currentUser.email,
          senhaAtual
        );

        await reauthenticateWithCredential(currentUser, credential);

        if (emailMudou) {
          await updateEmail(currentUser, email.trim());
        }

        if (senhaMudou) {
          await updatePassword(currentUser, novaSenha);
          setNovaSenha('');
        }
      }

      Alert.alert('Sucesso', 'Dados atualizados.');
      onBackToMenu();
    } catch (error) {
      Alert.alert('Erro ao salvar', error.message);
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      Alert.alert('Erro ao sair', error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Perfil</Text>

      <TextInput
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
        style={styles.input}
      />

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <TextInput
        placeholder="Senha atual"
        value={senhaAtual}
        onChangeText={setSenhaAtual}
        style={styles.input}
        secureTextEntry
      />

      <TextInput
        placeholder="Nova senha"
        value={novaSenha}
        onChangeText={setNovaSenha}
        style={styles.input}
        secureTextEntry
      />

      <TouchableOpacity style={styles.botao} onPress={salvar}>
        <Text style={styles.textoBotao}>Salvar alterações</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botaoSecundario} onPress={onBackToMenu}>
        <Text style={styles.textoBotaoSecundario}>Voltar ao menu</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botaoLogout} onPress={logout}>
        <Text style={styles.textoBotao}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  botao: {
    backgroundColor: '#111',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 4,
  },
  botaoSecundario: {
    backgroundColor: '#eaeaea',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  botaoLogout: {
    backgroundColor: '#b00020',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
  },
  textoBotaoSecundario: {
    color: '#111',
    fontWeight: 'bold',
  },
});