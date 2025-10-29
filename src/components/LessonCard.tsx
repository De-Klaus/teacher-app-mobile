import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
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
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={styles.touchable}>
      <GlassCard style={styles.container}>
        {/* Статус индикатор с градиентом */}
        <LinearGradient
          colors={[statusColor + '00', statusColor + 'FF', statusColor + '00']}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={styles.statusBar}
        />

        <View style={styles.content}>
          {/* Заголовок */}
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <View style={styles.timeContainer}>
                <Ionicons name="time" size={18} color={Colors.primaryIndigo} />
                <Text style={styles.time}>
                  {format(scheduledDate, 'HH:mm')}
                </Text>
              </View>
              <View style={[styles.statusBadge, { backgroundColor: statusColor + '33' }]}>
                <Text style={[styles.statusText, { color: statusColor }]}>
                  {getStatusText(lesson.status)}
                </Text>
              </View>
            </View>
            <View style={styles.duration}>
              <Ionicons name="hourglass" size={16} color={Colors.textSecondary} />
              <Text style={styles.durationText}>{lesson.durationMinutes} мин</Text>
            </View>
          </View>

          {/* Тема */}
          {lesson.topic && (
            <Text style={styles.topic} numberOfLines={2}>
              📚 {lesson.topic}
            </Text>
          )}

          {/* Ученик */}
          {lesson.student && lesson.student.firstName && lesson.student.lastName && (
            <View style={styles.student}>
              <LinearGradient
                colors={Colors.gradients.primary}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.avatar}
              >
                <Text style={styles.avatarText}>
                  {lesson.student.firstName.charAt(0)}{lesson.student.lastName.charAt(0)}
                </Text>
              </LinearGradient>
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
              <LinearGradient
                colors={[Colors.secondaryGreen + '40', Colors.secondaryGreen + '10']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.priceContainer}
              >
                <Ionicons name="cash" size={18} color={Colors.secondaryGreen} />
                <Text style={styles.price}>{lesson.price} ₽</Text>
              </LinearGradient>
            </View>
          )}
        </View>
      </GlassCard>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  touchable: {
    marginBottom: 12,
  },
  container: {
    position: 'relative',
  },
  statusBar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    borderTopLeftRadius: 20,
    borderBottomLeftRadius: 20,
  },
  content: {
    paddingLeft: 8,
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
    flex: 1,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  time: {
    fontSize: 20,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700' as any,
  },
  duration: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  durationText: {
    fontSize: 14,
    fontWeight: '600' as any,
    color: Colors.textSecondary,
  },
  topic: {
    fontSize: 17,
    fontWeight: '600' as any,
    color: Colors.textPrimary,
    marginBottom: 12,
    lineHeight: 24,
  },
  student: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 16,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
  },
  studentInfo: {
    flex: 1,
  },
  studentName: {
    fontSize: 16,
    fontWeight: '600' as any,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  studentGrade: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  footer: {
    marginTop: 4,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  price: {
    fontSize: 17,
    fontWeight: '800' as any,
    color: Colors.secondaryGreen,
  },
});
