import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { router } from 'expo-router';

export default function Professores() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Painel Professor
      </Text>

      {/* VER POSTS */}
      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          router.push('/posts')
        }
      >
        <Text style={styles.text}>
          Ver Posts
        </Text>
      </TouchableOpacity>

      {/* CRIAR POST */}
      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          router.push('/create-post')
        }
      >
        <Text style={styles.text}>
          Criar Post
        </Text>
      </TouchableOpacity>

      {/* GERENCIAR PROFESSORES */}
      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          router.push('/lista-professores' as any)
        }
      >
        <Text style={styles.text}>
          Gerenciar Professores
        </Text>
      </TouchableOpacity>

      {/* CRIAR PROFESSOR */}
      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          router.push(
            '/create-professor'
          )
        }
      >
        <Text style={styles.text}>
          Criar Professor
        </Text>
      </TouchableOpacity>

      {/* GERENCIAR ALUNOS */}
      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          router.push('/alunos')
        }
      >
        <Text style={styles.text}>
          Gerenciar Alunos
        </Text>
      </TouchableOpacity>

      {/* CRIAR ALUNO */}
      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          router.push(
            '/create-aluno'
          )
        }
      >
        <Text style={styles.text}>
          Criar Aluno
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

    backgroundColor: '#111111',
  },

  title: {
    fontSize: 38,

    fontWeight: 'bold',

    color: '#FF007F',

    textAlign: 'center',

    marginBottom: 50,
  },

  button: {
    backgroundColor: '#FF007F',

    padding: 18,

    borderRadius: 14,

    marginBottom: 18,

    alignItems: 'center',
  },

  text: {
    color: '#fff',

    fontSize: 18,

    fontWeight: 'bold',
  },
});
