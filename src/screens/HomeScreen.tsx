import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Colors } from '../constants/colors';
import { FuturisticBackground } from '../components/FuturisticBackground';
import { StatCard } from '../components/StatCard';
import { LessonCard } from '../components/LessonCard';
import { mockLessons } from '../utils/mockData';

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

        {/* Ближайшие уроки */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ближайшие уроки</Text>
          <Text style={styles.sectionSubtitle}>На сегодня запланировано {(mockLessons || []).slice(0, 3).length} урока</Text>
        </View>

        {(mockLessons || []).slice(0, 3).map(lesson => (
          <LessonCard
            key={lesson.id}
            lesson={lesson}
            onPress={() => console.log('Открыть урок:', lesson.id)}
          />
        ))}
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
  section: {
    marginTop: 32,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
});
