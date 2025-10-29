import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator, RefreshControl } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { Colors } from '../constants/colors';
import { FuturisticBackground } from '../components/FuturisticBackground';
import { LessonCard } from '../components/LessonCard';
import { NeonButton } from '../components/NeonButton';
import { lessonsAPI, handleAPIError } from '../services/api';
import { Lesson } from '../types';

export const CalendarScreen = () => {
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [allLessons, setAllLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Загрузка данных
  const loadLessons = async () => {
    try {
      setError(null);
      const data = await lessonsAPI.getList({
        page: 0,
        size: 100,
        sort: 'scheduledAt,ASC',
      });
      setAllLessons(data.content);
    } catch (err: any) {
      const errorMessage = handleAPIError(err);
      setError(errorMessage);
      console.error('Error loading lessons:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Загрузка при монтировании
  useEffect(() => {
    loadLessons();
  }, []);

  // Pull to refresh
  const onRefresh = () => {
    setRefreshing(true);
    loadLessons();
  };

  // Фильтруем уроки для выбранной даты
  const lessonsForDate = allLessons.filter(lesson => {
    const lessonDate = new Date(lesson.scheduledAt).toISOString().split('T')[0];
    return lessonDate === selectedDate;
  });

  // Создаем объект с датами для Calendar (отмечаем дни с уроками)
  const markedDates = allLessons.reduce((acc, lesson) => {
    const date = new Date(lesson.scheduledAt).toISOString().split('T')[0];
    if (!acc[date]) {
      acc[date] = { marked: true, dotColor: Colors.primaryIndigo };
    }
    return acc;
  }, {} as any);

  // Добавляем выбранную дату
  markedDates[selectedDate] = {
    ...markedDates[selectedDate],
    selected: true,
    selectedColor: Colors.primaryIndigo,
  };

  // Показываем загрузку
  if (loading) {
    return (
      <View style={styles.container}>
        <FuturisticBackground />
        <View style={styles.centerContent}>
          <ActivityIndicator size="large" color={Colors.primaryIndigo} />
          <Text style={styles.loadingText}>Загрузка календаря...</Text>
        </View>
      </View>
    );
  }

  // Показываем ошибку
  if (error && allLessons.length === 0) {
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
              loadLessons();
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
            <Text style={styles.title}>📅 Календарь</Text>
          </View>

          {/* Календарь */}
          <View style={styles.calendarContainer}>
            <Calendar
              current={selectedDate}
              onDayPress={(day) => setSelectedDate(day.dateString)}
              markedDates={markedDates}
              theme={{
                calendarBackground: Colors.glassBg,
                textSectionTitleColor: Colors.textSecondary,
                selectedDayBackgroundColor: Colors.primaryIndigo,
                selectedDayTextColor: Colors.textPrimary,
                todayTextColor: Colors.secondaryGreen,
                dayTextColor: Colors.textPrimary,
                textDisabledColor: Colors.textSecondary + '40',
                dotColor: Colors.primaryIndigo,
                selectedDotColor: Colors.textPrimary,
                arrowColor: Colors.primaryIndigo,
                monthTextColor: Colors.textPrimary,
                indicatorColor: Colors.primaryIndigo,
                textDayFontSize: 16,
                textMonthFontSize: 18,
                textDayHeaderFontSize: 14,
              }}
              style={styles.calendar}
            />
          </View>

          {/* Уроки на выбранную дату */}
          <View style={styles.lessonsSection}>
            <Text style={styles.sectionTitle}>
              Уроки на {new Date(selectedDate).toLocaleDateString('ru-RU')}
            </Text>

            {lessonsForDate.length > 0 ? (
              lessonsForDate.map(lesson => (
                <LessonCard
                  key={lesson.id}
                  lesson={lesson}
                  onPress={() => console.log('Открыть урок:', lesson.id)}
                />
              ))
            ) : (
              <View style={styles.emptyState}>
                <Text style={styles.emptyText}>📅</Text>
                <Text style={styles.emptyTitle}>Нет уроков</Text>
                <Text style={styles.emptySubtitle}>
                  На эту дату уроки не запланированы
                </Text>
              </View>
            )}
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
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  calendarContainer: {
    backgroundColor: Colors.glassBg,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 24,
  },
  calendar: {
    borderRadius: 16,
  },
  lessonsSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 16,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    backgroundColor: Colors.glassBg,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
    borderRadius: 16,
  },
  emptyText: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  emptySubtitle: {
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
