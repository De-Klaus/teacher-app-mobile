import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../constants/colors';
import { GlassCard } from './GlassCard';
import { Lesson } from '../types';

interface LessonDetailsModalProps {
  visible: boolean;
  lesson: Lesson | null;
  onClose: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  onChangeStatus?: (status: Lesson['status']) => void;
}

const getStatusColor = (status: Lesson['status']) => {
  switch (status) {
    case 'SCHEDULED': return Colors.statusScheduled;
    case 'IN_PROGRESS': return Colors.statusInProgress;
    case 'COMPLETED': return Colors.statusCompleted;
    case 'CANCELLED': return Colors.statusCancelled;
    default: return Colors.textSecondary;
  }
};

const getStatusText = (status: Lesson['status']) => {
  switch (status) {
    case 'SCHEDULED': return 'Запланирован';
    case 'IN_PROGRESS': return 'Проводится';
    case 'COMPLETED': return 'Завершён';
    case 'CANCELLED': return 'Отменён';
    default: return status;
  }
};

export const LessonDetailsModal: React.FC<LessonDetailsModalProps> = ({
  visible,
  lesson,
  onClose,
  onEdit,
  onDelete,
  onChangeStatus,
}) => {
  if (!lesson) return null;

  const statusColor = getStatusColor(lesson.status);
  const scheduledDate = new Date(lesson.scheduledAt);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <GlassCard style={styles.modal}>
            {/* Заголовок */}
            <View style={styles.header}>
              <Text style={styles.title}>Детали урока</Text>
              <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                <Ionicons name="close" size={24} color={Colors.textPrimary} />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Тема урока */}
              <View style={styles.section}>
                <View style={styles.topicHeader}>
                  <Ionicons name="book" size={24} color={Colors.primaryIndigo} />
                  <Text style={styles.topic}>{lesson.topic}</Text>
                </View>
              </View>

              {/* Студент */}
              {lesson.studentName && (
                <GlassCard style={styles.studentCard}>
                  <View style={styles.studentRow}>
                    <LinearGradient
                      colors={Colors.gradients.primary}
                      style={styles.studentAvatar}
                    >
                      <Text style={styles.studentAvatarText}>
                        {lesson.studentName.split(' ').map(n => n[0]).join('')}
                      </Text>
                    </LinearGradient>
                    <View style={styles.studentInfo}>
                      <Text style={styles.studentLabel}>Ученик</Text>
                      <Text style={styles.studentName}>{lesson.studentName}</Text>
                      {lesson.student?.grade && (
                        <Text style={styles.studentGrade}>{lesson.student.grade} класс</Text>
                      )}
                    </View>
                  </View>
                </GlassCard>
              )}

              {/* Детали */}
              <View style={styles.detailsGrid}>
                <GlassCard style={styles.detailCard}>
                  <Ionicons name="calendar" size={20} color={Colors.primaryIndigo} />
                  <Text style={styles.detailLabel}>Дата</Text>
                  <Text style={styles.detailValue}>
                    {scheduledDate.toLocaleDateString('ru-RU', { 
                      day: 'numeric', 
                      month: 'long' 
                    })}
                  </Text>
                </GlassCard>

                <GlassCard style={styles.detailCard}>
                  <Ionicons name="time" size={20} color={Colors.accentPurple} />
                  <Text style={styles.detailLabel}>Время</Text>
                  <Text style={styles.detailValue}>
                    {scheduledDate.toLocaleTimeString('ru-RU', { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </Text>
                </GlassCard>

                <GlassCard style={styles.detailCard}>
                  <Ionicons name="hourglass" size={20} color={Colors.accentBlue} />
                  <Text style={styles.detailLabel}>Длительность</Text>
                  <Text style={styles.detailValue}>{lesson.durationMinutes} мин</Text>
                </GlassCard>

                <GlassCard style={styles.detailCard}>
                  <Ionicons name="cash" size={20} color={Colors.secondaryGreen} />
                  <Text style={styles.detailLabel}>Цена</Text>
                  <Text style={styles.detailValue}>{lesson.price} ₽</Text>
                </GlassCard>
              </View>

              {/* Статус */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Статус</Text>
                <View style={[styles.statusBadge, { backgroundColor: statusColor + '20' }]}>
                  <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
                  <Text style={[styles.statusText, { color: statusColor }]}>
                    {getStatusText(lesson.status)}
                  </Text>
                </View>
              </View>

              {/* Домашнее задание */}
              {lesson.homework && (
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Домашнее задание</Text>
                  <GlassCard style={styles.textCard}>
                    <Text style={styles.textContent}>{lesson.homework}</Text>
                  </GlassCard>
                </View>
              )}

              {/* Обратная связь */}
              {lesson.feedback && (
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Обратная связь</Text>
                  <GlassCard style={styles.textCard}>
                    <Text style={styles.textContent}>{lesson.feedback}</Text>
                  </GlassCard>
                </View>
              )}
            </ScrollView>

            {/* Кнопки действий */}
            <View style={styles.actions}>
              {lesson.status === 'SCHEDULED' && onChangeStatus && (
                <TouchableOpacity 
                  style={styles.actionButton}
                  onPress={() => onChangeStatus('IN_PROGRESS')}
                >
                  <LinearGradient
                    colors={[Colors.statusInProgress + '40', Colors.statusInProgress + '20']}
                    style={styles.actionGradient}
                  >
                    <Ionicons name="play" size={20} color={Colors.statusInProgress} />
                    <Text style={[styles.actionText, { color: Colors.statusInProgress }]}>
                      Начать
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              )}

              {lesson.status === 'IN_PROGRESS' && onChangeStatus && (
                <TouchableOpacity 
                  style={styles.actionButton}
                  onPress={() => onChangeStatus('COMPLETED')}
                >
                  <LinearGradient
                    colors={[Colors.statusCompleted + '40', Colors.statusCompleted + '20']}
                    style={styles.actionGradient}
                  >
                    <Ionicons name="checkmark" size={20} color={Colors.statusCompleted} />
                    <Text style={[styles.actionText, { color: Colors.statusCompleted }]}>
                      Завершить
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              )}

              {onEdit && (
                <TouchableOpacity style={styles.actionButton} onPress={onEdit}>
                  <LinearGradient
                    colors={[Colors.primaryIndigo + '40', Colors.primaryIndigo + '20']}
                    style={styles.actionGradient}
                  >
                    <Ionicons name="create" size={20} color={Colors.primaryIndigo} />
                    <Text style={[styles.actionText, { color: Colors.primaryIndigo }]}>
                      Редактировать
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              )}

              {onDelete && (
                <TouchableOpacity style={styles.actionButton} onPress={onDelete}>
                  <LinearGradient
                    colors={[Colors.statusCancelled + '40', Colors.statusCancelled + '20']}
                    style={styles.actionGradient}
                  >
                    <Ionicons name="trash" size={20} color={Colors.statusCancelled} />
                    <Text style={[styles.actionText, { color: Colors.statusCancelled }]}>
                      Удалить
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              )}
            </View>
          </GlassCard>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'flex-end',
  },
  container: {
    maxHeight: '90%',
  },
  modal: {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    maxHeight: '100%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
  },
  closeButton: {
    padding: 4,
  },
  section: {
    marginBottom: 20,
  },
  topicHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  topic: {
    flex: 1,
    fontSize: 20,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
  },
  studentCard: {
    marginBottom: 20,
  },
  studentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  studentAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  studentAvatarText: {
    fontSize: 18,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
  },
  studentInfo: {
    flex: 1,
  },
  studentLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 2,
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
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 20,
  },
  detailCard: {
    width: '48%',
    alignItems: 'center',
    paddingVertical: 16,
    gap: 4,
  },
  detailLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700' as any,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '700' as any,
  },
  textCard: {
    padding: 12,
  },
  textContent: {
    fontSize: 14,
    color: Colors.textPrimary,
    lineHeight: 20,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
  },
  actionButton: {
    flex: 1,
    minWidth: '48%',
    borderRadius: 12,
    overflow: 'hidden',
  },
  actionGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '700' as any,
  },
});

