import React, { useState, useRef, useMemo, useCallback, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, PanResponder, Animated, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../constants/colors';
import { FuturisticBackground } from '../components/FuturisticBackground';
import { TimeGrid } from '../components/TimeGrid';
import { WeekGrid } from '../components/WeekGrid';
import { MonthGrid } from '../components/MonthGrid';
import { LessonDetailsModal } from '../components/LessonDetailsModal';
import { CreateLessonModal, LessonFormData } from '../components/CreateLessonModal';
import { getTeacherByUserId, getStudentsByTeacherId, StudentDto } from '../services/teacherService';
import { authService } from '../services/authService';
import { Lesson } from '../types';
import { getAllLessons, LessonDto, createLesson } from '../services/lessonsService';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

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
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [students, setStudents] = useState<StudentDto[]>([]);

  // Загрузка уроков из API
  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const page = await getAllLessons(0, 200);
        const mapped: Lesson[] = (page.content || []).map((l: LessonDto) => {
          const statusName = (l.status?.name || 'SCHEDULED').toUpperCase();
          const normalizedStatus = statusName === 'CANCELED' ? 'CANCELLED' : (statusName as Lesson['status']);
          return {
            id: String(l.id),
            lessonId: l.id,
            topic: l.topic,
            scheduledAt: l.scheduledAt,
            durationMinutes: l.durationMinutes,
            status: normalizedStatus,
            studentName: l.studentName || '',
            price: typeof l.price === 'number' ? l.price : 0,
            studentId: '',
            teacherId: '',
          } as Lesson;
        });
        if (mounted) setLessons(mapped);
        // load students by teacher id
        const current = await authService.fetchCurrentUserFromToken();
        if (current) {
          const t = await getTeacherByUserId(current.id, authService.getCurrentToken());
          if (t?.id != null && mounted) {
            const list = await getStudentsByTeacherId(t.id, authService.getCurrentToken());
            if (mounted) setStudents(list);
          }
        }
      } catch (e: any) {
        if (mounted) setError(e?.message || 'Не удалось загрузить уроки');
      } finally {
        if (mounted) setIsLoading(false);
      }
    };
    load();
    return () => { mounted = false; };
  }, []);

  // Анимация свайпа
  const translateX = useRef(new Animated.Value(0)).current;
  const [isAnimating, setIsAnimating] = useState(false);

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

  // Анимация и навигация
  const animateAndNavigate = useCallback((direction: 'left' | 'right') => {
    setIsAnimating(true);
    const toValue = direction === 'left' ? -SCREEN_WIDTH : SCREEN_WIDTH;
    
    Animated.timing(translateX, {
      toValue,
      duration: 200,
      useNativeDriver: true,
    }).start(() => {
      translateX.setValue(0);
      
      // Выполняем навигацию после анимации
      const newDate = new Date(selectedDate);
      if (direction === 'left') {
        // Следующий
        if (viewMode === 'day') {
          newDate.setDate(newDate.getDate() + 1);
        } else if (viewMode === 'week') {
          newDate.setDate(newDate.getDate() + 7);
        } else {
          newDate.setMonth(newDate.getMonth() + 1);
        }
      } else {
        // Предыдущий
        if (viewMode === 'day') {
          newDate.setDate(newDate.getDate() - 1);
        } else if (viewMode === 'week') {
          newDate.setDate(newDate.getDate() - 7);
        } else {
          newDate.setMonth(newDate.getMonth() - 1);
        }
      }
      setSelectedDate(newDate);
      setIsAnimating(false);
    });
  }, [translateX, selectedDate, viewMode]);

  // Свайп-навигация с анимацией
  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (evt, gestureState) => {
          return Math.abs(gestureState.dx) > 10;
        },
        onPanResponderGrant: () => {
          translateX.setOffset(0);
        },
        onPanResponderMove: (evt, gestureState) => {
          if (isAnimating) return;
          // Ограничиваем движение
          const maxMove = SCREEN_WIDTH * 0.3;
          const clampedDx = Math.max(-maxMove, Math.min(maxMove, gestureState.dx));
          translateX.setValue(clampedDx);
        },
        onPanResponderRelease: (evt, gestureState) => {
          if (isAnimating) return;
          
          const threshold = 50;
          
          if (gestureState.dx > threshold) {
            // Свайп вправо - назад (предыдущий)
            animateAndNavigate('right');
          } else if (gestureState.dx < -threshold) {
            // Свайп влево - вперёд (следующий)
            animateAndNavigate('left');
          } else {
            // Возврат на место
            Animated.spring(translateX, {
              toValue: 0,
              useNativeDriver: true,
              tension: 100,
              friction: 10,
            }).start();
          }
        },
      }),
    [isAnimating, translateX, animateAndNavigate]
  );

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
  const lessonsForDate = lessons
    .filter(lesson => {
      const lessonDate = new Date(lesson.scheduledAt).toISOString().split('T')[0];
      return lessonDate === selectedDateStr;
    })
    .map(prepareLesson);

  // Для недели
  const weekDates = getWeekDates();
  const weekDateStrs = weekDates.map(d => d.toISOString().split('T')[0]);
  const lessonsForWeek = lessons
    .filter(lesson => {
      const lessonDate = new Date(lesson.scheduledAt).toISOString().split('T')[0];
      return weekDateStrs.includes(lessonDate);
    })
    .map(prepareLesson);

  // Для месяца
  const lessonsForMonth = lessons
    .filter(lesson => {
      const lessonDate = new Date(lesson.scheduledAt);
      return lessonDate.getFullYear() === selectedDate.getFullYear() &&
             lessonDate.getMonth() === selectedDate.getMonth();
    })
    .map(prepareLesson);

  // Открыть детали урока
  const handleLessonPress = (lessonBlock: any) => {
    const lesson = lessons.find(l => l.id === lessonBlock.id);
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

  // Обработчик нажатия на день в месячном виде (переход на неделю)
  const handleWeekPress = (date: Date) => {
    setSelectedDate(date);
    setViewMode('week');
  };

  // Обработчик нажатия на день в недельном виде (переход на день)
  const handleDayPressFromWeek = (date: Date) => {
    setSelectedDate(date);
    setViewMode('day');
  };

  // Обработчик нажатия на день (используется в дневном виде)
  const handleDayPress = (date: Date) => {
    setSelectedDate(date);
    setViewMode('day');
  };

  // Создать урок
  const handleCreateLesson = async (lessonData: LessonFormData) => {
    try {
      // Получаем teacherId текущего пользователя
      const current = await authService.fetchCurrentUserFromToken();
      if (!current) throw new Error('Не удалось определить пользователя');
      const teacher = await getTeacherByUserId(current.id, authService.getCurrentToken());
      if (!teacher?.id) throw new Error('Не найден учитель');

      const scheduled = new Date(lessonData.scheduledAt);
      const iso = new Date(
        Date.UTC(
          scheduled.getFullYear(),
          scheduled.getMonth(),
          scheduled.getDate(),
          scheduled.getHours(),
          scheduled.getMinutes(),
          0,
          0,
        ),
      )
        .toISOString()
        .slice(0, 19); // YYYY-MM-DDTHH:mm:ss

      const body: any = {
        studentId: Number(lessonData.studentId),
        teacherId: Number(teacher.id),
        scheduledAt: iso,
        durationMinutes: lessonData.durationMinutes,
        topic: lessonData.topic,
        homework: null,
      };
      if (typeof lessonData.price === 'number') {
        body.price = Number(lessonData.price);
      }
      await createLesson(body, authService.getCurrentToken());

      // Обновляем список уроков
      const page = await getAllLessons(0, 200);
      const mapped: Lesson[] = (page.content || []).map((l: LessonDto) => {
        const statusName = (l.status?.name || 'SCHEDULED').toUpperCase();
        const normalizedStatus = statusName === 'CANCELED' ? 'CANCELLED' : (statusName as Lesson['status']);
        return {
          id: String(l.id),
          lessonId: l.id,
          topic: l.topic,
          scheduledAt: l.scheduledAt,
          durationMinutes: l.durationMinutes,
          status: normalizedStatus,
          studentName: l.studentName || '',
          price: typeof l.price === 'number' ? l.price : 0,
          studentId: '',
          teacherId: '',
        } as Lesson;
      });
      setLessons(mapped);
    } catch (e: any) {
      // Повторная попытка: если сервер упал из-за отсутствия price, попробуем отправить цену
      try {
        const current = await authService.fetchCurrentUserFromToken();
        const teacher = current ? await getTeacherByUserId(current.id, authService.getCurrentToken()) : null;
        const scheduled = new Date(lessonData.scheduledAt);
        const iso = new Date(Date.UTC(
          scheduled.getFullYear(),
          scheduled.getMonth(),
          scheduled.getDate(),
          scheduled.getHours(),
          scheduled.getMinutes(),
          0, 0)).toISOString().slice(0,19);
        const student = students.find(s => String(s.id) === String(lessonData.studentId));
        const fallbackPrice = (student && (student as any).agreedRate != null)
          ? Number((student as any).agreedRate)
          : (typeof (lessonData as any).price === 'number' ? Number((lessonData as any).price) : 0);
        const bodyRetry: any = {
          studentId: Number(lessonData.studentId),
          teacherId: teacher?.id ? Number(teacher.id) : undefined,
          scheduledAt: iso,
          durationMinutes: lessonData.durationMinutes,
          topic: lessonData.topic,
          homework: null,
          price: Math.max(1, Math.round(fallbackPrice || 1)),
        };
        await createLesson(bodyRetry, authService.getCurrentToken());
        const page = await getAllLessons(0, 200);
        const mapped: Lesson[] = (page.content || []).map((l: LessonDto) => {
          const statusName = (l.status?.name || 'SCHEDULED').toUpperCase();
          const normalizedStatus = statusName === 'CANCELED' ? 'CANCELLED' : (statusName as Lesson['status']);
          return {
            id: String(l.id),
            lessonId: l.id,
            topic: l.topic,
            scheduledAt: l.scheduledAt,
            durationMinutes: l.durationMinutes,
            status: normalizedStatus,
            studentName: l.studentName || '',
            price: typeof l.price === 'number' ? l.price : 0,
            studentId: '',
            teacherId: '',
          } as Lesson;
        });
        setLessons(mapped);
      } catch (e2: any) {
        alert(e2?.message || 'Не удалось создать урок');
      }
    }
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

  // Переключение режима с возвратом к текущей дате
  const switchToViewMode = (mode: ViewMode) => {
    setViewMode(mode);
    setSelectedDate(new Date()); // Возврат к сегодняшней дате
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
                onPress={() => switchToViewMode('day')}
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
                onPress={() => switchToViewMode('week')}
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
                onPress={() => switchToViewMode('month')}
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

      {/* Временная сетка с свайпом */}
      <Animated.View 
        style={[
          styles.gridContainer,
          {
            transform: [{ translateX }],
          },
        ]} 
        {...panResponder.panHandlers}
      >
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
            onDayPress={handleDayPressFromWeek}
          />
        ) : (
          <MonthGrid
            year={selectedDate.getFullYear()}
            month={selectedDate.getMonth()}
            lessons={lessonsForMonth}
            onDayPress={handleDayPress}
            onWeekPress={handleWeekPress}
            onLessonPress={handleLessonPress}
          />
        )}
      </Animated.View>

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
        students={students.map(s => ({
          id: String(s.id),
          studentId: Number(s.id),
          userId: String(s.userId),
          firstName: s.firstName,
          lastName: s.lastName,
          middleName: '',
          birthDate: (s as any).birthDate || '',
          phoneNumber: (s as any).phoneNumber || '',
          city: (s as any).city || '',
          timeZone: (s as any).timeZone || '',
          grade: (s as any).grade || 0,
          school: (s as any).school || '',
          status: ((s as any).status || 'ACTIVE'),
          agreedRate: (s as any).agreedRate != null ? Number((s as any).agreedRate) : undefined,
        }))}
        selectedDate={selectedDate}
        selectedHour={selectedHour}
        teacherTimeZone={undefined}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gridContainer: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 60,
    paddingBottom: 8,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  headerLeft: {
    flex: 1,
  },
  headerRight: {
    flexDirection: 'row',
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 12,
    color: Colors.textSecondary,
    textTransform: 'capitalize',
  },
  viewModeSwitch: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 10,
    padding: 3,
  },
  viewModeButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 7,
  },
  viewModeButtonActive: {
    backgroundColor: Colors.primaryIndigo,
  },
  addButton: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: Colors.primaryIndigo,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.6,
    shadowRadius: 12,
    elevation: 8,
  },
  addButtonGradient: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lessonCount: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: Colors.primaryIndigo + '20',
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  lessonCountText: {
    fontSize: 11,
    fontWeight: '600' as any,
    color: Colors.primaryIndigo,
  },
});

