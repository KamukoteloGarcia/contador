import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function App() {
  const [count, setCount] = useState(0);

  function inc() {
    setCount(prev => prev + 1);
  }

  function dec() {
    setCount(prev => prev - 1);
  }

  useEffect(() => {
    if (count === 10 || count === -10) {
      alert('Você chegou até: ' + count);
    }
  }, [count]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Kamukotelo App</Text>
        <Text style={styles.subtitle}>Incremento e Decremento</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.welcome}>
          Seja bem-vindo ao app de incremento e decremento!
        </Text>

        <View style={styles.counterContainer}>
          <Text style={styles.counter}>{count}</Text>
        </View>

        <View style={styles.buttonsContainer}>
          <TouchableOpacity style={styles.btnPlus} onPress={inc}>
            <Text style={styles.btnText}>+</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.btnMinus} onPress={dec}>
            <Text style={styles.btnText}>-</Text>
          </TouchableOpacity>
        </View>
      </View>

      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1f1f1f',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  header: {
    backgroundColor: '#292929',
    width: '100%',
    paddingVertical: 20,
    borderRadius: 12,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowRadius: 5,
    elevation: 4,
  },
  title: {
    color: '#00ff9d',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitle: {
    color: '#ccc',
    fontSize: 15,
    textAlign: 'center',
    marginTop: 5,
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  welcome: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    marginBottom: 20,
  },
  counterContainer: {
    backgroundColor: '#333',
    width: 140,
    height: 100,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 25,
    shadowColor: '#00ff9d',
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  counter: {
    fontSize: 45,
    color: '#00ff9d',
    fontWeight: 'bold',
  },
  buttonsContainer: {
    flexDirection: 'row',
    gap: 30,
  },
  btnPlus: {
    backgroundColor: '#00ff9d',
    width: 80,
    height: 80,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
  btnMinus: {
    backgroundColor: '#ff4444',
    width: 80,
    height: 80,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
  btnText: {
    color: '#fff',
    fontSize: 40,
    fontWeight: 'bold',
  },
});
