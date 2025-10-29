import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator, RefreshControl } from 'react-native';
import { Colors } from '../constants/colors';
import { FuturisticBackground } from '../components/FuturisticBackground';
import { StatCard } from '../components/StatCard';
import { LessonCard } from '../components/LessonCard';
import { NeonButton } from '../components/NeonButton';
import { dashboardAPI, lessonsAPI, handleAPIError } from '../services/api';
import { Lesson, DashboardStats } from '../types';

export const HomeScreen = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [upcomingLessons, setUpcomingLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Загрузка данных
  const loadData = async () => {
    try {
      setError(null);

      // Загружаем статистику
      const statsData = await dashboardAPI.getStats();
      setStats(statsData);

      // Загружаем уроки
      const lessonsData = await lessonsAPI.getList({
        page: 0,
        size: 100,
        sort: 'scheduledAt,ASC',
      });

      // Фильтруем только предстоящие уроки
      const upcoming = lessonsData.content
        .filter(lesson => lesson.status === 'SCHEDULED')
        .slice(0, 3);

      setUpcomingLessons(upcoming);
    } catch (err: any) {
      const errorMessage = handleAPIError(err);
      setError(errorMessage);
      console.error('Error loading data:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Загрузка при монтировании
  useEffect(() => {
    loadData();
  }, []);

  // Pull to refresh
  const onRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  // Показываем загрузку
  if (loading) {
    return (
      <View style={styles.container}>
        <FuturisticBackground />
        <View style={styles.centerContent}>
          <ActivityIndicator size="large" color={Colors.primaryIndigo} />
          <Text style={styles.loadingText}>Загрузка данных...</Text>
        </View>
      </View>
    );
  }

  // Показываем ошибку
  if (error && !stats) {
    return (
      <View style={styles.container}>
        <FuturisticBackground />
        <View style={styles.centerContent}>
          <Text style={styles.errorIcon}>⚠️</Text>
          <Text style={styles.errorTitle}>Ошибка загрузки</Text>
          <Text style={styles.errorText}>{error}</Text>
          <NeonButton
            title="Повторить"
            onPress={() => {
              setLoading(true);
              loadData();
            }}
            style={styles.retryButton}
          />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FuturisticBackground />

      <View style={styles.content}>
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={Colors.primaryIndigo}
            />
          }
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.greeting}>Добро пожаловать! 👋</Text>
            <Text style={styles.date}>TeacherApp</Text>
          </View>

          {/* Stats Grid */}
          {stats && (
            <View style={styles.statsGrid}>
              <View style={styles.statsRow}>
                <StatCard
                  title="Всего уроков"
                  value={stats.totalLessons}
                  icon="book-outline"
                  gradientColors={[Colors.primaryIndigo, Colors.accentPurple]}
                />
                <StatCard
                  title="Завершено"
                  value={stats.completedLessons}
                  icon="checkmark-circle-outline"
                  gradientColors={[Colors.secondaryGreen, Colors.secondaryLightGreen]}
                />
              </View>
              <View style={styles.statsRow}>
                <StatCard
                  title="Учеников"
                  value={stats.activeStudents}
                  icon="people-outline"
                  gradientColors={[Colors.accentBlue, Colors.primaryIndigo]}
                />
                <StatCard
                  title="Заработано"
                  value={`${(stats.totalEarnings / 1000).toFixed(0)}K ₽`}
                  icon="cash-outline"
                  gradientColors={[Colors.secondaryGreen, Colors.secondaryDarkGreen]}
                />
              </View>
            </View>
          )}

          {/* Кнопки быстрых действий */}
          <View style={styles.actionsSection}>
            <NeonButton
              title="➕ Создать урок"
              onPress={() => console.log('Создать урок')}
              style={styles.actionButton}
            />
            <NeonButton
              title="👤 Добавить ученика"
              onPress={() => console.log('Добавить ученика')}
              variant="outline"
              style={styles.actionButton}
            />
          </View>

          {/* Предстоящие уроки */}
          {upcomingLessons.length > 0 && (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>📚 Предстоящие уроки</Text>
                <Text style={styles.sectionCount}>{upcomingLessons.length}</Text>
              </View>

              {upcomingLessons.map(lesson => (
                <LessonCard
                  key={lesson.id}
                  lesson={lesson}
                  onPress={() => {
                    console.log('Открыть урок:', lesson.id);
                  }}
                />
              ))}
            </View>
          )}

          {/* Success Message */}
          <View style={styles.successBox}>
            <Text style={styles.successText}>✅ Подключено к API!</Text>
            <Text style={styles.successSubtext}>
              {stats ? `Загружено ${upcomingLessons.length} предстоящих урока` : 'Данные загружаются...'}
            </Text>
          </View>
        </ScrollView>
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
    paddingTop: 50,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 24,
  },
  greeting: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  date: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  statsGrid: {
    marginBottom: 24,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  actionsSection: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  actionButton: {
    flex: 1,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  sectionCount: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textSecondary,
    backgroundColor: Colors.glassBg,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  successBox: {
    backgroundColor: Colors.glassBg,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  successText: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.secondaryGreen,
    marginBottom: 8,
  },
  successSubtext: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: Colors.textSecondary,
  },
  errorIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  errorText: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: 24,
  },
  retryButton: {
    paddingHorizontal: 40,
  },
});
