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

import { router } from 'expo-router';

import api from '../src/services/api';

export default function ListaProfessores() {
  const [professores, setProfessores] =
    useState([]);

  async function loadProfessores() {
    try {
      const response =
        await api.get(
          '/professores'
        );

      setProfessores(
        response.data
      );
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    loadProfessores();
  }, []);

  async function handleDelete(
    id: string
  ) {
    try {
      await api.delete(
        `/professores/${id}`
      );

      Alert.alert(
        'Sucesso',
        'Professor deletado!'
      );

      loadProfessores();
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
        Professores
      </Text>

      <FlatList
        data={professores}
        keyExtractor={(item: any) =>
          item._id
        }
        renderItem={({ item }: any) => (
          <View style={styles.card}>
            <Text style={styles.name}>
              {item.nome}
            </Text>

            <Text style={styles.info}>
              Disciplina:{' '}
              {item.disciplina}
            </Text>

            <Text style={styles.info}>
              {item.email}
            </Text>

            <TouchableOpacity
              style={styles.editButton}
              onPress={() =>
                router.push({
                  pathname:
                    '/edit-professor',

                  params: {
                    id: item._id,

                    nome:
                      item.nome,

                    disciplina:
                      item.disciplina,

                    email:
                      item.email,
                  },
                })
              }
            >
              <Text
                style={styles.buttonText}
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
                style={styles.buttonText}
              >
                Excluir
              </Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: '#111111',

    padding: 20,
  },

  title: {
    fontSize: 36,

    fontWeight: 'bold',

    color: '#FF007F',

    marginBottom: 20,
  },

  card: {
    backgroundColor: '#1E1E1E',

    padding: 20,

    borderRadius: 15,

    marginBottom: 15,
  },

  name: {
    fontSize: 24,

    fontWeight: 'bold',

    color: '#fff',

    marginBottom: 10,
  },

  info: {
    color: '#ccc',

    fontSize: 16,

    marginBottom: 5,
  },

  editButton: {
    backgroundColor: '#FF007F',

    padding: 14,

    borderRadius: 10,

    alignItems: 'center',

    marginTop: 15,

    marginBottom: 10,
  },

  deleteButton: {
    backgroundColor: '#ff3b30',

    padding: 14,

    borderRadius: 10,

    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',

    fontWeight: 'bold',

    fontSize: 16,
  },
});
