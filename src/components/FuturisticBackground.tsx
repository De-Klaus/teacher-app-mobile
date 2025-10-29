import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Dimensions, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../constants/colors';

const { width, height } = Dimensions.get('window');

export const FuturisticBackground: React.FC = () => {
  // Анимации для плавающих капель
  const blob1Anim = useRef(new Animated.ValueXY({ x: -80, y: -60 })).current;
  const blob2Anim = useRef(new Animated.ValueXY({ x: width - 120, y: height - 200 })).current;
  const blob3Anim = useRef(new Animated.ValueXY({ x: width - 150, y: 100 })).current;

  useEffect(() => {
    // Анимация первой капли
    Animated.loop(
      Animated.sequence([
        Animated.timing(blob1Anim, {
          toValue: { x: -60, y: -40 },
          duration: 10000,
          useNativeDriver: true,
        }),
        Animated.timing(blob1Anim, {
          toValue: { x: -80, y: -60 },
          duration: 10000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Анимация второй капли
    Animated.loop(
      Animated.sequence([
        Animated.timing(blob2Anim, {
          toValue: { x: width - 140, y: height - 220 },
          duration: 12000,
          useNativeDriver: true,
        }),
        Animated.timing(blob2Anim, {
          toValue: { x: width - 120, y: height - 200 },
          duration: 12000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Анимация третьей капли
    Animated.loop(
      Animated.sequence([
        Animated.timing(blob3Anim, {
          toValue: { x: width - 130, y: 120 },
          duration: 14000,
          useNativeDriver: true,
        }),
        Animated.timing(blob3Anim, {
          toValue: { x: width - 150, y: 100 },
          duration: 14000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <View style={styles.container}>
      {/* Основной градиент */}
      <LinearGradient
        colors={['#0f1021', '#1a1c3c', '#0b1026']}
        locations={[0, 0.4, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      />
      
      {/* Плавающие капли с анимацией */}
      <Animated.View
        style={[
          styles.blob,
          styles.blob1,
          {
            transform: [
              { translateX: blob1Anim.x },
              { translateY: blob1Anim.y },
            ],
          },
        ]}
      >
        <LinearGradient
          colors={[Colors.primaryIndigo + '88', Colors.primaryIndigo + '00']}
          style={styles.blobGradient}
        />
      </Animated.View>

      <Animated.View
        style={[
          styles.blob,
          styles.blob2,
          {
            transform: [
              { translateX: blob2Anim.x },
              { translateY: blob2Anim.y },
            ],
          },
        ]}
      >
        <LinearGradient
          colors={[Colors.secondaryGreen + '88', Colors.secondaryGreen + '00']}
          style={styles.blobGradient}
        />
      </Animated.View>

      <Animated.View
        style={[
          styles.blob,
          styles.blob3,
          {
            transform: [
              { translateX: blob3Anim.x },
              { translateY: blob3Anim.y },
            ],
          },
        ]}
      >
        <LinearGradient
          colors={[Colors.accentPurple + '88', Colors.accentPurple + '00']}
          style={styles.blobGradient}
        />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  gradient: {
    flex: 1,
  },
  blob: {
    position: 'absolute',
    width: 420,
    height: 420,
    borderRadius: 210,
  },
  blobGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 210,
  },
  blob1: {
    opacity: 0.6,
  },
  blob2: {
    opacity: 0.6,
  },
  blob3: {
    opacity: 0.6,
  },
});
