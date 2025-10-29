import React from 'react';
import { View, Text, StyleSheet, Modal, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../constants/colors';
import { GlassCard } from './GlassCard';
import { Lesson } from '../types';
import { mockStudents, LESSON_STATUSES, getStudentColor } from '../utils/mockData';

interface LessonDetailsModalProps {
  visible: boolean;
  lesson: Lesson | null;
  onClose: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  onChangeStatus?: (status: string) => void;
}

export const LessonDetailsModal: React.FC<LessonDetailsModalProps> = ({
  visible,
  lesson,
  onClose,
  onEdit,
  onDelete,
  onChangeStatus,
}) => {
  if (!lesson) return null;

  const student = mockStudents.find(s => s.id === lesson.studentId);
  const lessonDate = new Date(lesson.scheduledAt);
  const statusInfo = LESSON_STATUSES.find(s => s.id === lesson.status);
  const studentColor = getStudentColor(lesson.studentId);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          {/* Header */}
          <View style={styles.modalHeader}>
            <View style={styles.headerLeft}>
              <View style={[styles.statusDot, { backgroundColor: statusInfo?.color }]} />
              <Text style={styles.modalTitle}>Детали урока</Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Ionicons name="close" size={28} color={Colors.textPrimary} />
            </TouchableOpacity>
          </View>

          <ScrollView 
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}
          >
            {/* Студент */}
            <GlassCard style={styles.studentCard}>
              <LinearGradient
                colors={[studentColor + '40', studentColor + '20']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.studentGradient}
              >
                <View style={[styles.studentAvatar, { backgroundColor: studentColor }]}>
                  <Text style={styles.studentAvatarText}>
                    {student?.avatar || `${student?.firstName[0]}${student?.lastName[0]}`}
                  </Text>
                </View>
                <View style={styles.studentInfo}>
                  <Text style={styles.studentName}>
                    {student?.firstName} {student?.lastName}
                  </Text>
                  <Text style={styles.studentDetails}>
                    {student?.grade} класс · {student?.school}
                  </Text>
                </View>
              </LinearGradient>
            </GlassCard>

            {/* Основная информация */}
            <GlassCard style={styles.infoCard}>
              <View style={styles.infoRow}>
                <Ionicons name="book" size={20} color={Colors.primaryIndigo} />
                <Text style={styles.infoLabel}>Тема</Text>
              </View>
              <Text style={styles.infoValue}>{lesson.topic}</Text>
            </GlassCard>

            {/* Дата и время */}
            <View style={styles.row}>
              <GlassCard style={styles.halfCard}>
                <View style={styles.infoRow}>
                  <Ionicons name="calendar" size={20} color={Colors.accentBlue} />
                  <Text style={styles.infoLabel}>Дата</Text>
                </View>
                <Text style={styles.infoValue}>
                  {lessonDate.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })}
                </Text>
              </GlassCard>

              <GlassCard style={styles.halfCard}>
                <View style={styles.infoRow}>
                  <Ionicons name="time" size={20} color={Colors.accentBlue} />
                  <Text style={styles.infoLabel}>Время</Text>
                </View>
                <Text style={styles.infoValue}>
                  {lessonDate.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}
                </Text>
              </GlassCard>
            </View>

            {/* Длительность и цена */}
            <View style={styles.row}>
              <GlassCard style={styles.halfCard}>
                <View style={styles.infoRow}>
                  <Ionicons name="hourglass" size={20} color={Colors.accentPurple} />
                  <Text style={styles.infoLabel}>Длительность</Text>
                </View>
                <Text style={styles.infoValue}>{lesson.durationMinutes || lesson.duration} мин</Text>
              </GlassCard>

              <GlassCard style={styles.halfCard}>
                <View style={styles.infoRow}>
                  <Ionicons name="cash" size={20} color={Colors.secondaryGreen} />
                  <Text style={styles.infoLabel}>Цена</Text>
                </View>
                <Text style={styles.infoValue}>₽{lesson.price}</Text>
              </GlassCard>
            </View>

            {/* Статус */}
            <GlassCard style={styles.infoCard}>
              <View style={styles.infoRow}>
                <Ionicons name="flag" size={20} color={statusInfo?.color || Colors.textSecondary} />
                <Text style={styles.infoLabel}>Статус</Text>
              </View>
              <View style={styles.statusRow}>
                <Text style={[styles.statusText, { color: statusInfo?.color }]}>
                  {statusInfo?.name}
                </Text>
                {lesson.status === 'SCHEDULED' && onChangeStatus && (
                  <View style={styles.statusActions}>
                    <TouchableOpacity 
                      style={[styles.statusButton, { backgroundColor: '#3B82F6' + '20' }]}
                      onPress={() => onChangeStatus('IN_PROGRESS')}
                    >
                      <Text style={[styles.statusButtonText, { color: '#3B82F6' }]}>
                        Начать
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                      style={[styles.statusButton, { backgroundColor: '#EF4444' + '20' }]}
                      onPress={() => onChangeStatus('CANCELLED')}
                    >
                      <Text style={[styles.statusButtonText, { color: '#EF4444' }]}>
                        Отменить
                      </Text>
                    </TouchableOpacity>
                  </View>
                )}
                {lesson.status === 'IN_PROGRESS' && onChangeStatus && (
                  <TouchableOpacity 
                    style={[styles.statusButton, { backgroundColor: '#10B981' + '20' }]}
                    onPress={() => onChangeStatus('COMPLETED')}
                  >
                    <Text style={[styles.statusButtonText, { color: '#10B981' }]}>
                      Завершить
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            </GlassCard>

            {/* Домашнее задание */}
            {lesson.homework && (
              <GlassCard style={styles.infoCard}>
                <View style={styles.infoRow}>
                  <Ionicons name="clipboard" size={20} color={Colors.accentPurple} />
                  <Text style={styles.infoLabel}>Домашнее задание</Text>
                </View>
                <Text style={styles.textValue}>{lesson.homework}</Text>
              </GlassCard>
            )}

            {/* Обратная связь */}
            {lesson.feedback && (
              <GlassCard style={styles.infoCard}>
                <View style={styles.infoRow}>
                  <Ionicons name="chatbubble-ellipses" size={20} color={Colors.secondaryGreen} />
                  <Text style={styles.infoLabel}>Обратная связь</Text>
                </View>
                <Text style={styles.textValue}>{lesson.feedback}</Text>
              </GlassCard>
            )}

            {/* Действия */}
            <View style={styles.actions}>
              {onEdit && (
                <TouchableOpacity style={styles.actionButton} onPress={onEdit}>
                  <LinearGradient
                    colors={Colors.gradients.primary}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.actionButtonGradient}
                  >
                    <Ionicons name="create" size={20} color={Colors.textPrimary} />
                    <Text style={styles.actionButtonText}>Редактировать</Text>
                  </LinearGradient>
                </TouchableOpacity>
              )}
              
              {onDelete && (
                <TouchableOpacity style={styles.deleteButton} onPress={onDelete}>
                  <Ionicons name="trash" size={20} color={Colors.statusCancelled} />
                  <Text style={styles.deleteButtonText}>Удалить</Text>
                </TouchableOpacity>
              )}
            </View>

            <View style={styles.bottomSpacer} />
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: Colors.backgroundDark,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingBottom: 16,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
  },
  closeButton: {
    padding: 4,
  },
  scrollView: {
    paddingHorizontal: 20,
  },
  studentCard: {
    overflow: 'hidden',
    marginBottom: 16,
  },
  studentGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 16,
  },
  studentAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  studentAvatarText: {
    fontSize: 28,
    color: Colors.textPrimary,
  },
  studentInfo: {
    flex: 1,
  },
  studentName: {
    fontSize: 20,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  studentDetails: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  infoCard: {
    padding: 16,
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  infoLabel: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontWeight: '600' as any,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '600' as any,
    color: Colors.textPrimary,
  },
  textValue: {
    fontSize: 15,
    color: Colors.textPrimary,
    lineHeight: 22,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  halfCard: {
    flex: 1,
    padding: 16,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
  },
  statusText: {
    fontSize: 16,
    fontWeight: '600' as any,
  },
  statusActions: {
    flexDirection: 'row',
    gap: 8,
  },
  statusButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  statusButtonText: {
    fontSize: 13,
    fontWeight: '600' as any,
  },
  actions: {
    gap: 12,
    marginTop: 8,
  },
  actionButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  actionButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    gap: 8,
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: '600' as any,
    color: Colors.textPrimary,
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    gap: 8,
    backgroundColor: Colors.statusCancelled + '20',
    borderRadius: 12,
  },
  deleteButtonText: {
    fontSize: 16,
    fontWeight: '600' as any,
    color: Colors.statusCancelled,
  },
  bottomSpacer: {
    height: 20,
  },
});

