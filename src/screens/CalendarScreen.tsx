import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Colors } from '../constants/colors';
import { FuturisticBackground } from '../components/FuturisticBackground';
import { GlassCard } from '../components/GlassCard';
import { LessonCard } from '../components/LessonCard';
import { mockLessons } from '../utils/mockData';
import { format } from 'date-fns';

export const CalendarScreen = () => {
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));

  // Фильтруем уроки по выбранной дате
  const lessonsForDate = (mockLessons || []).filter(lesson => {
    const lessonDate = format(new Date(lesson.scheduledAt), 'yyyy-MM-dd');
    return lessonDate === selectedDate;
  });

  // Генерируем дни текущего месяца
  const generateCalendarDays = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const days = [];
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const dateStr = format(date, 'yyyy-MM-dd');
      const hasLessons = (mockLessons || []).some(lesson =>
        format(new Date(lesson.scheduledAt), 'yyyy-MM-dd') === dateStr
      );

      days.push({
        day,
        date: dateStr,
        isToday: dateStr === format(new Date(), 'yyyy-MM-dd'),
        hasLessons,
      });
    }
    return days;
  };

  const calendarDays = generateCalendarDays();

  return (
    <View style={styles.container}>
      <FuturisticBackground />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        {/* Заголовок */}
        <Text style={styles.title}>Календарь</Text>
        <Text style={styles.subtitle}>{format(new Date(), 'MMMM yyyy', { locale: undefined })}</Text>

        {/* Простой календарь */}
        <GlassCard style={styles.calendarCard}>
          <View style={styles.calendar}>
            {calendarDays.map(({ day, date, isToday, hasLessons }) => (
              <View
                key={day}
                style={[
                  styles.dayCell,
                  isToday && styles.todayCell,
                  selectedDate === date && styles.selectedCell,
                ]}
                onTouchEnd={() => setSelectedDate(date)}
              >
                <Text
                  style={[
                    styles.dayText,
                    (isToday || selectedDate === date) && styles.dayTextActive,
                  ]}
                >
                  {day}
                </Text>
                {hasLessons && <View style={styles.dot} />}
              </View>
            ))}
          </View>
        </GlassCard>

        {/* Уроки на выбранную дату */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Уроки на {format(new Date(selectedDate), 'dd MMMM')}
          </Text>
          <Text style={styles.sectionSubtitle}>
            {lessonsForDate.length > 0
              ? `Запланировано ${lessonsForDate.length} ${lessonsForDate.length === 1 ? 'урок' : 'урока'}`
              : 'Нет запланированных уроков'}
          </Text>
        </View>

        {lessonsForDate.length > 0 ? (
          lessonsForDate.map(lesson => (
            <LessonCard
              key={lesson.id}
              lesson={lesson}
              onPress={() => console.log('Открыть урок:', lesson.id)}
            />
          ))
        ) : (
          <GlassCard style={styles.emptyCard}>
            <Text style={styles.emptyText}>📅</Text>
            <Text style={styles.emptyTitle}>Нет уроков</Text>
            <Text style={styles.emptySubtitle}>
              На эту дату уроки не запланированы
            </Text>
          </GlassCard>
        )}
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
    textTransform: 'capitalize',
  },
  calendarCard: {
    padding: 16,
    marginBottom: 24,
  },
  calendar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  dayCell: {
    width: '13%',
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    borderRadius: 8,
  },
  todayCell: {
    backgroundColor: Colors.primaryIndigo + '33',
  },
  selectedCell: {
    backgroundColor: Colors.primaryIndigo,
  },
  dayText: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '600' as any,
  },
  dayTextActive: {
    color: Colors.textPrimary,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.secondaryGreen,
    marginTop: 2,
  },
  section: {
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
  emptyCard: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
});
