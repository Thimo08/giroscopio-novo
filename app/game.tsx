import React, { useState, useEffect, useCallback } from 'react';
import { StyleSheet, View, Dimensions, Text, StatusBar } from 'react-native';
import { Accelerometer, AccelerometerMeasurement } from 'expo-sensors';
import { useRouter, useLocalSearchParams } from 'expo-router';

const { width, height } = Dimensions.get('window');

// --- Configurações de Dificuldade ---
const settings = {
  easy: {
    playerSize: 50,
    initialOrbSize: 40,
    initialTime: 20,
    orbSizeReduction: 1,
    sensitivity: 14,
    timeBonus: 1.5,
    orbSpeed: 1.2,
    enemyCount: 0,
    enemySpeed: 0,
    orbResetTime: null, // No modo fácil, o orbe não reseta com o tempo
  },
  hard: {
    playerSize: 40,
    initialOrbSize: 30,
    initialTime: 15,
    orbSizeReduction: 2,
    sensitivity: 14,
    timeBonus: 1,
    orbSpeed: 2.0,
    enemyCount: 1,
    enemySpeed: 3.5, // Velocidade da bolinha vermelha aumentada
    orbResetTime: 3000, // Orbe azul reseta a cada 3 segundos
  }
};

interface Position {
  x: number;
  y: number;
}

interface MovingObject extends Position {
  vx: number;
  vy: number;
}

const generateRandomPosition = (size: number): Position => ({
  x: Math.random() * (width - size),
  y: Math.random() * (height - size),
});

const generateRandomVelocity = (speed: number): { vx: number; vy: number } => ({
  vx: (Math.random() - 0.5) * speed,
  vy: (Math.random() - 0.5) * speed,
});

