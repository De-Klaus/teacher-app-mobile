import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../constants/colors';
import { FuturisticBackground } from '../components/FuturisticBackground';
import { TimeGrid } from '../components/TimeGrid';
import { LessonDetailsModal } from '../components/LessonDetailsModal';
import { CreateLessonModal, LessonFormData } from '../components/CreateLessonModal';
import { mockLessons, mockStudents } from '../utils/mockData';
import { Lesson } from '../types';

type ViewMode = 'day' | 'week';

const getStatusColor = (status: Lesson['status']) => {
  switch (status) {
    case 'SCHEDULED': return Colors.statusScheduled;
    case 'IN_PROGRESS': return Colors.statusInProgress;
    case 'COMPLETED': return Colors.statusCompleted;
    case 'CANCELLED': return Colors.statusCancelled;
    default: return Colors.textSecondary;
  }
};

export const CalendarScreen = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<ViewMode>('day');
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [detailsModalVisible, setDetailsModalVisible] = useState(false);
  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [selectedHour, setSelectedHour] = useState<number>(10);

  // Навигация по датам
  const goToPreviousDay = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() - 1);
    setSelectedDate(newDate);
  };

  const goToNextDay = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + 1);
    setSelectedDate(newDate);
  };

  const goToToday = () => setSelectedDate(new Date());

  // Фильтруем уроки по выбранной дате
  const selectedDateStr = selectedDate.toISOString().split('T')[0];
  const lessonsForDate = mockLessons
    .filter(lesson => {
      const lessonDate = new Date(lesson.scheduledAt).toISOString().split('T')[0];
      return lessonDate === selectedDateStr;
    })
    .map(lesson => {
      const lessonTime = new Date(lesson.scheduledAt);
      const endTime = new Date(lessonTime.getTime() + lesson.durationMinutes * 60000);
      
      const formatTime = (date: Date) => {
        return date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
      };

      return {
        id: lesson.id,
        title: lesson.topic,
        student: lesson.studentName || '',
        startTime: formatTime(lessonTime),
        endTime: formatTime(endTime),
        color: getStatusColor(lesson.status),
        fullLesson: lesson,
      };
    });

  // Открыть детали урока
  const handleLessonPress = (lessonBlock: any) => {
    const lesson = mockLessons.find(l => l.id === lessonBlock.id);
    if (lesson) {
      setSelectedLesson(lesson);
      setDetailsModalVisible(true);
    }
  };

  // Открыть форму создания урока
  const handleTimeSlotPress = (hour: number) => {
    setSelectedHour(hour);
    setCreateModalVisible(true);
  };

  // Создать урок
  const handleCreateLesson = (lessonData: LessonFormData) => {
    console.log('Создание урока:', lessonData);
    // Здесь будет API запрос
    alert('Урок создан! (это мок)');
  };

  // Действия с уроком
  const handleEditLesson = () => {
    alert('Редактирование урока (в разработке)');
    setDetailsModalVisible(false);
  };

  const handleDeleteLesson = () => {
    alert('Урок удалён! (это мок)');
    setDetailsModalVisible(false);
  };

  const handleChangeStatus = (status: Lesson['status']) => {
    console.log('Смена статуса на:', status);
    alert(`Статус изменён на: ${status} (это мок)`);
    setDetailsModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <FuturisticBackground />
      
      {/* Заголовок */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.title}>Календарь</Text>
            <Text style={styles.subtitle}>
              {selectedDate.toLocaleDateString('ru-RU', { 
                weekday: 'long', 
                day: 'numeric', 
                month: 'long' 
              })}
            </Text>
          </View>

          {/* Кнопка создания урока */}
          <TouchableOpacity 
            style={styles.addButton}
            onPress={() => setCreateModalVisible(true)}
          >
            <LinearGradient
              colors={Colors.gradients.primary}
              style={styles.addButtonGradient}
            >
              <Ionicons name="add" size={24} color={Colors.textPrimary} />
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Навигация по датам */}
        <View style={styles.dateNav}>
          <TouchableOpacity 
            style={styles.navButton} 
            onPress={goToPreviousDay}
            activeOpacity={0.7}
          >
            <Ionicons name="chevron-back" size={24} color={Colors.textPrimary} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.todayButton} 
            onPress={goToToday}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={[Colors.primaryIndigo + '40', Colors.primaryIndigo + '20']}
              style={styles.todayButtonGradient}
            >
              <Text style={styles.todayButtonText}>Сегодня</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.navButton} 
            onPress={goToNextDay}
            activeOpacity={0.7}
          >
            <Ionicons name="chevron-forward" size={24} color={Colors.textPrimary} />
          </TouchableOpacity>
        </View>

        {/* Счётчик уроков */}
        <View style={styles.lessonCount}>
          <Ionicons name="book" size={16} color={Colors.primaryIndigo} />
          <Text style={styles.lessonCountText}>
            {lessonsForDate.length} {lessonsForDate.length === 1 ? 'урок' : 'уроков'}
          </Text>
        </View>
      </View>

      {/* Временная сетка */}
      <TimeGrid
        date={selectedDate}
        lessons={lessonsForDate}
        onLessonPress={handleLessonPress}
        onTimeSlotPress={handleTimeSlotPress}
      />

      {/* Модальные окна */}
      <LessonDetailsModal
        visible={detailsModalVisible}
        lesson={selectedLesson}
        onClose={() => setDetailsModalVisible(false)}
        onEdit={handleEditLesson}
        onDelete={handleDeleteLesson}
        onChangeStatus={handleChangeStatus}
      />

      <CreateLessonModal
        visible={createModalVisible}
        onClose={() => setCreateModalVisible(false)}
        onSave={handleCreateLesson}
        students={mockStudents}
        selectedDate={selectedDate}
        selectedHour={selectedHour}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 16,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    textTransform: 'capitalize',
  },
  addButton: {
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: Colors.primaryIndigo,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 10,
  },
  addButtonGradient: {
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateNav: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  navButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  todayButton: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  todayButtonGradient: {
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  todayButtonText: {
    fontSize: 14,
    fontWeight: '700' as any,
    color: Colors.primaryIndigo,
  },
  lessonCount: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: Colors.primaryIndigo + '20',
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  lessonCountText: {
    fontSize: 13,
    fontWeight: '600' as any,
    color: Colors.primaryIndigo,
  },
});

