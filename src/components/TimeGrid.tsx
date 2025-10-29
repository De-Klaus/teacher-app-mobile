import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Colors } from '../constants/colors';
import { GlassCard } from './GlassCard';

interface Lesson {
  id: string;
  title: string;
  student: string;
  startTime: string;
  endTime: string;
  color: string;
}

interface TimeGridProps {
  date: Date;
  lessons: Lesson[];
  onLessonPress?: (lesson: Lesson) => void;
}

export const TimeGrid: React.FC<TimeGridProps> = ({ date, lessons, onLessonPress }) => {
  const hours = Array.from({ length: 24 }, (_, i) => i);
  const currentHour = new Date().getHours();

  // Функция для расчета позиции урока
  const getLessonPosition = (lesson: Lesson) => {
    const [startHour, startMinute] = lesson.startTime.split(':').map(Number);
    const [endHour, endMinute] = lesson.endTime.split(':').map(Number);
    
    const startPos = (startHour + startMinute / 60) * 60; // 60px на час
    const duration = (endHour + endMinute / 60) - (startHour + startMinute / 60);
    const height = duration * 60;
    
    return { top: startPos, height };
  };

  return (
    <ScrollView 
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
    >
      <View style={styles.grid}>
        {/* Временные метки */}
        <View style={styles.timeColumn}>
          {hours.map((hour) => (
            <View key={hour} style={styles.timeSlot}>
              <Text style={styles.timeText}>
                {hour.toString().padStart(2, '0')}:00
              </Text>
            </View>
          ))}
        </View>

        {/* Сетка с уроками */}
        <View style={styles.lessonsColumn}>
          {/* Линии сетки */}
          {hours.map((hour) => (
            <View key={hour} style={styles.gridLine} />
          ))}

          {/* Текущее время (индикатор) */}
          {date.toDateString() === new Date().toDateString() && (
            <View 
              style={[
                styles.currentTimeLine,
                { top: currentHour * 60 + (new Date().getMinutes()) }
              ]}
            >
              <View style={styles.currentTimeDot} />
              <View style={styles.currentTimeLineBar} />
            </View>
          )}

          {/* Уроки */}
          {lessons.map((lesson) => {
            const position = getLessonPosition(lesson);
            return (
              <TouchableOpacity
                key={lesson.id}
                style={[
                  styles.lessonBlock,
                  {
                    top: position.top,
                    height: position.height,
                    backgroundColor: lesson.color + '33',
                    borderLeftColor: lesson.color,
                  },
                ]}
                onPress={() => onLessonPress?.(lesson)}
                activeOpacity={0.7}
              >
                <GlassCard style={styles.lessonContent}>
                  <Text style={styles.lessonTitle} numberOfLines={1}>
                    {lesson.title}
                  </Text>
                  <Text style={styles.lessonStudent} numberOfLines={1}>
                    {lesson.student}
                  </Text>
                  <Text style={styles.lessonTime}>
                    {lesson.startTime} - {lesson.endTime}
                  </Text>
                </GlassCard>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  grid: {
    flexDirection: 'row',
    minHeight: 24 * 60, // 24 часа * 60px
  },
  timeColumn: {
    width: 60,
    paddingRight: 8,
  },
  timeSlot: {
    height: 60,
    justifyContent: 'flex-start',
    paddingTop: 4,
  },
  timeText: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: '500' as any,
  },
  lessonsColumn: {
    flex: 1,
    position: 'relative',
  },
  gridLine: {
    height: 60,
    borderTopWidth: 1,
    borderTopColor: Colors.glassLight + '20',
  },
  currentTimeLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 100,
  },
  currentTimeDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.statusActive,
    marginLeft: -5,
  },
  currentTimeLineBar: {
    flex: 1,
    height: 2,
    backgroundColor: Colors.statusActive,
  },
  lessonBlock: {
    position: 'absolute',
    left: 4,
    right: 4,
    borderLeftWidth: 4,
    borderRadius: 8,
    overflow: 'hidden',
  },
  lessonContent: {
    flex: 1,
    padding: 8,
    justifyContent: 'center',
  },
  lessonTitle: {
    fontSize: 14,
    fontWeight: '600' as any,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  lessonStudent: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  lessonTime: {
    fontSize: 11,
    color: Colors.textSecondary,
    fontWeight: '500' as any,
  },
});

