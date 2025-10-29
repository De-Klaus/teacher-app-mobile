import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../constants/colors';
import { FuturisticBackground } from '../components/FuturisticBackground';

export const StudentsScreen = () => {
  return (
    <View style={styles.container}>
      <FuturisticBackground />
      <View style={styles.content}>
        <Text style={styles.title}>Студенты</Text>
        <Text style={styles.subtitle}>Скоро здесь будет список студентов</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
});
