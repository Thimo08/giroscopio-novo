import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

export default function StartScreen() {
  const router = useRouter();

  const startGame = (difficulty: 'easy' | 'hard') => {
    router.push({ pathname: '/game', params: { difficulty } });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ORBIT</Text>
      <TouchableOpacity onPress={() => startGame('easy')}>
        <LinearGradient
          colors={['#00FFFF', '#17C8FF']}
          start={{ x: 0.0, y: 1.0 }} end={{ x: 1.0, y: 1.0 }}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Fácil</Text>
        </LinearGradient>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => startGame('hard')}>
        <LinearGradient
          colors={['#FF47A6', '#FF1786']}
          start={{ x: 0.0, y: 1.0 }} end={{ x: 1.0, y: 1.0 }}
          style={[styles.button, { marginTop: 20 }]}
        >
          <Text style={styles.buttonText}>Difícil</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#121212',
  },
  title: {
    fontWeight: 'bold',
    fontSize: 64,
    color: '#FFF',
    letterSpacing: 8,
    marginBottom: 50,
    textShadowColor: 'rgba(0, 255, 255, 0.5)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 15,
  },
  button: {
    paddingHorizontal: 60,
    paddingVertical: 15,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#00FFFF',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.5,
    shadowRadius: 15,
    elevation: 8,
  },
  buttonText: {
    fontWeight: 'bold',
    fontSize: 24,
    color: '#fff',
    letterSpacing: 2,
  },
});