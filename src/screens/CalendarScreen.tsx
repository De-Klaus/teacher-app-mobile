import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../constants/colors';
import { FuturisticBackground } from '../components/FuturisticBackground';
import { TimeGrid } from '../components/TimeGrid';
import { WeekGrid } from '../components/WeekGrid';
import { MonthGrid } from '../components/MonthGrid';
import { LessonDetailsModal } from '../components/LessonDetailsModal';
import { CreateLessonModal, LessonFormData } from '../components/CreateLessonModal';
import { mockLessons, mockStudents } from '../utils/mockData';
import { Lesson } from '../types';

type ViewMode = 'day' | 'week' | 'month';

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
  const goToPrevious = () => {
    const newDate = new Date(selectedDate);
    if (viewMode === 'day') {
      newDate.setDate(newDate.getDate() - 1);
    } else if (viewMode === 'week') {
      newDate.setDate(newDate.getDate() - 7);
    } else {
      newDate.setMonth(newDate.getMonth() - 1);
    }
    setSelectedDate(newDate);
  };

  const goToNext = () => {
    const newDate = new Date(selectedDate);
    if (viewMode === 'day') {
      newDate.setDate(newDate.getDate() + 1);
    } else if (viewMode === 'week') {
      newDate.setDate(newDate.getDate() + 7);
    } else {
      newDate.setMonth(newDate.getMonth() + 1);
    }
    setSelectedDate(newDate);
  };

  const goToToday = () => setSelectedDate(new Date());

  // Получить даты недели
  const getWeekDates = () => {
    const dates: Date[] = [];
    const current = new Date(selectedDate);
    
    // Находим понедельник текущей недели
    const dayOfWeek = current.getDay();
    const diff = dayOfWeek === 0 ? -6 : 1 - dayOfWeek; // Если воскресенье, то -6, иначе смещение к понедельнику
    current.setDate(current.getDate() + diff);
    
    // Генерируем 7 дней
    for (let i = 0; i < 7; i++) {
      dates.push(new Date(current));
      current.setDate(current.getDate() + 1);
    }
    
    return dates;
  };

  // Фильтруем уроки
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  };

  const prepareLesson = (lesson: Lesson) => {
    const lessonTime = new Date(lesson.scheduledAt);
    const endTime = new Date(lessonTime.getTime() + lesson.durationMinutes * 60000);

    return {
      id: lesson.id,
      title: lesson.topic,
      student: lesson.studentName || '',
      startTime: formatTime(lessonTime),
      endTime: formatTime(endTime),
      color: getStatusColor(lesson.status),
      date: lessonTime.toISOString().split('T')[0],
      fullLesson: lesson,
    };
  };

  // Для дня
  const selectedDateStr = selectedDate.toISOString().split('T')[0];
  const lessonsForDate = mockLessons
    .filter(lesson => {
      const lessonDate = new Date(lesson.scheduledAt).toISOString().split('T')[0];
      return lessonDate === selectedDateStr;
    })
    .map(prepareLesson);

  // Для недели
  const weekDates = getWeekDates();
  const weekDateStrs = weekDates.map(d => d.toISOString().split('T')[0]);
  const lessonsForWeek = mockLessons
    .filter(lesson => {
      const lessonDate = new Date(lesson.scheduledAt).toISOString().split('T')[0];
      return weekDateStrs.includes(lessonDate);
    })
    .map(prepareLesson);

  // Для месяца
  const lessonsForMonth = mockLessons
    .filter(lesson => {
      const lessonDate = new Date(lesson.scheduledAt);
      return lessonDate.getFullYear() === selectedDate.getFullYear() &&
             lessonDate.getMonth() === selectedDate.getMonth();
    })
    .map(prepareLesson);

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

  const handleTimeSlotPressWithDate = (date: Date, hour: number) => {
    setSelectedDate(date);
    setSelectedHour(hour);
    setCreateModalVisible(true);
  };

  // Обработчик нажатия на день в месячном виде
  const handleDayPress = (date: Date) => {
    setSelectedDate(date);
    setViewMode('day');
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
          <View style={styles.headerLeft}>
            <Text style={styles.title}>Календарь</Text>
            <Text style={styles.subtitle}>
              {viewMode === 'day' 
                ? selectedDate.toLocaleDateString('ru-RU', { 
                    weekday: 'long', 
                    day: 'numeric', 
                    month: 'long' 
                  })
                : viewMode === 'week'
                ? `${weekDates[0].getDate()} - ${weekDates[6].getDate()} ${weekDates[0].toLocaleDateString('ru-RU', { month: 'long' })}`
                : selectedDate.toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' })
              }
            </Text>
          </View>

          <View style={styles.headerRight}>
            {/* Переключатель режима */}
            <View style={styles.viewModeSwitch}>
              <TouchableOpacity
                style={[styles.viewModeButton, viewMode === 'day' && styles.viewModeButtonActive]}
                onPress={() => setViewMode('day')}
                activeOpacity={0.7}
              >
                <Ionicons
                  name="today"
                  size={18}
                  color={viewMode === 'day' ? Colors.textPrimary : Colors.textSecondary}
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.viewModeButton, viewMode === 'week' && styles.viewModeButtonActive]}
                onPress={() => setViewMode('week')}
                activeOpacity={0.7}
              >
                <Ionicons
                  name="reorder-four"
                  size={18}
                  color={viewMode === 'week' ? Colors.textPrimary : Colors.textSecondary}
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.viewModeButton, viewMode === 'month' && styles.viewModeButtonActive]}
                onPress={() => setViewMode('month')}
                activeOpacity={0.7}
              >
                <Ionicons
                  name="calendar-outline"
                  size={18}
                  color={viewMode === 'month' ? Colors.textPrimary : Colors.textSecondary}
                />
              </TouchableOpacity>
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
        </View>

        {/* Навигация по датам */}
        <View style={styles.dateNav}>
          <TouchableOpacity 
            style={styles.navButton} 
            onPress={goToPrevious}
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
            onPress={goToNext}
            activeOpacity={0.7}
          >
            <Ionicons name="chevron-forward" size={24} color={Colors.textPrimary} />
          </TouchableOpacity>
        </View>

        {/* Счётчик уроков */}
        <View style={styles.lessonCount}>
          <Ionicons name="book" size={16} color={Colors.primaryIndigo} />
          <Text style={styles.lessonCountText}>
            {viewMode === 'day' 
              ? `${lessonsForDate.length} ${lessonsForDate.length === 1 ? 'урок' : 'уроков'}`
              : viewMode === 'week'
              ? `${lessonsForWeek.length} ${lessonsForWeek.length === 1 ? 'урок' : 'уроков'} на неделе`
              : `${lessonsForMonth.length} ${lessonsForMonth.length === 1 ? 'урок' : 'уроков'} в месяце`
            }
          </Text>
        </View>
      </View>

      {/* Временная сетка */}
      {viewMode === 'day' ? (
        <TimeGrid
          date={selectedDate}
          lessons={lessonsForDate}
          onLessonPress={handleLessonPress}
          onTimeSlotPress={handleTimeSlotPress}
        />
      ) : viewMode === 'week' ? (
        <WeekGrid
          weekDates={weekDates}
          lessons={lessonsForWeek}
          onLessonPress={handleLessonPress}
          onTimeSlotPress={handleTimeSlotPressWithDate}
        />
      ) : (
        <MonthGrid
          year={selectedDate.getFullYear()}
          month={selectedDate.getMonth()}
          lessons={lessonsForMonth}
          onDayPress={handleDayPress}
        />
      )}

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
  headerLeft: {
    flex: 1,
  },
  headerRight: {
    flexDirection: 'row',
    gap: 12,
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
  viewModeSwitch: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 4,
  },
  viewModeButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  viewModeButtonActive: {
    backgroundColor: Colors.primaryIndigo,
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

