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

export default function CreatePost() {
  const [titulo, setTitulo] = useState('');
  const [conteudo, setConteudo] = useState('');
  const [autor, setAutor] = useState('');

  async function handleCreatePost() {
    try {
      await api.post('/posts', {
        titulo,
        conteudo,
        autor,
      });

      Alert.alert('Sucesso', 'Post criado com sucesso!');

      setTitulo('');
      setConteudo('');
      setAutor('');
    } catch (error) {
      console.log(error);

      Alert.alert('Erro', 'Não foi possível criar o post');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Criar Post</Text>

      <TextInput
        style={styles.input}
        placeholder="Título"
        value={titulo}
        onChangeText={setTitulo}
      />

      <TextInput
        style={styles.input}
        placeholder="Conteúdo"
        value={conteudo}
        onChangeText={setConteudo}
        multiline
      />

      <TextInput
        style={styles.input}
        placeholder="Autor"
        value={autor}
        onChangeText={setAutor}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleCreatePost}
      >
        <Text style={styles.buttonText}>
          Criar Post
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