import { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

import { useLocalSearchParams, router } from 'expo-router';

import api from '../src/services/api';

export default function EditPost() {
  const { id, titulo, conteudo, autor } =
    useLocalSearchParams();

  const [newTitulo, setNewTitulo] = useState(
    titulo as string
  );

  const [newConteudo, setNewConteudo] = useState(
    conteudo as string
  );

  const [newAutor, setNewAutor] = useState(
    autor as string
  );

  async function handleUpdatePost() {
    try {
      await api.put(`/posts/${id}`, {
        titulo: newTitulo,
        conteudo: newConteudo,
        autor: newAutor,
      });

      Alert.alert('Sucesso', 'Post atualizado!');

      router.push('/' as any);
    } catch (error) {
      console.log(error);

      Alert.alert(
        'Erro',
        'Não foi possível atualizar'
      );
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Editar Post
      </Text>

      <TextInput
        style={styles.input}
        value={newTitulo}
        onChangeText={setNewTitulo}
      />

      <TextInput
        style={styles.input}
        value={newConteudo}
        onChangeText={setNewConteudo}
        multiline
      />

      <TextInput
        style={styles.input}
        value={newAutor}
        onChangeText={setNewAutor}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleUpdatePost}
      >
        <Text style={styles.buttonText}>
          Salvar Alterações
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