export default function GameScreen() {
  const router = useRouter();
  const { difficulty: difficultyParam } = useLocalSearchParams<{ difficulty: 'easy' | 'hard' }>();
  const difficulty = difficultyParam || 'easy';
  const config = settings[difficulty];

  const [playerPosition, setPlayerPosition] = useState<Position>({ x: width / 2, y: height / 2 });
  const [orb, setOrb] = useState<MovingObject>({
    ...generateRandomPosition(config.initialOrbSize),
    ...generateRandomVelocity(config.orbSpeed)
  });
  const [enemy, setEnemy] = useState<MovingObject | null>(
    config.enemyCount > 0 ? { ...generateRandomPosition(30), ...generateRandomVelocity(config.enemySpeed) } : null
  );

  const [orbSize, setOrbSize] = useState<number>(config.initialOrbSize);
  const [score, setScore] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(config.initialTime);

  // Lógica de movimento direto
  useEffect(() => {
    Accelerometer.setUpdateInterval(16);
    const subscription = Accelerometer.addListener(({ x, y }: AccelerometerMeasurement) => {
      setPlayerPosition((prev: Position) => {
        let newX = prev.x - x * config.sensitivity;
        let newY = prev.y + y * config.sensitivity;
        newX = Math.max(0, Math.min(newX, width - config.playerSize));
        newY = Math.max(0, Math.min(newY, height - config.playerSize));
        return { x: newX, y: newY };
      });
    });

    const gameInterval = setInterval(() => {
      setOrb(prev => {
        let newX = prev.x + prev.vx;
        let newY = prev.y + prev.vy;
        let { vx, vy } = prev;
        if (newX <= 0 || newX >= width - orbSize) vx = -vx;
        if (newY <= 0 || newY >= height - orbSize) vy = -vy;
        return { x: newX, y: newY, vx, vy };
      });

      if (enemy) {
        setEnemy(prev => {
          if (!prev) return null;
          let newX = prev.x + prev.vx;
          let newY = prev.y + prev.vy;
          let { vx, vy } = prev;
          if (newX <= 0 || newX >= width - 30) vx = -vx;
          if (newY <= 0 || newY >= height - 30) vy = -vy;
          return { x: newX, y: newY, vx, vy };
        });
      }
    }, 16);

    return () => {
      subscription.remove();
      clearInterval(gameInterval);
    };
  }, [config.sensitivity, config.playerSize, orbSize, enemy]);

  const resetOrb = useCallback(() => {
    const newSize = Math.max(15, config.initialOrbSize - score * config.orbSizeReduction);
    setOrbSize(newSize);
    setOrb({
      ...generateRandomPosition(newSize),
      ...generateRandomVelocity(config.orbSpeed + score * 0.1)
    });
  }, [score, config.initialOrbSize, config.orbSizeReduction, config.orbSpeed]);

  // Lógica de Colisão
  useEffect(() => {
    const checkCollisions = () => {
      const playerCenterX = playerPosition.x + config.playerSize / 2;
      const playerCenterY = playerPosition.y + config.playerSize / 2;

      const orbCenterX = orb.x + orbSize / 2;
      const orbCenterY = orb.y + orbSize / 2;
      const orbDx = playerCenterX - orbCenterX;
      const orbDy = playerCenterY - orbCenterY;
      if (Math.sqrt(orbDx * orbDx + orbDy * orbDy) < config.playerSize / 2 + orbSize / 2) {
        setScore(prev => prev + 1);
        setTimeLeft(prev => prev + config.timeBonus);
        resetOrb();
      }

      if (enemy) {
        const enemyCenterX = enemy.x + 15;
        const enemyCenterY = enemy.y + 15;
        const enemyDx = playerCenterX - enemyCenterX;
        const enemyDy = playerCenterY - enemyCenterY;
        if (Math.sqrt(enemyDx * enemyDx + enemyDy * enemyDy) < config.playerSize / 2 + 15) {
          setTimeLeft(prev => Math.max(0, prev - 2));
          setEnemy({ ...generateRandomPosition(30), ...generateRandomVelocity(config.enemySpeed) });
        }
      }
    };
    checkCollisions();
  }, [playerPosition, orb, enemy, orbSize, config, resetOrb]);

  // Timer principal do jogo
  useEffect(() => {
    if (timeLeft <= 0) {
      router.replace({ pathname: '/gameover', params: { score: score.toString(), difficulty } });
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft(t => t - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, score, difficulty, router]);

  // Timer para o modo difícil (reseta o orbe azul)
  useEffect(() => {
    if (difficulty === 'hard' && config.orbResetTime) {
      const orbTimer = setInterval(() => {
        resetOrb();
      }, config.orbResetTime);
      return () => clearInterval(orbTimer);
    }
  }, [difficulty, config.orbResetTime, resetOrb]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <Text style={styles.headerText}>PONTOS: {score}</Text>
        <Text style={styles.headerText}>TEMPO: {Math.ceil(timeLeft)}</Text>
      </View>
      <View style={[styles.orb, { left: orb.x, top: orb.y, width: orbSize, height: orbSize, borderRadius: orbSize / 2 }]} />
      {enemy && (
        <View style={[styles.enemy, { left: enemy.x, top: enemy.y }]} />
      )}
      <View style={[styles.player, { left: playerPosition.x, top: playerPosition.y, width: config.playerSize, height: config.playerSize, borderRadius: config.playerSize / 2 }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  header: { position: 'absolute', top: 60, left: 0, right: 0, flexDirection: 'row', justifyContent: 'space-around', paddingHorizontal: 20 },
  headerText: {  fontWeight: 'bold', fontSize: 20, color: '#FFF', letterSpacing: 2, textShadowColor: 'rgba(0, 255, 255, 0.5)', textShadowOffset: { width: 0, height: 0 }, textShadowRadius: 10 },
  player: { position: 'absolute', backgroundColor: '#FF47A6', shadowColor: '#FF47A6', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 1, shadowRadius: 15, elevation: 10 },
  orb: { position: 'absolute', backgroundColor: '#00FFFF', shadowColor: '#00FFFF', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 1, shadowRadius: 15, elevation: 10 },
  enemy: { position: 'absolute', width: 30, height: 30, borderRadius: 15, backgroundColor: '#FF0000', shadowColor: '#FF0000', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 1, shadowRadius: 10, elevation: 10 },
});