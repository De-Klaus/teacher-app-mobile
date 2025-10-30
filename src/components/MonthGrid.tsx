import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Colors } from '../constants/colors';

interface LessonBlock {
  id: string;
  date: string;
  title?: string;
  startTime?: string;
  student?: string;
  color?: string;
}

interface MonthGridProps {
  year: number;
  month: number;
  lessons: LessonBlock[];
  onDayPress: (date: Date) => void;
  onWeekPress?: (date: Date) => void;
  onLessonPress?: (lesson: LessonBlock) => void;
}

export const MonthGrid: React.FC<MonthGridProps> = ({ 
  year, 
  month, 
  lessons,
  onDayPress,
  onWeekPress,
  onLessonPress 
}) => {
  const weekDays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
  
  // Получить количество дней в месяце
  const getDaysInMonth = (y: number, m: number) => {
    return new Date(y, m + 1, 0).getDate();
  };

  // Получить день недели первого дня месяца (0 = Вс, 1 = Пн, ..., 6 = Сб)
  const getFirstDayOfMonth = (y: number, m: number) => {
    const day = new Date(y, m, 1).getDay();
    return day === 0 ? 6 : day - 1; // Преобразуем к Пн = 0
  };

  // Получить уроки для дня
  const getLessonsForDay = (day: number) => {
    const dateStr = new Date(year, month, day).toISOString().split('T')[0];
    return lessons.filter(l => l.date === dateStr);
  };

  const daysInMonth = getDaysInMonth(year, month);
  const firstDayOfWeek = getFirstDayOfMonth(year, month);
  
  // Создаем массив дней с пустыми ячейками в начале
  const days: (number | null)[] = [];
  for (let i = 0; i < firstDayOfWeek; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];

  return (
    <View style={styles.container}>
      {/* Заголовки дней недели */}
      <View style={styles.weekRow}>
        {weekDays.map((day, index) => (
          <View key={index} style={styles.weekDayCell}>
            <Text style={styles.weekDayText}>{day}</Text>
          </View>
        ))}
      </View>

      {/* Сетка дней */}
      <View style={styles.grid}>
        {days.map((day, index) => {
          if (day === null) {
            return <View key={`empty-${index}`} style={styles.dayCell} />;
          }

          const date = new Date(year, month, day);
          const dateStr = date.toISOString().split('T')[0];
          const isToday = dateStr === todayStr;
          const dayLessons = getLessonsForDay(day);
          const hasLessons = dayLessons.length > 0;
          const maxVisibleLessons = 2;
          const visibleLessons = dayLessons.slice(0, maxVisibleLessons);
          const hiddenCount = Math.max(0, dayLessons.length - maxVisibleLessons);

          return (
            <TouchableOpacity
              key={day}
              style={styles.dayCell}
              onPress={() => onWeekPress ? onWeekPress(date) : onDayPress(date)}
              activeOpacity={0.7}
            >
              <View style={[styles.dayContent, isToday && styles.dayContentToday]}>
                <Text style={[styles.dayNumber, isToday && styles.dayNumberToday]}>
                  {day}
                </Text>
                
                {/* Уроки как события */}
                {hasLessons && (
                  <ScrollView 
                    style={styles.lessonsContainer}
                    showsVerticalScrollIndicator={false}
                    nestedScrollEnabled={true}
                  >
                    {visibleLessons.map((lesson, i) => (
                      <TouchableOpacity
                        key={lesson.id}
                        style={[
                          styles.lessonEvent,
                          { backgroundColor: lesson.color || Colors.primaryIndigo }
                        ]}
                        onPress={(e) => {
                          e.stopPropagation();
                          if (onLessonPress) onLessonPress(lesson);
                        }}
                        activeOpacity={0.8}
                      >
                        <Text 
                          style={styles.lessonTime} 
                          numberOfLines={1}
                        >
                          {lesson.startTime?.substring(0, 5) || ''}
                        </Text>
                        <Text 
                          style={styles.lessonTitle} 
                          numberOfLines={1}
                        >
                          {lesson.student || lesson.title || 'Урок'}
                        </Text>
                      </TouchableOpacity>
                    ))}
                    
                    {hiddenCount > 0 && (
                      <View style={styles.moreEventsContainer}>
                        <Text style={styles.moreEventsText}>
                          +{hiddenCount}
                        </Text>
                      </View>
                    )}
                  </ScrollView>
                )}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  
  // Заголовки
  weekRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  weekDayCell: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
  weekDayText: {
    fontSize: 12,
    fontWeight: '700' as any,
    color: Colors.textSecondary,
    textTransform: 'uppercase',
  },

  // Сетка
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: '14.28%', // 100% / 7 дней
    height: 100,
    padding: 2,
  },
  dayContent: {
    flex: 1,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    padding: 4,
  },
  dayContentToday: {
    backgroundColor: Colors.primaryIndigo + '20',
    borderWidth: 1,
    borderColor: Colors.primaryIndigo,
  },
  dayNumber: {
    fontSize: 14,
    fontWeight: '600' as any,
    color: Colors.textPrimary,
    marginBottom: 2,
    textAlign: 'center',
  },
  dayNumberToday: {
    fontSize: 16,
    fontWeight: '800' as any,
    color: Colors.primaryIndigo,
  },

  // Уроки как события
  lessonsContainer: {
    flex: 1,
    width: '100%',
  },
  lessonEvent: {
    paddingHorizontal: 3,
    paddingVertical: 2,
    borderRadius: 4,
    marginBottom: 2,
  },
  lessonTime: {
    fontSize: 8,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
    opacity: 0.9,
  },
  lessonTitle: {
    fontSize: 9,
    fontWeight: '600' as any,
    color: Colors.textPrimary,
    opacity: 0.8,
  },
  moreEventsContainer: {
    paddingVertical: 2,
    alignItems: 'center',
  },
  moreEventsText: {
    fontSize: 9,
    fontWeight: '700' as any,
    color: Colors.textSecondary,
  },
});

