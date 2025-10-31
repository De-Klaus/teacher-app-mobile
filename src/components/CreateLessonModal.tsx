import React, { useEffect, useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Modal, 
  TouchableOpacity, 
  ScrollView,
  TextInput,
  Platform
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../constants/colors';
import { GlassCard } from './GlassCard';
import { getTimezones, TimeZoneResponseDto } from '../services/dictionaryService';
import { authService } from '../services/authService';
import { Student } from '../types';

interface CreateLessonModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: (lessonData: LessonFormData) => void;
  students: Student[];
  selectedDate?: Date;
  selectedHour?: number;
}

export interface LessonFormData {
  studentId: string;
  scheduledAt: Date;
  durationMinutes: number;
  topic: string;
  price: number;
  homework?: string;
  timeZone?: string;
}

export const CreateLessonModal: React.FC<CreateLessonModalProps> = ({
  visible,
  onClose,
  onSave,
  students,
  selectedDate = new Date(),
  selectedHour = 10,
}) => {
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [topic, setTopic] = useState('');
  const [date, setDate] = useState(selectedDate);
  const [hour, setHour] = useState(selectedHour);
  const [minute, setMinute] = useState(0);
  const [duration, setDuration] = useState(60);
  const [price, setPrice] = useState('1500');
  const [homework, setHomework] = useState('');
  const [timeZone, setTimeZone] = useState<string>('Europe/Moscow');
  const [timezones, setTimezones] = useState<TimeZoneResponseDto[]>([]);
  const [tzOpen, setTzOpen] = useState(false);

  const durations = [30, 45, 60, 90, 120];

  useEffect(() => {
    let mounted = true;
    if (visible) {
      (async () => {
        try {
          const list = await getTimezones(authService.getCurrentToken());
          if (mounted) {
            setTimezones(list);
            const exists = list.some(t => t.value === timeZone);
            if (!exists && list.length > 0) setTimeZone(list[0].value);
          }
        } catch {
          // ignore
        }
      })();
    }
    return () => { mounted = false; };
  }, [visible]);

  const handleSave = () => {
    if (!selectedStudent || !topic.trim()) {
      alert('Заполните все обязательные поля');
      return;
    }

    const scheduledAt = new Date(date);
    scheduledAt.setHours(hour, minute, 0, 0);

    const lessonData: LessonFormData = {
      studentId: selectedStudent.id,
      scheduledAt,
      durationMinutes: duration,
      topic: topic.trim(),
      price: parseFloat(price) || 0,
      homework: homework.trim() || undefined,
      timeZone,
    };

    onSave(lessonData);
    resetForm();
    onClose();
  };

  const resetForm = () => {
    setSelectedStudent(null);
    setTopic('');
    setHour(selectedHour);
    setMinute(0);
    setDuration(60);
    setPrice('1500');
    setHomework('');
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={handleClose}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <GlassCard style={styles.modal}>
            {/* Заголовок */}
            <View style={styles.header}>
              <Text style={styles.title}>Новый урок</Text>
              <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
                <Ionicons name="close" size={24} color={Colors.textPrimary} />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Выбор ученика */}
              <View style={styles.section}>
                <Text style={styles.label}>Ученик *</Text>
                <ScrollView 
                  horizontal 
                  showsHorizontalScrollIndicator={false}
                  style={styles.studentsScroll}
                >
                  {students.filter(s => s.status === 'ACTIVE').map(student => (
                    <TouchableOpacity
                      key={student.id}
                      style={[
                        styles.studentChip,
                        selectedStudent?.id === student.id && styles.studentChipActive,
                      ]}
                      onPress={() => setSelectedStudent(student)}
                    >
                      <LinearGradient
                        colors={
                          selectedStudent?.id === student.id
                            ? Colors.gradients.primary
                            : ['rgba(255,255,255,0.1)', 'rgba(255,255,255,0.05)']
                        }
                        style={styles.studentChipGradient}
                      >
                        <Text style={styles.studentChipText}>
                          {student.firstName} {student.lastName[0]}.
                        </Text>
                      </LinearGradient>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>

              {/* Тема урока */}
              <View style={styles.section}>
                <Text style={styles.label}>Тема урока *</Text>
                <GlassCard style={styles.inputCard}>
                  <TextInput
                    style={styles.input}
                    placeholder="Например: Квадратные уравнения"
                    placeholderTextColor={Colors.textSecondary}
                    value={topic}
                    onChangeText={setTopic}
                  />
                </GlassCard>
              </View>

              {/* Дата и время */}
              <View style={styles.section}>
                <Text style={styles.label}>Дата и время</Text>
                <View style={styles.row}>
                  <GlassCard style={styles.dateCard}>
                    <Ionicons name="calendar" size={20} color={Colors.primaryIndigo} />
                    <Text style={styles.dateText}>
                      {date.toLocaleDateString('ru-RU', { 
                        day: 'numeric', 
                        month: 'short' 
                      })}
                    </Text>
                  </GlassCard>

                  <GlassCard style={styles.timeCard}>
                    <Ionicons name="time" size={20} color={Colors.accentPurple} />
                    <TextInput
                      style={styles.timeInput}
                      value={hour.toString().padStart(2, '0')}
                      onChangeText={(text) => {
                        const num = parseInt(text) || 0;
                        if (num >= 0 && num < 24) setHour(num);
                      }}
                      keyboardType="number-pad"
                      maxLength={2}
                    />
                    <Text style={styles.timeSeparator}>:</Text>
                    <TextInput
                      style={styles.timeInput}
                      value={minute.toString().padStart(2, '0')}
                      onChangeText={(text) => {
                        const num = parseInt(text) || 0;
                        if (num >= 0 && num < 60) setMinute(num);
                      }}
                      keyboardType="number-pad"
                      maxLength={2}
                    />
                  </GlassCard>
                </View>
                {/* Часовой пояс */}
                <View style={[styles.row, { marginTop: 12 }]}>
                  <GlassCard style={[styles.inputCard, { flex: 1 }]}> 
                    <TouchableOpacity activeOpacity={0.8} onPress={() => setTzOpen(v => !v)}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Text style={styles.input}>{(timezones.find(t => t.value === timeZone)?.label) || timeZone || 'Часовой пояс'}</Text>
                        <Ionicons name={tzOpen ? 'chevron-up' : 'chevron-down'} size={18} color={Colors.textSecondary} />
                      </View>
                    </TouchableOpacity>
                    {tzOpen && (
                      <View style={{ marginTop: 8, borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' }}>
                        <ScrollView style={{ maxHeight: 200 }} nestedScrollEnabled showsVerticalScrollIndicator={false}>
                          {timezones.map(tz => (
                            <TouchableOpacity key={tz.value} onPress={() => { setTimeZone(tz.value); setTzOpen(false); }}>
                              <Text style={styles.selectItem}>{tz.label}</Text>
                            </TouchableOpacity>
                          ))}
                        </ScrollView>
                      </View>
                    )}
                  </GlassCard>
                </View>
              </View>

              {/* Длительность */}
              <View style={styles.section}>
                <Text style={styles.label}>Длительность</Text>
                <View style={styles.durationRow}>
                  {durations.map(dur => (
                    <TouchableOpacity
                      key={dur}
                      style={[
                        styles.durationChip,
                        duration === dur && styles.durationChipActive,
                      ]}
                      onPress={() => setDuration(dur)}
                    >
                      <Text
                        style={[
                          styles.durationText,
                          duration === dur && styles.durationTextActive,
                        ]}
                      >
                        {dur} мин
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Цена */}
              <View style={styles.section}>
                <Text style={styles.label}>Цена (₽)</Text>
                <GlassCard style={styles.inputCard}>
                  <Ionicons name="cash" size={20} color={Colors.secondaryGreen} />
                  <TextInput
                    style={[styles.input, { flex: 1 }]}
                    placeholder="1500"
                    placeholderTextColor={Colors.textSecondary}
                    value={price}
                    onChangeText={setPrice}
                    keyboardType="number-pad"
                  />
                </GlassCard>
              </View>

              {/* Домашнее задание */}
              <View style={styles.section}>
                <Text style={styles.label}>Домашнее задание (опционально)</Text>
                <GlassCard style={styles.inputCard}>
                  <TextInput
                    style={[styles.input, styles.textArea]}
                    placeholder="Описание домашнего задания..."
                    placeholderTextColor={Colors.textSecondary}
                    value={homework}
                    onChangeText={setHomework}
                    multiline
                    numberOfLines={3}
                  />
                </GlassCard>
              </View>
            </ScrollView>

            {/* Кнопки */}
            <View style={styles.actions}>
              <TouchableOpacity 
                style={styles.cancelButton}
                onPress={handleClose}
              >
                <Text style={styles.cancelText}>Отмена</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.saveButton}
                onPress={handleSave}
              >
                <LinearGradient
                  colors={Colors.gradients.primary}
                  style={styles.saveGradient}
                >
                  <Ionicons name="checkmark" size={20} color={Colors.textPrimary} />
                  <Text style={styles.saveText}>Создать урок</Text>
                </LinearGradient>
              </TouchableOpacity>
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
  label: {
    fontSize: 14,
    fontWeight: '700' as any,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  studentsScroll: {
    marginHorizontal: -16,
    paddingHorizontal: 16,
  },
  studentChip: {
    marginRight: 8,
    borderRadius: 12,
    overflow: 'hidden',
  },
  studentChipActive: {
    shadowColor: Colors.primaryIndigo,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.6,
    shadowRadius: 8,
    elevation: 5,
  },
  studentChipGradient: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  studentChipText: {
    fontSize: 14,
    fontWeight: '600' as any,
    color: Colors.textPrimary,
  },
  inputCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  input: {
    fontSize: 16,
    color: Colors.textPrimary,
    paddingVertical: 4,
  },
  textArea: {
    minHeight: 60,
    textAlignVertical: 'top',
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  dateCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
  },
  dateText: {
    fontSize: 16,
    fontWeight: '600' as any,
    color: Colors.textPrimary,
  },
  timeCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 12,
  },
  timeInput: {
    width: 40,
    fontSize: 16,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  timeSeparator: {
    fontSize: 16,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
  },
  durationRow: {
    flexDirection: 'row',
    gap: 8,
  },
  durationChip: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.05)',
    alignItems: 'center',
  },
  durationChipActive: {
    backgroundColor: Colors.primaryIndigo,
  },
  durationText: {
    fontSize: 14,
    fontWeight: '600' as any,
    color: Colors.textSecondary,
  },
  durationTextActive: {
    color: Colors.textPrimary,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.05)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelText: {
    fontSize: 16,
    fontWeight: '700' as any,
    color: Colors.textSecondary,
  },
  saveButton: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: Colors.primaryIndigo,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 10,
  },
  saveGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
  },
  saveText: {
    fontSize: 16,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
  },
});

