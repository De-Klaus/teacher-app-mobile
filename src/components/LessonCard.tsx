import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { format } from 'date-fns';
import { Lesson } from '../types';
import { Colors } from '../constants/colors';
import { GlassCard } from './GlassCard';

interface LessonCardProps {
  lesson: Lesson;
  onPress?: () => void;
}

const getStatusColor = (status: Lesson['status']) => {
  switch (status) {
    case 'SCHEDULED':
      return Colors.statusScheduled;
    case 'IN_PROGRESS':
      return Colors.statusInProgress;
    case 'COMPLETED':
      return Colors.statusCompleted;
    case 'CANCELLED':
      return Colors.statusCancelled;
    default:
      return Colors.textSecondary;
  }
};

const getStatusText = (status: Lesson['status']) => {
  switch (status) {
    case 'SCHEDULED':
      return 'Запланирован';
    case 'IN_PROGRESS':
      return 'Проводится';
    case 'COMPLETED':
      return 'Завершён';
    case 'CANCELLED':
      return 'Отменён';
    default:
      return status;
  }
};

export const LessonCard: React.FC<LessonCardProps> = ({ lesson, onPress }) => {
  const scheduledDate = new Date(lesson.scheduledAt);
  const statusColor = getStatusColor(lesson.status);

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <GlassCard style={styles.container}>
        <View style={styles.content}>
          {/* Статус индикатор */}
          <View style={[styles.statusBar, { backgroundColor: statusColor }]} />

          {/* Заголовок */}
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <Text style={styles.time}>
                {format(scheduledDate, 'HH:mm')}
              </Text>
              <View style={[styles.statusBadge, { backgroundColor: statusColor + '33' }]}>
                <Text style={[styles.statusText, { color: statusColor }]}>
                  {getStatusText(lesson.status)}
                </Text>
              </View>
            </View>
            <View style={styles.duration}>
              <Ionicons name="time-outline" size={16} color={Colors.textSecondary} />
              <Text style={styles.durationText}>{lesson.durationMinutes} мин</Text>
            </View>
          </View>

          {/* Тема */}
          {lesson.topic && (
            <Text style={styles.topic} numberOfLines={2}>
              {lesson.topic}
            </Text>
          )}

          {/* Ученик */}
          {lesson.student && lesson.student.firstName && lesson.student.lastName && (
            <View style={styles.student}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {lesson.student.firstName.charAt(0)}{lesson.student.lastName.charAt(0)}
                </Text>
              </View>
              <View style={styles.studentInfo}>
                <Text style={styles.studentName}>
                  {lesson.student.firstName} {lesson.student.lastName}
                </Text>
                {lesson.student.grade && (
                  <Text style={styles.studentGrade}>
                    {lesson.student.grade} класс
                  </Text>
                )}
              </View>
            </View>
          )}

          {/* Цена */}
          {lesson.price && (
            <View style={styles.footer}>
              <Ionicons name="cash-outline" size={16} color={Colors.secondaryGreen} />
              <Text style={styles.price}>{lesson.price} ₽</Text>
            </View>
          )}
        </View>
      </GlassCard>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  content: {
    position: 'relative',
  },
  statusBar: {
    position: 'absolute',
    left: -16,
    top: 0,
    bottom: 0,
    width: 4,
    borderRadius: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  time: {
    fontSize: 18,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600' as any,
  },
  duration: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  durationText: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  topic: {
    fontSize: 16,
    fontWeight: '600' as any,
    color: Colors.textPrimary,
    marginBottom: 12,
  },
  student: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primaryIndigo,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 16,
    fontWeight: '600' as any,
    color: Colors.textPrimary,
  },
  studentInfo: {
    flex: 1,
  },
  studentName: {
    fontSize: 15,
    fontWeight: '600' as any,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  studentGrade: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  price: {
    fontSize: 16,
    fontWeight: '700' as any,
    color: Colors.secondaryGreen,
  },
});

