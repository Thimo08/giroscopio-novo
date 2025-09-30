import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function GameOverScreen() {
  const router = useRouter();
  const { score } = useLocalSearchParams<{ score?: string }>();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Fim de Jogo</Text>
      <Text style={styles.scoreText}>Sua pontuação: {score || 0}</Text>
      <TouchableOpacity style={styles.button} onPress={() => router.replace('/game')}>
        <Text style={styles.buttonText}>Jogar Novamente</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#2c3e50',
    },
    title: {
        fontSize: 48,
        fontWeight: 'bold',
        color: '#ecf0f1',
        marginBottom: 40,
    },
    scoreText: {
        fontSize: 28,
        color: '#fff',
        marginBottom: 40,
    },
    button: {
        backgroundColor: '#3498db',
        paddingHorizontal: 30,
        paddingVertical: 15,
        borderRadius: 10,
    },
    buttonText: {
        fontSize: 24,
        color: '#fff',
        fontWeight: 'bold',
    },
});