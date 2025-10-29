import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../constants/colors';
import { FuturisticBackground } from '../components/FuturisticBackground';
import { GlassCard } from '../components/GlassCard';
import { TimeGrid } from '../components/TimeGrid';
import { LessonDetailsModal } from '../components/LessonDetailsModal';
import { mockLessons, mockStudents } from '../utils/mockData';
import { Lesson } from '../types';

type ViewMode = 'month' | 'day';

// Утилиты для работы с датами
const addDays = (date: Date, days: number) => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

const subDays = (date: Date, days: number) => addDays(date, -days);

const formatDate = (date: Date, formatStr: string) => {
  const yyyy = date.getFullYear();
  const MM = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  const HH = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  
  if (formatStr === 'yyyy-MM-dd') return `${yyyy}-${MM}-${dd}`;
  if (formatStr === 'HH:mm') return `${HH}:${mm}`;
  return date.toISOString();
};

export const CalendarScreen = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<ViewMode>('day');
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  // Навигация по датам
  const goToPreviousDay = () => setSelectedDate(subDays(selectedDate, 1));
  const goToNextDay = () => setSelectedDate(addDays(selectedDate, 1));
  const goToToday = () => setSelectedDate(new Date());

  // Открыть модальное окно урока
  const handleLessonPress = (lessonId: string) => {
    const lesson = mockLessons.find(l => l.id === lessonId);
    if (lesson) {
      setSelectedLesson(lesson);
      setModalVisible(true);
    }
  };

  // Фильтруем уроки по выбранной дате и ученику
  const selectedDateStr = formatDate(selectedDate, 'yyyy-MM-dd');
  
  const lessonsForDate = (mockLessons || [])
    .filter(lesson => {
      const lessonDate = formatDate(new Date(lesson.scheduledAt), 'yyyy-MM-dd');
      const matchesDate = lessonDate === selectedDateStr;
      const matchesStudent = !selectedStudentId || lesson.studentId === selectedStudentId;
      return matchesDate && matchesStudent;
    })
    .map(lesson => {
    const lessonTime = new Date(lesson.scheduledAt);
    const startTime = formatDate(lessonTime, 'HH:mm');
    const endTime = formatDate(new Date(lessonTime.getTime() + lesson.duration * 60000), 'HH:mm');
    
    // Цвета для разных статусов
    const colorMap: Record<string, string> = {
      scheduled: Colors.primaryIndigo,
      completed: Colors.secondaryGreen,
      cancelled: Colors.statusCancelled,
    };

    return {
      id: lesson.id,
      title: lesson.subject,
      student: lesson.studentName,
      startTime,
      endTime,
      color: colorMap[lesson.status] || Colors.accentBlue,
      fullLesson: lesson,
    };
  });

  // Студенты с уроками на выбранную дату (для фильтра)
  const studentsWithLessons = mockStudents.filter(student =>
    mockLessons.some(l => 
      l.studentId === student.id &&
      formatDate(new Date(l.scheduledAt), 'yyyy-MM-dd') === selectedDateStr
    )
  );

  // Генерируем дни текущего месяца для месячного вида
  const generateCalendarDays = () => {
    const year = selectedDate.getFullYear();
    const month = selectedDate.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const days = [];
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const dateStr = formatDate(date, 'yyyy-MM-dd');
      const hasLessons = (mockLessons || []).some(lesson =>
        formatDate(new Date(lesson.scheduledAt), 'yyyy-MM-dd') === dateStr
      );

      days.push({
        day,
        date: dateStr,
        dateObj: date,
        isToday: dateStr === formatDate(new Date(), 'yyyy-MM-dd'),
        hasLessons,
      });
    }
    return days;
  };

  const calendarDays = generateCalendarDays();

  return (
    <View style={styles.container}>
      <FuturisticBackground />
      
      {/* Заголовок с навигацией */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.title}>Календарь</Text>
          
          {/* Переключатель режимов */}
          <View style={styles.viewModeSwitch}>
            <TouchableOpacity
              style={[styles.viewModeButton, viewMode === 'month' && styles.viewModeButtonActive]}
              onPress={() => setViewMode('month')}
            >
              <Ionicons
                name="calendar"
                size={20}
                color={viewMode === 'month' ? Colors.textPrimary : Colors.textSecondary}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.viewModeButton, viewMode === 'day' && styles.viewModeButtonActive]}
              onPress={() => setViewMode('day')}
            >
              <Ionicons
                name="list"
                size={20}
                color={viewMode === 'day' ? Colors.textPrimary : Colors.textSecondary}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Навигация по датам */}
        {viewMode === 'day' && (
          <GlassCard style={styles.dateNav}>
            <TouchableOpacity style={styles.navButton} onPress={goToPreviousDay}>
              <Ionicons name="chevron-back" size={24} color={Colors.textPrimary} />
            </TouchableOpacity>

            <View style={styles.dateInfo}>
              <Text style={styles.dateText}>
                {selectedDate.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}
              </Text>
              <Text style={styles.dayName}>
                {selectedDate.toLocaleDateString('ru-RU', { weekday: 'long' })}
              </Text>
            </View>

            <TouchableOpacity style={styles.navButton} onPress={goToNextDay}>
              <Ionicons name="chevron-forward" size={24} color={Colors.textPrimary} />
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.todayButton} 
              onPress={goToToday}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={Colors.gradients.primary}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.todayButtonGradient}
              >
                <Text style={styles.todayButtonText}>Сегодня</Text>
              </LinearGradient>
            </TouchableOpacity>
          </GlassCard>
        )}
      </View>

      {/* Контент */}
      {viewMode === 'month' ? (
        <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
          <Text style={styles.subtitle}>
            {selectedDate.toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' })}
          </Text>

          {/* Календарь месяца */}
          <GlassCard style={styles.calendarCard}>
            <View style={styles.calendar}>
              {calendarDays.map(({ day, dateObj, isToday, hasLessons }) => (
                <TouchableOpacity
                  key={day}
                  style={[
                    styles.dayCell,
                    isToday && styles.todayCell,
                    formatDate(selectedDate, 'yyyy-MM-dd') === formatDate(dateObj, 'yyyy-MM-dd') && styles.selectedCell,
                  ]}
                  onPress={() => {
                    setSelectedDate(dateObj);
                    setViewMode('day');
                  }}
                >
                  <Text
                    style={[
                      styles.dayText,
                      (isToday || formatDate(selectedDate, 'yyyy-MM-dd') === formatDate(dateObj, 'yyyy-MM-dd')) && styles.dayTextActive,
                    ]}
                  >
                    {day}
                  </Text>
                  {hasLessons && <View style={styles.dot} />}
                </TouchableOpacity>
              ))}
            </View>
          </GlassCard>

          <Text style={styles.hint}>
            💡 Нажмите на день, чтобы увидеть расписание
          </Text>
        </ScrollView>
      ) : (
        <View style={styles.dayView}>
          <TimeGrid
            date={selectedDate}
            lessons={lessonsForDate}
            onLessonPress={(lesson) => handleLessonPress(lesson.id)}
          />
        </View>
      )}

      {/* Модальное окно деталей урока */}
      <LessonDetailsModal
        visible={modalVisible}
        lesson={selectedLesson}
        onClose={() => {
          setModalVisible(false);
          setSelectedLesson(null);
        }}
        onEdit={() => {
          setModalVisible(false);
          // TODO: открыть форму редактирования
        }}
        onDelete={() => {
          setModalVisible(false);
          // TODO: удалить урок
        }}
        onChangeStatus={(status) => {
          // TODO: изменить статус урока
          console.log('Change status to:', status);
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 16,
    gap: 16,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
  },
  viewModeSwitch: {
    flexDirection: 'row',
    backgroundColor: Colors.glassLight + '20',
    borderRadius: 12,
    padding: 4,
  },
  viewModeButton: {
    padding: 8,
    borderRadius: 8,
  },
  viewModeButtonActive: {
    backgroundColor: Colors.primaryIndigo,
  },
  dateNav: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    gap: 12,
  },
  navButton: {
    padding: 8,
  },
  dateInfo: {
    flex: 1,
    alignItems: 'center',
  },
  dateText: {
    fontSize: 18,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
  },
  dayName: {
    fontSize: 14,
    color: Colors.textSecondary,
    textTransform: 'capitalize',
  },
  todayButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  todayButtonGradient: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  todayButtonText: {
    fontSize: 14,
    fontWeight: '600' as any,
    color: Colors.textPrimary,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  subtitle: {
    fontSize: 18,
    color: Colors.textSecondary,
    marginBottom: 24,
    textTransform: 'capitalize',
  },
  calendarCard: {
    padding: 16,
    marginBottom: 16,
  },
  calendar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  dayCell: {
    width: '13%',
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    borderRadius: 8,
  },
  todayCell: {
    backgroundColor: Colors.primaryIndigo + '33',
  },
  selectedCell: {
    backgroundColor: Colors.primaryIndigo,
  },
  dayText: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '600' as any,
  },
  dayTextActive: {
    color: Colors.textPrimary,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.secondaryGreen,
    marginTop: 2,
  },
  hint: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  dayView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  
  // Фильтры по студентам
  filterRow: {
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  filterContent: {
    paddingVertical: 4,
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: Colors.glassLight + '20',
    borderRadius: 20,
  },
  filterChipActive: {
    backgroundColor: Colors.primaryIndigo,
  },
  filterChipText: {
    fontSize: 13,
    fontWeight: '600' as any,
    color: Colors.textSecondary,
  },
  filterChipTextActive: {
    color: Colors.textPrimary,
  },
});
