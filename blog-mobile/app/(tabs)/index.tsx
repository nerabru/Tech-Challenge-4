import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { router } from 'expo-router';

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        FIAP
      </Text>

      <Text style={styles.subtitle}>
        Blogging Fullstack
      </Text>

      <TouchableOpacity
        style={styles.professorButton}
        onPress={() =>
          router.push('/professores')
        }
      >
        <Text style={styles.buttonText}>
          Entrar como Professor
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.alunoButton}
        onPress={() =>
          router.push('/alunos')
        }
      >
        <Text style={styles.buttonText}>
          Entrar como Aluno
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

    justifyContent: 'center',

    alignItems: 'center',

    padding: 20,

    backgroundColor: '#111111',
  },

  title: {
    fontSize: 48,

    fontWeight: 'bold',

    color: '#FF007F',

    marginBottom: 10,
  },

  subtitle: {
    fontSize: 20,

    color: '#ffffff',

    marginBottom: 60,
  },

  professorButton: {
    backgroundColor: '#FF007F',

    width: '100%',

    padding: 20,

    borderRadius: 15,

    marginBottom: 20,

    alignItems: 'center',
  },

  alunoButton: {
    backgroundColor: '#2B2B2B',

    width: '100%',

    padding: 20,

    borderRadius: 15,

    borderWidth: 2,

    borderColor: '#FF007F',

    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',

    fontSize: 20,

    fontWeight: 'bold',
  },
});
