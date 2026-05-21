import {
  useEffect,
  useState,
} from 'react';

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { router } from 'expo-router';

import api from '../src/services/api';

export default function Alunos() {
  const [alunos, setAlunos] =
    useState([]);

  const [tipo, setTipo] =
    useState('');

  async function loadAlunos() {
    try {
      const response =
        await api.get('/alunos');

      setAlunos(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  async function loadTipo() {
    const userTipo =
      await AsyncStorage.getItem(
        '@tipo'
      );

    if (userTipo) {
      setTipo(userTipo);
    }
  }

  useEffect(() => {
    loadAlunos();
    loadTipo();
  }, []);

  async function handleDelete(
    id: string
  ) {
    try {
      await api.delete(
        `/alunos/${id}`
      );

      Alert.alert(
        'Sucesso',
        'Aluno deletado!'
      );

      loadAlunos();
    } catch (error) {
      console.log(error);

      Alert.alert(
        'Erro',
        'Não foi possível deletar'
      );
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Alunos
      </Text>
      {true && (
        <TouchableOpacity
          style={styles.createButton}
          onPress={() =>
            router.push(
              '/create-aluno' as any
            )
          }
        >
          <Text
            style={styles.buttonText}
          >
            Criar Aluno
          </Text>
        </TouchableOpacity>
      )}

      <FlatList
        data={alunos}
        keyExtractor={(item: any) =>
          item._id
        }
        renderItem={({ item }: any) => (
          <View style={styles.card}>
            <Text style={styles.name}>
              {item.nome}
            </Text>

            <Text style={styles.curso}>
              Curso: {item.curso}
            </Text>

            <Text style={styles.email}>
              {item.email}
            </Text>

            {true && (
                <>
                  <TouchableOpacity
                    style={
                      styles.editButton
                    }
                    onPress={() =>
                      router.push({
                        pathname:
                          '/edit-aluno' as any,

                        params: {
                          id: item._id,

                          nome:
                            item.nome,

                          curso:
                            item.curso,

                          email:
                            item.email,
                        },
                      })
                    }
                  >
                    <Text
                      style={
                        styles.buttonText
                      }
                    >
                      Editar
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={
                      styles.deleteButton
                    }
                    onPress={() =>
                      handleDelete(
                        item._id
                      )
                    }
                  >
                    <Text
                      style={
                        styles.buttonText
                      }
                    >
                      Excluir
                    </Text>
                  </TouchableOpacity>
                </>
              )}
          </View>
        )}
      />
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
    fontSize: 32,

    fontWeight: 'bold',

    marginBottom: 20,
  },

  createButton: {
    backgroundColor: '#007AFF',

    padding: 15,

    borderRadius: 10,

    alignItems: 'center',

    marginBottom: 20,
  },

  card: {
    backgroundColor: '#fff',

    padding: 20,

    borderRadius: 10,

    marginBottom: 15,
  },

  name: {
    fontSize: 24,

    fontWeight: 'bold',

    marginBottom: 10,
  },

  curso: {
    fontSize: 18,

    marginBottom: 5,
  },

  email: {
    fontSize: 16,

    color: '#666',

    marginBottom: 15,
  },

  editButton: {
    backgroundColor: '#007AFF',

    padding: 12,

    borderRadius: 10,

    alignItems: 'center',

    marginBottom: 10,
  },

  deleteButton: {
    backgroundColor: '#ff3b30',

    padding: 12,

    borderRadius: 10,

    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',

    fontSize: 16,

    fontWeight: 'bold',
  },
});
