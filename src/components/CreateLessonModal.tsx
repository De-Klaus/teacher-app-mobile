import React, { useEffect, useRef, useState } from 'react';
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

// Встроенный слайдер цены без внешних зависимостей
const PriceSlider: React.FC<{ value: number; onChange: (v: number) => void; min: number; max: number }> = ({ value, onChange, min, max }) => {
  const [width, setWidth] = useState(0);
  const thumbSize = 28;

  const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n));
  const percent = clamp((value - min) / (max - min), 0, 1);

  const updateByX = (x: number) => {
    if (width <= 0) return;
    const p = clamp(x / width, 0, 1);
    const val = Math.round(min + p * (max - min));
    onChange(val);
  };

  return (
    <View>
      <View style={styles.priceRow}>
        <View style={styles.pricePill}>
          <Ionicons name="cash" size={16} color={Colors.secondaryGreen} />
          <Text style={styles.priceText}>₽{value.toLocaleString('ru-RU')}</Text>
        </View>
        <Text style={styles.priceRangeText}>от ₽{min.toLocaleString('ru-RU')} до ₽{max.toLocaleString('ru-RU')}</Text>
      </View>
      <View
        style={styles.sliderContainer}
        onLayout={e => setWidth(e.nativeEvent.layout.width)}
        onStartShouldSetResponder={() => true}
        onMoveShouldSetResponder={() => true}
        onResponderGrant={e => {
          const x = e.nativeEvent.locationX;
          updateByX(x);
        }}
        onResponderMove={e => {
          const x = e.nativeEvent.locationX;
          updateByX(x);
        }}
      >
        <View style={styles.sliderTrack} />
        <View style={[styles.sliderFill, { width: Math.max(0, width * percent) }]} />
        <View
          style={[
            styles.sliderThumb,
            { left: clamp(width * percent - thumbSize / 2, 0, Math.max(0, width - thumbSize)), width: thumbSize, height: thumbSize },
          ]}
          pointerEvents="none"
        >
          <Ionicons name="cash" size={16} color={Colors.textPrimary} />
        </View>
      </View>
    </View>
  );
};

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
  const [date, setDate] = useState(() => {
    const d = selectedDate || new Date();
    return d instanceof Date ? new Date(d.getTime()) : new Date(d);
  });
  const [hour, setHour] = useState(selectedHour);
  const [minute, setMinute] = useState(0);
  const [duration, setDuration] = useState(60);
  const [price, setPrice] = useState(1500);
  const [homework, setHomework] = useState('');
  const [timeZone, setTimeZone] = useState<string>('Europe/Moscow');
  const [timezones, setTimezones] = useState<TimeZoneResponseDto[]>([]);
  const [tzOpen, setTzOpen] = useState(false);
  const [tzQuery, setTzQuery] = useState('');
  const [dateOpen, setDateOpen] = useState(false);
  const [timeOpen, setTimeOpen] = useState(false);
  const dayListRef = useRef<any>(null);
  const monthListRef = useRef<any>(null);
  const yearListRef = useRef<any>(null);
  const hoursListRef = useRef<any>(null);
  const minutesListRef = useRef<any>(null);

  // Синхронизация выбранной даты и времени при открытии модалки
  useEffect(() => {
    if (visible) {
      const newDate = selectedDate instanceof Date 
        ? new Date(selectedDate.getTime()) 
        : (selectedDate ? new Date(selectedDate) : new Date());
      if (!isNaN(newDate.getTime())) {
        setDate(newDate);
      } else {
        setDate(new Date());
      }
      // Время всегда берется из пропсов при открытии
      setHour(selectedHour ?? new Date().getHours());
      setMinute(0);
    }
  }, [visible, selectedDate, selectedHour]);

  const getDaysInMonth = (year: number, monthIndex: number) => {
    return new Date(year, monthIndex + 1, 0).getDate();
  };

  // При открытии календаря — проскроллить списки так, чтобы выбранные значения были по центру
  useEffect(() => {
    if (!dateOpen) return;
    const rowHeight = 32; // соответствует компактной высоте строки
    const listHeight = 160; // как в стилях maxHeight
    const centerOffset = (listHeight / 2) - (rowHeight / 2);

    const nowYear = new Date().getFullYear();
    const yearStart = nowYear - 100;
    const yearIndex = Math.max(0, Math.min(170, (date.getFullYear() - yearStart)));
    const monthIndex = date.getMonth();
    const dayIndex = Math.max(0, date.getDate() - 1);

    const scrollSafe = (ref: any, index: number) => {
      const y = Math.max(0, index * rowHeight - centerOffset);
      ref?.scrollTo?.({ y, animated: false });
    };

    const t = setTimeout(() => {
      scrollSafe(dayListRef.current, dayIndex);
      scrollSafe(monthListRef.current, monthIndex);
      scrollSafe(yearListRef.current, yearIndex);
    }, 0);
    return () => clearTimeout(t);
  }, [dateOpen, date]);

  // Центрируем списки времени при открытии выбора времени
  useEffect(() => {
    if (!timeOpen) return;
    const rowHeight = 32;
    const listHeight = 160;
    const centerOffset = (listHeight / 2) - (rowHeight / 2);
    const scrollSafe = (ref: any, index: number) => {
      const y = Math.max(0, index * rowHeight - centerOffset);
      ref?.scrollTo?.({ y, animated: false });
    };
    const t = setTimeout(() => {
      scrollSafe(hoursListRef.current, Math.max(0, Math.min(23, hour)));
      scrollSafe(minutesListRef.current, Math.max(0, Math.min(59, minute)));
    }, 0);
    return () => clearTimeout(t);
  }, [timeOpen, hour, minute]);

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
      price: Number(price) || 0,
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
    setPrice(1500);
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
              <View style={styles.headerLeft}>
                <Text style={styles.title}>Новый урок</Text>
                <GlassCard style={styles.headerDateCard}>
                  <TouchableOpacity activeOpacity={0.85} onPress={() => setDateOpen(v => !v)}>
                    <View style={styles.headerDateRow}>
                      <Ionicons name="calendar" size={14} color={Colors.primaryIndigo} />
                      <Text style={styles.headerDateText}>
                        {date.toLocaleDateString('ru-RU', { 
                          day: '2-digit', 
                          month: 'short' 
                        })}
                      </Text>
                      <Ionicons name={dateOpen ? 'chevron-up' : 'chevron-down'} size={12} color={Colors.textSecondary} />
                    </View>
                  </TouchableOpacity>
                </GlassCard>
              </View>
              <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
                <Ionicons name="close" size={24} color={Colors.textPrimary} />
              </TouchableOpacity>
            </View>

            {dateOpen && (
              <TouchableOpacity activeOpacity={1} style={styles.dateOverlay} onPress={() => setDateOpen(false)}>
                <View style={styles.datePopupCard}>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.datePickersRow}>
                    {/* День */}
                    <View style={styles.dateCol}>
                      <Text style={styles.dateColLabel}>День</Text>
                      <ScrollView ref={dayListRef} style={styles.dateColList} showsVerticalScrollIndicator={false}>
                        {Array.from({ length: getDaysInMonth(date.getFullYear(), date.getMonth()) }, (_, i) => i + 1).map(d => (
                          <TouchableOpacity key={d} onPress={() => { const nd = new Date(date); nd.setDate(d); setDate(nd); }}>
                            <Text style={[styles.dateItem, d === date.getDate() && styles.dateItemActive]}>{String(d).padStart(2, '0')}</Text>
                          </TouchableOpacity>
                        ))}
                      </ScrollView>
                    </View>
                    {/* Месяц */}
                    <View style={styles.dateCol}>
                      <Text style={styles.dateColLabel}>Месяц</Text>
                      <ScrollView ref={monthListRef} style={styles.dateColList} showsVerticalScrollIndicator={false}>
                        {['янв','фев','мар','апр','май','июн','июл','авг','сен','окт','ноя','дек'].map((m, idx) => (
                          <TouchableOpacity key={m} onPress={() => {
                            const selectedDay = date.getDate();
                            const currentYear = new Date().getFullYear();
                            const nd = new Date(currentYear, idx, selectedDay);
                            const dim = getDaysInMonth(nd.getFullYear(), nd.getMonth());
                            if (nd.getDate() > dim) nd.setDate(dim);
                            setDate(nd);
                          }}>
                            <Text style={[styles.dateItem, idx === date.getMonth() && styles.dateItemActive]}>{m}</Text>
                          </TouchableOpacity>
                        ))}
                      </ScrollView>
                    </View>
                    {/* Год */}
                    <View style={styles.dateCol}>
                      <Text style={styles.dateColLabel}>Год</Text>
                      <ScrollView ref={yearListRef} style={styles.dateColList} showsVerticalScrollIndicator={false}>
                        {Array.from({ length: 171 }, (_, i) => (new Date().getFullYear() - 100) + i).map(y => (
                          <TouchableOpacity key={y} onPress={() => {
                            const selectedDay = date.getDate();
                            const selectedMonth = date.getMonth();
                            const nd = new Date(y, selectedMonth, selectedDay);
                            const dim = getDaysInMonth(nd.getFullYear(), nd.getMonth());
                            if (nd.getDate() > dim) nd.setDate(dim);
                            setDate(nd);
                          }}>
                            <Text style={[styles.dateItem, y === date.getFullYear() && styles.dateItemActive]}>{y}</Text>
                          </TouchableOpacity>
                        ))}
                      </ScrollView>
                    </View>
                  </ScrollView>
                </View>
              </TouchableOpacity>
            )}

            {timeOpen && (
              <TouchableOpacity activeOpacity={1} style={styles.dateOverlay} onPress={() => setTimeOpen(false)}>
                <View style={styles.datePopupCard}>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.datePickersRow}>
                    {/* Часы */}
                    <View style={styles.dateCol}>
                      <Text style={styles.dateColLabel}>Часы</Text>
                      <ScrollView ref={hoursListRef} style={styles.dateColList} showsVerticalScrollIndicator={false}>
                        {Array.from({ length: 24 }, (_, i) => i).map(h => (
                          <TouchableOpacity key={h} onPress={() => setHour(h)}>
                            <Text style={[styles.dateItem, h === hour && styles.dateItemActive]}>{String(h).padStart(2, '0')}</Text>
                          </TouchableOpacity>
                        ))}
                      </ScrollView>
                    </View>
                    {/* Минуты */}
                    <View style={styles.dateCol}>
                      <Text style={styles.dateColLabel}>Минуты</Text>
                      <ScrollView ref={minutesListRef} style={styles.dateColList} showsVerticalScrollIndicator={false}>
                        {Array.from({ length: 60 }, (_, i) => i).map(m => (
                          <TouchableOpacity key={m} onPress={() => setMinute(m)}>
                            <Text style={[styles.dateItem, m === minute && styles.dateItemActive]}>{String(m).padStart(2, '0')}</Text>
                          </TouchableOpacity>
                        ))}
                      </ScrollView>
                    </View>
                  </ScrollView>
                </View>
              </TouchableOpacity>
            )}

            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Выбор ученика */}
              <View style={styles.section}>
                <Text style={styles.label}>Ученик *</Text>
                <ScrollView 
                  horizontal 
                  showsHorizontalScrollIndicator={false}
                  style={styles.studentsScroll}
                >
                  {students.filter(s => s.status === 'ACTIVE' || s.status === 'CREATED_BY_SYSTEM').map(student => (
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

              {/* Время */}
              <View style={styles.section}>
                <View style={styles.row}>
                  <View style={styles.timeInlineRow}>
                    <TouchableOpacity activeOpacity={0.8} onPress={() => setTimeOpen(true)}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                        <Ionicons name="time" size={16} color={Colors.accentPurple} />
                        <Text style={styles.timeLink}>Время</Text>
                        <Text style={styles.timeValue}>{hour.toString().padStart(2, '0')}:{minute.toString().padStart(2, '0')}</Text>
                      </View>
                    </TouchableOpacity>
                  </View>
                </View>
                {/* Часовой пояс */}
                <View style={[styles.row, { marginTop: 12 }]}> 
                  <GlassCard style={[styles.inputCard, { flex: 1 }]}> 
                    <TouchableOpacity activeOpacity={0.85} onPress={() => setTzOpen(v => !v)}>
                      <View style={styles.tzTriggerRow}>
                        <View style={styles.tzTriggerLeft}>
                          <Ionicons name="earth" size={18} color={Colors.textSecondary} />
                          <Text style={[styles.input, styles.tzTriggerText]}>
                            {(timezones.find(t => t.value === timeZone)?.label) || timeZone || 'Часовой пояс'}
                          </Text>
                        </View>
                        <Ionicons name={tzOpen ? 'chevron-up' : 'chevron-down'} size={18} color={Colors.textSecondary} />
                      </View>
                    </TouchableOpacity>
                    {tzOpen && (
                      <View style={styles.tzDropdown}>
                        <View style={styles.tzSearchCard}>
                          <Ionicons name="search" size={16} color={Colors.textSecondary} />
                          <TextInput
                            style={[styles.input, styles.tzSearchInput]}
                            placeholder="Поиск часового пояса"
                            placeholderTextColor={Colors.textSecondary}
                            value={tzQuery}
                            onChangeText={setTzQuery}
                          />
                        </View>
                        <ScrollView style={styles.tzList} nestedScrollEnabled showsVerticalScrollIndicator={false}>
                          {timezones
                            .filter(tz => tz.label.toLowerCase().includes(tzQuery.toLowerCase()))
                            .map(tz => {
                              const selected = tz.value === timeZone;
                              return (
                                <TouchableOpacity
                                  key={tz.value}
                                  activeOpacity={0.9}
                                  onPress={() => { setTimeZone(tz.value); setTzOpen(false); setTzQuery(''); }}
                                >
                                  <View style={[styles.tzItemRow, selected && styles.tzItemRowActive]}>
                                    <View style={styles.tzItemLeft}>
                                      <Ionicons name="time" size={16} color={selected ? Colors.textPrimary : Colors.textSecondary} />
                                      <Text style={[styles.tzItemText, selected && styles.tzItemTextActive]}>{tz.label}</Text>
                                    </View>
                                    {selected && <Ionicons name="checkmark" size={18} color={Colors.textPrimary} />}
                                  </View>
                                </TouchableOpacity>
                              );
                            })}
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

              {/* Цена со слайдером */}
              <View style={styles.section}>
                <Text style={styles.label}>Цена (₽)</Text>
                <PriceSlider value={price} onChange={setPrice} min={1} max={100000} />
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
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  headerLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
  },
  headerDateCard: {
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  headerDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  headerDateText: {
    fontSize: 12,
    fontWeight: '600' as any,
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
  tzTriggerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 2,
  },
  tzTriggerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  tzTriggerText: {
    flex: 1,
  },
  tzDropdown: {
    marginTop: 8,
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    backgroundColor: 'rgba(255,255,255,0.03)',
  },
  tzSearchCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.06)',
  },
  tzSearchInput: {
    flex: 1,
  },
  tzList: {
    maxHeight: 240,
  },
  tzItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  tzItemRowActive: {
    backgroundColor: 'rgba(99, 102, 241, 0.18)',
  },
  tzItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  tzItemText: {
    fontSize: 14,
    color: Colors.textSecondary,
    flexShrink: 1,
  },
  tzItemTextActive: {
    color: Colors.textPrimary,
    fontWeight: '700' as any,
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
    fontSize: 13,
    fontWeight: '700' as any,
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
  timeInlineRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 8,
  },
  timeLink: {
    fontSize: 14,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
  },
  timeValue: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  timeInput: {
    width: 34,
    fontSize: 14,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
    textAlign: 'center',
    paddingVertical: 2,
  },
  timeSeparator: {
    fontSize: 14,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
  },
  dateDropdown: {
    marginTop: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    backgroundColor: 'rgba(255,255,255,0.03)',
    overflow: 'hidden',
  },
  dateOverlay: {
    ...StyleSheet.absoluteFillObject as any,
    justifyContent: 'flex-start',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    zIndex: 1000,
    paddingTop: 160,
  },
  datePopupCard: {
    width: '90%',
    maxWidth: 640,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.3)',
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
  },
  datePickersRow: {
    paddingHorizontal: 6,
    paddingVertical: 8,
    gap: 12,
  },
  dateCol: {
    width: 90,
  },
  dateColLabel: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginBottom: 6,
    paddingHorizontal: 4,
  },
  dateColList: {
    maxHeight: 160,
  },
  dateItem: {
    fontSize: 13,
    color: Colors.textSecondary,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  dateItemActive: {
    color: Colors.textPrimary,
    backgroundColor: 'rgba(99,102,241,0.18)',
    fontWeight: '700' as any,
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
  // Price slider
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  pricePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  priceText: {
    fontSize: 14,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
  },
  priceRangeText: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  sliderContainer: {
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    justifyContent: 'center',
  },
  sliderTrack: {
    position: 'absolute',
    left: 8,
    right: 8,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  sliderFill: {
    position: 'absolute',
    left: 8,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.primaryIndigo,
  },
  sliderThumb: {
    position: 'absolute',
    top: 4,
    borderRadius: 18,
    backgroundColor: Colors.primaryIndigo,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.primaryIndigo,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 6,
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

