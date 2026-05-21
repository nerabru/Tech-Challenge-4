import { useEffect, useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

import { useLocalSearchParams } from 'expo-router';

import api from '../src/services/api';

export default function EditProfessor() {
  const { id } = useLocalSearchParams();

  const [nome, setNome] = useState('');
  const [disciplina, setDisciplina] =
    useState('');
  const [email, setEmail] = useState('');

  async function loadProfessor() {
    try {
      const response = await api.get(
        '/professores'
      );

      const professor = response.data.find(
        (item: any) => item._id === id
      );

      if (professor) {
        setNome(professor.nome);
        setDisciplina(
          professor.disciplina
        );
        setEmail(professor.email);
      }
    } catch (error) {
      console.log(error);
    }
  }

  async function handleUpdateProfessor() {
    try {
      await api.put(
        `/professores/${id}`,
        {
          nome,
          disciplina,
          email,
        }
      );

      Alert.alert(
        'Sucesso',
        'Professor atualizado!'
      );
    } catch (error) {
      console.log(error);

      Alert.alert(
        'Erro',
        'Não foi possível atualizar'
      );
    }
  }

  useEffect(() => {
    loadProfessor();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Editar Professor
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
        onPress={handleUpdateProfessor}
      >
        <Text style={styles.buttonText}>
          Atualizar Professor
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