import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '../constants/colors';

interface LessonBlock {
  id: string;
  date: string;
}

interface MonthGridProps {
  year: number;
  month: number;
  lessons: LessonBlock[];
  onDayPress: (date: Date) => void;
  onWeekPress?: (date: Date) => void;
}

export const MonthGrid: React.FC<MonthGridProps> = ({ 
  year, 
  month, 
  lessons,
  onDayPress,
  onWeekPress 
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

  // Получить количество уроков в дне
  const getLessonsForDay = (day: number) => {
    const dateStr = new Date(year, month, day).toISOString().split('T')[0];
    return lessons.filter(l => l.date === dateStr).length;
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
          const lessonsCount = getLessonsForDay(day);
          const hasLessons = lessonsCount > 0;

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
                
                {/* Точки для уроков */}
                {hasLessons && (
                  <View style={styles.dotsContainer}>
                    {Array.from({ length: Math.min(lessonsCount, 3) }).map((_, i) => (
                      <View
                        key={i}
                        style={[
                          styles.dot,
                          isToday && styles.dotToday
                        ]}
                      />
                    ))}
                    {lessonsCount > 3 && (
                      <Text style={[styles.moreText, isToday && styles.moreTextToday]}>
                        +{lessonsCount - 3}
                      </Text>
                    )}
                  </View>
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
    aspectRatio: 1,
    padding: 4,
  },
  dayContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
  },
  dayContentToday: {
    backgroundColor: Colors.primaryIndigo + '40',
    borderWidth: 2,
    borderColor: Colors.primaryIndigo,
  },
  dayNumber: {
    fontSize: 16,
    fontWeight: '600' as any,
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  dayNumberToday: {
    fontSize: 18,
    fontWeight: '800' as any,
    color: Colors.primaryIndigo,
  },

  // Точки уроков
  dotsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.primaryIndigo,
  },
  dotToday: {
    backgroundColor: Colors.primaryIndigo,
  },
  moreText: {
    fontSize: 9,
    fontWeight: '700' as any,
    color: Colors.primaryIndigo,
    marginLeft: 2,
  },
  moreTextToday: {
    color: Colors.primaryIndigo,
  },
});

