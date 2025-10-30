import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Colors } from '../constants/colors';

interface LessonBlock {
  id: string;
  title: string;
  student: string;
  startTime: string;
  endTime: string;
  color: string;
  date: string;
}

interface WeekGridProps {
  weekDates: Date[];
  lessons: LessonBlock[];
  onLessonPress: (lesson: LessonBlock) => void;
  onTimeSlotPress?: (date: Date, hour: number) => void;
  onDayPress?: (date: Date) => void;
}

export const WeekGrid: React.FC<WeekGridProps> = ({ 
  weekDates, 
  lessons, 
  onLessonPress,
  onTimeSlotPress,
  onDayPress 
}) => {
  const hours = Array.from({ length: 24 }, (_, i) => i);
  
  const getCurrentTimePosition = () => {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    return (hours + minutes / 60) * 50; // 50px per hour
  };

  const getLessonPosition = (lesson: LessonBlock) => {
    const [startHour, startMin] = lesson.startTime.split(':').map(Number);
    const [endHour, endMin] = lesson.endTime.split(':').map(Number);
    
    const top = (startHour + startMin / 60) * 50; // 50px per hour
    const duration = (endHour + endMin / 60) - (startHour + startMin / 60);
    const height = duration * 50 - 2;
    
    return { top, height };
  };

  const getLessonsForDay = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    return lessons.filter(lesson => lesson.date === dateStr);
  };

  const getDayLabel = (date: Date) => {
    const today = new Date().toISOString().split('T')[0];
    const dateStr = date.toISOString().split('T')[0];
    
    if (dateStr === today) return 'Сегодня';
    
    return date.toLocaleDateString('ru-RU', { weekday: 'short' });
  };

  const currentTimePosition = getCurrentTimePosition();
  const today = new Date().toISOString().split('T')[0];

  return (
    <View style={styles.container}>
      {/* Заголовки дней */}
      <View style={styles.header}>
        <View style={styles.timeColumn} />
        <View style={styles.daysHeader}>
          {weekDates.map((date, index) => {
            const dateStr = date.toISOString().split('T')[0];
            const isToday = dateStr === today;
            
            return (
              <TouchableOpacity
                key={index} 
                style={[
                  styles.dayHeader,
                  isToday && styles.dayHeaderToday
                ]}
                onPress={() => onDayPress && onDayPress(date)}
                activeOpacity={0.7}
              >
                <Text style={[styles.dayLabel, isToday && styles.dayLabelToday]}>
                  {date.toLocaleDateString('ru-RU', { weekday: 'short' }).slice(0, 2)}
                </Text>
                <Text style={[styles.dayNumber, isToday && styles.dayNumberToday]}>
                  {date.getDate()}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Сетка с уроками */}
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.grid}>
          {/* Временная шкала */}
          <View style={styles.timeColumn}>
            {hours.map(hour => (
              <View key={hour} style={styles.timeCell}>
                <Text style={styles.timeText}>
                  {hour.toString().padStart(2, '0')}:00
                </Text>
              </View>
            ))}
          </View>

          {/* Колонки дней */}
          <View style={styles.daysContainer}>
            {weekDates.map((date, dayIndex) => {
                const dayLessons = getLessonsForDay(date);
                const dateStr = date.toISOString().split('T')[0];
                const isToday = dateStr === today;
                
                return (
                  <View key={dayIndex} style={styles.dayColumn}>
                    {/* Фон часов */}
                    {hours.map(hour => (
                      <TouchableOpacity
                        key={hour}
                        style={[
                          styles.hourCell,
                          isToday && styles.hourCellToday
                        ]}
                        onPress={() => onTimeSlotPress && onTimeSlotPress(date, hour)}
                        activeOpacity={0.7}
                      >
                        <View style={styles.hourLine} />
                      </TouchableOpacity>
                    ))}

                    {/* Уроки */}
                    <View style={styles.lessonsContainer}>
                      {dayLessons.map(lesson => {
                        const { top, height } = getLessonPosition(lesson);
                        
                        return (
                          <TouchableOpacity
                            key={lesson.id}
                            style={[
                              styles.lessonBlock,
                              {
                                top,
                                height,
                                backgroundColor: lesson.color + '40',
                                borderLeftColor: lesson.color,
                              },
                            ]}
                            onPress={() => onLessonPress(lesson)}
                            activeOpacity={0.8}
                          >
                            <Text style={styles.lessonTime} numberOfLines={1}>
                              {lesson.startTime}
                            </Text>
                            <Text style={styles.lessonTitle} numberOfLines={2}>
                              {lesson.title}
                            </Text>
                            <Text style={styles.lessonStudent} numberOfLines={1}>
                              {lesson.student}
                            </Text>
                          </TouchableOpacity>
                        );
                      })}
                    </View>

                    {/* Текущее время (только для сегодня) */}
                    {isToday && (
                      <View style={[styles.currentTimeLine, { top: currentTimePosition }]}>
                        <View style={styles.currentTimeDot} />
                        <View style={styles.currentTimeBar} />
                      </View>
                    )}
                  </View>
                );
              })}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  
  // Заголовок
  header: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
    backgroundColor: Colors.bgDark2,
  },
  timeColumn: {
    width: 40,
  },
  daysHeader: {
    flex: 1,
    flexDirection: 'row',
  },
  dayHeader: {
    flex: 1,
    paddingVertical: 6,
    paddingHorizontal: 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderLeftWidth: 1,
    borderLeftColor: 'rgba(255, 255, 255, 0.05)',
  },
  dayHeaderToday: {
    backgroundColor: Colors.primaryIndigo + '20',
  },
  dayLabel: {
    fontSize: 9,
    fontWeight: '600' as any,
    color: Colors.textSecondary,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  dayLabelToday: {
    color: Colors.primaryIndigo,
  },
  dayNumber: {
    fontSize: 16,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
  },
  dayNumberToday: {
    color: Colors.primaryIndigo,
  },

  // Сетка
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  grid: {
    flexDirection: 'row',
  },
  timeCell: {
    height: 50,
    paddingRight: 4,
    justifyContent: 'flex-start',
    paddingTop: 2,
  },
  timeText: {
    fontSize: 9,
    color: Colors.textSecondary,
    fontWeight: '600' as any,
    textAlign: 'right',
  },
  daysContainer: {
    flex: 1,
    flexDirection: 'row',
  },
  dayColumn: {
    flex: 1,
    position: 'relative',
  },
  hourCell: {
    height: 50,
    borderLeftWidth: 1,
    borderLeftColor: 'rgba(255, 255, 255, 0.05)',
    position: 'relative',
  },
  hourCellToday: {
    backgroundColor: 'rgba(99, 102, 241, 0.03)',
  },
  hourLine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },

  // Уроки
  lessonsContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  lessonBlock: {
    position: 'absolute',
    left: 2,
    right: 2,
    padding: 6,
    borderLeftWidth: 3,
    borderRadius: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  lessonTime: {
    fontSize: 9,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  lessonTitle: {
    fontSize: 11,
    fontWeight: '600' as any,
    color: Colors.textPrimary,
    marginBottom: 2,
    lineHeight: 14,
  },
  lessonStudent: {
    fontSize: 9,
    color: Colors.textSecondary,
  },

  // Текущее время
  currentTimeLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 100,
  },
  currentTimeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.statusCancelled,
    marginLeft: -4,
  },
  currentTimeBar: {
    flex: 1,
    height: 2,
    backgroundColor: Colors.statusCancelled,
  },
});

