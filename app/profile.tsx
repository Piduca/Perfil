import { View, Text, Button, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perfil</Text>
      <Text style={styles.text}>Aqui estão as informações do seu perfil.</Text>
      <Text style={styles.info}>Nome: Pedro</Text>

      <Link href="/" asChild>
        <Button title="Voltar para Home" />
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#dfeaefff',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  text: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  info: {
    fontSize: 15,
    marginBottom: 20,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
});
