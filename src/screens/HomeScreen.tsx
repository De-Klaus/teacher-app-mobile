import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Colors } from '../constants/colors';
import { FuturisticBackground } from '../components/FuturisticBackground';
import { StatCard } from '../components/StatCard';

export const HomeScreen = () => {
  return (
    <View style={styles.container}>
      <FuturisticBackground />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        {/* Заголовок */}
        <Text style={styles.title}>Панель управления</Text>
        <Text style={styles.subtitle}>Добро пожаловать! 👋</Text>

        {/* Статистика */}
        <View style={styles.statsGrid}>
          <StatCard
            icon="calendar"
            title="Уроков сегодня"
            value="5"
            color={Colors.primaryIndigo}
          />
          <StatCard
            icon="checkmark-circle"
            title="Завершено"
            value="12"
            color={Colors.statusCompleted}
          />
          <StatCard
            icon="people"
            title="Студентов"
            value="24"
            color={Colors.secondaryGreen}
          />
          <StatCard
            icon="cash"
            title="Доход"
            value="₽15,600"
            color={Colors.accentPurple}
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingTop: 60,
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
    marginBottom: 24,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -8,
  },
});
