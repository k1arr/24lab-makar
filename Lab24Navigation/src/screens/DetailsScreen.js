import { View, Text, Button, StyleSheet } from 'react-native';

export default function DetailsScreen({ route, navigation }) {
  const { itemId, message } = route.params || {};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Экран подробностей</Text>
      
      <View style={styles.infoCard}>
        <Text style={styles.label}>Полученные параметры:</Text>
        <Text style={styles.value}>itemId: {itemId ?? 'не передан'}</Text>
        <Text style={styles.value}>Сообщение: {message ?? 'нет сообщения'}</Text>
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="Назад"
          onPress={() => navigation.goBack()}
          color="#dc3545"
        />
        
        <View style={{ width: 16 }} />
        
        <Button
          title="На главную"
          onPress={() => navigation.navigate('Home')}
          color="#28a745"
        />
      </View>

      <Text style={styles.footer}>
        React Navigation © 2026
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 32,
    color: '#6a51ae',
  },
  infoCard: {
    backgroundColor: '#f1f3f5',
    padding: 20,
    borderRadius: 12,
    marginBottom: 40,
    width: '90%',
    alignItems: 'center',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    color: '#495057',
  },
  value: {
    fontSize: 18,
    marginVertical: 6,
    color: '#212529',
  },
  buttonContainer: {
    flexDirection: 'row',
    marginBottom: 40,
  },
  footer: {
    position: 'absolute',
    bottom: 24,
    color: '#adb5bd',
    fontSize: 14,
  },
});