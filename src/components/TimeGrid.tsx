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
}

interface TimeGridProps {
  date: Date;
  lessons: LessonBlock[];
  onLessonPress: (lesson: LessonBlock) => void;
  onTimeSlotPress?: (hour: number) => void;
}

export const TimeGrid: React.FC<TimeGridProps> = ({ 
  date, 
  lessons, 
  onLessonPress,
  onTimeSlotPress 
}) => {
  const hours = Array.from({ length: 24 }, (_, i) => i);
  
  const getCurrentTimePosition = () => {
    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];
    const dateStr = date.toISOString().split('T')[0];
    
    if (todayStr !== dateStr) return null;
    
    const hours = now.getHours();
    const minutes = now.getMinutes();
    return (hours + minutes / 60) * 80; // 80px per hour
  };

  const getLessonPosition = (lesson: LessonBlock) => {
    const [startHour, startMin] = lesson.startTime.split(':').map(Number);
    const [endHour, endMin] = lesson.endTime.split(':').map(Number);
    
    const top = (startHour + startMin / 60) * 80;
    const duration = (endHour + endMin / 60) - (startHour + startMin / 60);
    const height = duration * 80 - 2;
    
    return { top, height };
  };

  const currentTimePosition = getCurrentTimePosition();

  return (
    <ScrollView 
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
    >
      <View style={styles.grid}>
        {/* Сетка времени */}
        {hours.map(hour => (
          <TouchableOpacity 
            key={hour} 
            style={styles.hourRow}
            onPress={() => onTimeSlotPress && onTimeSlotPress(hour)}
            activeOpacity={0.7}
          >
            <View style={styles.timeLabel}>
              <Text style={styles.timeText}>
                {hour.toString().padStart(2, '0')}:00
              </Text>
            </View>
            <View style={styles.hourLine} />
          </TouchableOpacity>
        ))}

        {/* Уроки */}
        <View style={styles.lessonsContainer}>
          {lessons.map(lesson => {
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

        {/* Текущее время */}
        {currentTimePosition !== null && (
          <View style={[styles.currentTimeLine, { top: currentTimePosition }]}>
            <View style={styles.currentTimeDot} />
            <View style={styles.currentTimeLineBar} />
          </View>
        )}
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
    position: 'relative',
    paddingLeft: 60,
    paddingRight: 20,
  },
  hourRow: {
    height: 80,
    position: 'relative',
  },
  timeLabel: {
    position: 'absolute',
    left: -60,
    top: -8,
    width: 50,
    alignItems: 'flex-end',
  },
  timeText: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: '600' as any,
  },
  hourLine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  lessonsContainer: {
    position: 'absolute',
    top: 0,
    left: 60,
    right: 20,
  },
  lessonBlock: {
    position: 'absolute',
    left: 0,
    right: 0,
    padding: 8,
    borderLeftWidth: 4,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  lessonTime: {
    fontSize: 11,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  lessonTitle: {
    fontSize: 13,
    fontWeight: '600' as any,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  lessonStudent: {
    fontSize: 11,
    color: Colors.textSecondary,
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
    backgroundColor: Colors.statusCancelled,
    marginLeft: -5,
  },
  currentTimeLineBar: {
    flex: 1,
    height: 2,
    backgroundColor: Colors.statusCancelled,
  },
});

