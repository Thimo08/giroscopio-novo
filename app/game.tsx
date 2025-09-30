import React, { useState, useEffect, useCallback } from 'react';
import { StyleSheet, View, Dimensions, Text } from 'react-native';
import { Accelerometer, AccelerometerMeasurement } from 'expo-sensors';
import { useRouter } from 'expo-router';

const { width, height } = Dimensions.get('window');
const PLAYER_SIZE = 50;
const INITIAL_ORB_SIZE = 30;
const INITIAL_TIME = 30;

interface Position {
  x: number;
  y: number;
}

const generateRandomPosition = (size: number): Position => ({
  x: Math.random() * (width - size),
  y: Math.random() * (height - size),
});

export default function GameScreen() {
  const [playerPosition, setPlayerPosition] = useState<Position>({ x: width / 2, y: height / 2 });
  const [orbPosition, setOrbPosition] = useState<Position>(generateRandomPosition(INITIAL_ORB_SIZE));
  const [orbSize, setOrbSize] = useState<number>(INITIAL_ORB_SIZE);
  const [score, setScore] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(INITIAL_TIME);
  const router = useRouter();

  useEffect(() => {
    Accelerometer.setUpdateInterval(16);
    const subscription = Accelerometer.addListener(({ x, y }: AccelerometerMeasurement) => {
      setPlayerPosition((prev: Position) => {
        let newX = prev.x - x * 10;
        let newY = prev.y + y * 10;

        newX = Math.max(0, Math.min(newX, width - PLAYER_SIZE));
        newY = Math.max(0, Math.min(newY, height - PLAYER_SIZE));

        return { x: newX, y: newY };
      });
    });
    return () => subscription.remove();
  }, []);

  const handleCollision = useCallback(() => {
    setScore((prev: number) => prev + 1);
    const newSize = Math.max(10, INITIAL_ORB_SIZE - score * 1.5);
    setOrbSize(newSize);
    setOrbPosition(generateRandomPosition(newSize));
    setTimeLeft((prev: number) => prev + 1);
  }, [score]);

  useEffect(() => {
    const checkCollision = () => {
      const playerCenterX = playerPosition.x + PLAYER_SIZE / 2;
      const playerCenterY = playerPosition.y + PLAYER_SIZE / 2;
      const orbCenterX = orbPosition.x + orbSize / 2;
      const orbCenterY = orbPosition.y + orbSize / 2;
      const dx = playerCenterX - orbCenterX;
      const dy = playerCenterY - orbCenterY;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < PLAYER_SIZE / 2 + orbSize / 2) {
        handleCollision();
      }
    };
    checkCollision();
  }, [playerPosition, orbPosition, orbSize, handleCollision]);

  useEffect(() => {
    if (timeLeft <= 0) {
      router.replace({ pathname: '/gameover', params: { score: score.toString() } });
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((prev: number) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, router, score]);

  return (
    <View style={styles.container}>
      <Text style={styles.scoreText}>Pontos: {score}</Text>
      <Text style={styles.timerText}>Tempo: {timeLeft}</Text>
      <View style={[styles.orb, { left: orbPosition.x, top: orbPosition.y, width: orbSize, height: orbSize, borderRadius: orbSize / 2 }]} />
      <View style={[styles.player, { left: playerPosition.x, top: playerPosition.y }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#2c3e50' },
  scoreText: { position: 'absolute', top: 50, left: 20, fontSize: 24, color: '#fff' },
  timerText: { position: 'absolute', top: 50, right: 20, fontSize: 24, color: '#fff' },
  player: { position: 'absolute', width: PLAYER_SIZE, height: PLAYER_SIZE, borderRadius: PLAYER_SIZE / 2, backgroundColor: 'coral' },
  orb: { position: 'absolute', backgroundColor: '#3498db', borderWidth: 2, borderColor: '#fff' },
});