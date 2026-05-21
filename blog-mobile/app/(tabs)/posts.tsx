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
  TextInput,
} from 'react-native';

import { router } from 'expo-router';

import api from '../../src/services/api';

export default function Posts() {
  const [posts, setPosts] =
    useState([]);

  const [search, setSearch] =
    useState('');

  async function loadPosts() {
    try {
      const response =
        await api.get('/posts');

      setPosts(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    loadPosts();
  }, []);

  const filteredPosts = posts.filter(
    (post: any) =>
      post.titulo
        .toLowerCase()
        .includes(
          search.toLowerCase()
        ) ||
      post.autor
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Posts
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Buscar posts..."
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filteredPosts}
        keyExtractor={(item: any) =>
          item._id
        }
        renderItem={({ item }: any) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              router.push({
                pathname:
                  '/post/[id]' as any,

                params: {
                  id: item._id,

                  titulo:
                    item.titulo,

                  conteudo:
                    item.conteudo,

                  autor:
                    item.autor,
                },
              })
            }
          >
            <Text style={styles.postTitle}>
              {item.titulo}
            </Text>

            <Text
              style={styles.author}
            >
              Autor: {item.autor}
            </Text>
          </TouchableOpacity>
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

  input: {
    backgroundColor: '#fff',

    padding: 15,

    borderRadius: 10,

    marginBottom: 20,
  },

  card: {
    backgroundColor: '#fff',

    padding: 20,

    borderRadius: 10,

    marginBottom: 15,
  },

  postTitle: {
    fontSize: 22,

    fontWeight: 'bold',

    marginBottom: 10,
  },

  author: {
    fontSize: 16,

    color: '#666',
  },
});
