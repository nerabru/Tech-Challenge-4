import { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { router } from 'expo-router';

import api from '../src/services/api';

export default function Login() {
  const [email, setEmail] =
    useState('');

  const [senha, setSenha] =
    useState('');

  async function handleLogin() {
    try {
      const response = await api.post(
        '/login',
        {
          email,
          senha,
        }
      );

      await AsyncStorage.setItem(
        '@token',
        response.data.token
      );

      await AsyncStorage.setItem(
        '@tipo',
        response.data.tipo
      );

      Alert.alert(
        'Sucesso',
        'Login realizado!'
      );

      // 🚀 FORÇA navegação
      console.log('NAVEGANDO...');

      window.location.href = '/posts';
    } catch (error) {
      console.log(error);

      Alert.alert(
        'Erro',
        'Email ou senha inválidos'
      );
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Login
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Senha"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleLogin}
      >
        <Text style={styles.buttonText}>
          Entrar
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f2f2f2',
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },

  input: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },

  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
