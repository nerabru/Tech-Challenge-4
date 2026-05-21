export const options = {
  headerShown: false,
};

import {
  useEffect,
  useState,
} from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  useLocalSearchParams,
  router,
} from 'expo-router';

import api from '../../src/services/api';

export default function PostDetails() {
  const {
    id,
    titulo,
    conteudo,
    autor,
  } = useLocalSearchParams();

  const [tipo, setTipo] =
    useState('');

  useEffect(() => {
    async function loadTipo() {
      const userTipo =
        await AsyncStorage.getItem(
          '@tipo'
        );

      if (userTipo) {
        setTipo(userTipo);
      }
    }

    loadTipo();
  }, []);

  async function handleDelete() {
    try {
      await api.delete(
        `/posts/${id}`
      );

      Alert.alert(
        'Sucesso',
        'Post deletado!'
      );

      router.push(
        '/(tabs)/posts' as any
      );
    } catch (error) {
      console.log(error);

      Alert.alert(
        'Erro',
        'Não foi possível deletar'
      );
    }
  }

  function handleEdit() {
    router.push({
      pathname:
        '/edit-post' as any,

      params: {
        id,
        titulo,
        conteudo,
        autor,
      },
    });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {titulo}
      </Text>

      <Text style={styles.content}>
        {conteudo}
      </Text>

      <Text style={styles.author}>
        Autor: {autor}
      </Text>

      {tipo === 'professor' && (
        <>
          <TouchableOpacity
            style={styles.editButton}
            onPress={handleEdit}
          >
            <Text
              style={
                styles.buttonText
              }
            >
              Editar Post
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.deleteButton}
            onPress={handleDelete}
          >
            <Text
              style={
                styles.buttonText
              }
            >
              Excluir Post
            </Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: '#f2f2f2',

    padding: 20,
  },

  title: {
    fontSize: 36,

    fontWeight: 'bold',

    marginBottom: 30,
  },

  content: {
    fontSize: 24,

    marginBottom: 40,
  },

  author: {
    fontSize: 18,

    fontStyle: 'italic',

    marginBottom: 40,
  },

  editButton: {
    backgroundColor: '#007AFF',

    padding: 15,

    borderRadius: 10,

    alignItems: 'center',

    marginBottom: 15,
  },

  deleteButton: {
    backgroundColor: '#ff3b30',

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
