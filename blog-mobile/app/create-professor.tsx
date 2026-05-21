import { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

import api from '../src/services/api';

export default function CreateProfessor() {
  const [nome, setNome] = useState('');
  const [disciplina, setDisciplina] =
    useState('');
  const [email, setEmail] = useState('');

  async function handleCreateProfessor() {
    try {
      await api.post('/professores', {
        nome,
        disciplina,
        email,
      });

      Alert.alert(
        'Sucesso',
        'Professor criado!'
      );

      setNome('');
      setDisciplina('');
      setEmail('');
    } catch (error) {
      console.log(error);

      Alert.alert(
        'Erro',
        'Não foi possível criar'
      );
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Criar Professor
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        style={styles.input}
        placeholder="Disciplina"
        value={disciplina}
        onChangeText={setDisciplina}
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleCreateProfessor}
      >
        <Text style={styles.buttonText}>
          Criar Professor
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f2f2f2',
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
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
