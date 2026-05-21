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

export default function EditAluno() {
  const { id } = useLocalSearchParams();

  const [nome, setNome] = useState('');
  const [curso, setCurso] = useState('');
  const [email, setEmail] = useState('');

  async function loadAluno() {
    try {
      const response = await api.get(
        '/alunos'
      );

      const aluno = response.data.find(
        (item: any) => item._id === id
      );

      if (aluno) {
        setNome(aluno.nome);
        setCurso(aluno.curso);
        setEmail(aluno.email);
      }
    } catch (error) {
      console.log(error);
    }
  }

  async function handleUpdateAluno() {
    try {
      await api.put(`/alunos/${id}`, {
        nome,
        curso,
        email,
      });

      Alert.alert(
        'Sucesso',
        'Aluno atualizado!'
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
    loadAluno();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Editar Aluno
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        style={styles.input}
        placeholder="Curso"
        value={curso}
        onChangeText={setCurso}
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleUpdateAluno}
      >
        <Text style={styles.buttonText}>
          Atualizar Aluno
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
