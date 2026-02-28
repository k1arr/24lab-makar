import { View, Text, Button, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Добро пожаловать!</Text>
      <Text style={styles.subtitle}>
        Это главная страница приложения
      </Text>
      
      <View style={styles.card}>
        <Text style={styles.cardText}>
          Лабораторная работа №24{'\n'}
          React Navigation в React Native
        </Text>
      </View>

      <Button
        title="Перейти на страницу подробностей →"
        onPress={() => navigation.navigate('Details', {
          itemId: 86,
          message: 'Привет из HomeScreen!'
        })}
        color="#6a51ae"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#f8f9fa',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },
  subtitle: {
    fontSize: 18,
    color: '#666',
    marginBottom: 32,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    width: '90%',
  },
  cardText: {
    fontSize: 16,
    textAlign: 'center',
    color: '#444',
  },
});