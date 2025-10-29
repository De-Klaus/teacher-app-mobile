import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../constants/colors';

const { width, height } = Dimensions.get('window');

export const FuturisticBackground: React.FC = () => {
  const blob1 = useRef(new Animated.ValueXY({ x: -80, y: -60 })).current;
  const blob2 = useRef(new Animated.ValueXY({ x: width - 150, y: height - 200 })).current;
  const blob3 = useRef(new Animated.ValueXY({ x: width / 2, y: height / 3 })).current;

  useEffect(() => {
    const animateBlob = (blob: Animated.ValueXY, duration: number, range: number) => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(blob, {
            toValue: {
              x: blob.x._value + range,
              y: blob.y._value + range / 2,
            },
            duration: duration,
            useNativeDriver: true,
          }),
          Animated.timing(blob, {
            toValue: {
              x: blob.x._value,
              y: blob.y._value,
            },
            duration: duration,
            useNativeDriver: true,
          }),
        ])
      ).start();
    };

    animateBlob(blob1, 10000, 30);
    animateBlob(blob2, 12000, 40);
    animateBlob(blob3, 14000, 35);
  }, []);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={Colors.gradients.background}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {/* Blob 1 - Indigo */}
        <Animated.View
          style={[
            styles.blob,
            {
              backgroundColor: Colors.primaryIndigo + '59', // 35% opacity
              transform: [
                { translateX: blob1.x },
                { translateY: blob1.y },
              ],
            },
          ]}
        />

        {/* Blob 2 - Green */}
        <Animated.View
          style={[
            styles.blob,
            {
              backgroundColor: Colors.secondaryGreen + '59',
              transform: [
                { translateX: blob2.x },
                { translateY: blob2.y },
              ],
            },
          ]}
        />

        {/* Blob 3 - Purple */}
        <Animated.View
          style={[
            styles.blob,
            {
              backgroundColor: Colors.accentPurple + '59',
              transform: [
                { translateX: blob3.x },
                { translateY: blob3.y },
              ],
            },
          ]}
        />
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
  },
  gradient: {
    flex: 1,
  },
  blob: {
    position: 'absolute',
    width: 420,
    height: 420,
    borderRadius: 210,
    opacity: 0.35,
  },
});

