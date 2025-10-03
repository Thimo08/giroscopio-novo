import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

export default function GameOverScreen() {
  const router = useRouter();
  const { score, difficulty } = useLocalSearchParams<{ score?: string, difficulty?: 'easy' | 'hard' }>();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>FIM DE JOGO</Text>
      <Text style={styles.scoreLabel}>SUA PONTUAÇÃO FINAL</Text>
      <Text style={styles.scoreText}>{score || 0}</Text>
      
      <TouchableOpacity onPress={() => router.replace({ pathname: '/game', params: { difficulty } })}>
        <LinearGradient
          colors={['#00FFFF', '#17C8FF', '#329BFF']}
          start={{ x: 0.0, y: 1.0 }} end={{ x: 1.0, y: 1.0 }}
          style={styles.button}
        >
          <Text style={styles.buttonText}>JOGAR DE NOVO</Text>
        </LinearGradient>
      </TouchableOpacity>
      
      <TouchableOpacity onPress={() => router.replace('/')} style={{ marginTop: 20 }}>
          <Text style={styles.menuButtonText}>Menu Principal</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#121212' },
    title: { fontWeight: 'bold', fontSize: 48, color: '#FFF', letterSpacing: 4, marginBottom: 60, textShadowColor: 'rgba(255, 71, 166, 0.5)', textShadowOffset: { width: 0, height: 0 }, textShadowRadius: 15 },
    scoreLabel: { fontSize: 20, color: '#AAA', letterSpacing: 3 },
    scoreText: { fontWeight: 'bold', fontSize: 80, color: '#FFF', marginBottom: 60, textShadowColor: 'rgba(0, 255, 255, 0.5)', textShadowOffset: { width: 0, height: 0 }, textShadowRadius: 15 },
    button: { paddingHorizontal: 40, paddingVertical: 15, borderRadius: 50, alignItems: 'center', justifyContent: 'center', shadowColor: '#00FFFF', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.5, shadowRadius: 15, elevation: 8 },
    buttonText: { fontWeight: 'bold', fontSize: 20, color: '#fff', letterSpacing: 2 },
    menuButtonText: { fontSize: 18, color: '#AAA', letterSpacing: 1, marginTop: 20 },
});