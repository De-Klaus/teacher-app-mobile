import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../constants/colors';
import { FuturisticBackground } from '../components/FuturisticBackground';
import { GlassCard } from '../components/GlassCard';
import { LessonCard } from '../components/LessonCard';
import { LessonDetailsModal } from '../components/LessonDetailsModal';
import { mockStats, mockTeacher } from '../utils/mockData';
import { Lesson } from '../types';
import { getAllLessons, LessonDto } from '../services/lessonsService';

export const HomeScreen = () => {
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [filterStatus, setFilterStatus] = useState<'all' | 'upcoming' | 'completed'>('upcoming');
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const currentDate = new Date();
  const greeting = currentDate.getHours() < 12 ? 'Доброе утро' : currentDate.getHours() < 18 ? 'Добрый день' : 'Добрый вечер';
  const stats = mockStats;

  // Загрузка уроков
  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const page = await getAllLessons(0, 50);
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
      } catch (e: any) {
        if (mounted) setError(e?.message || 'Не удалось загрузить уроки');
      } finally {
        if (mounted) setIsLoading(false);
      }
    };
    load();
    return () => { mounted = false; };
  }, []);

  // Фильтрация уроков
  const getFilteredLessons = () => {
    const now = new Date();
    
    switch (filterStatus) {
      case 'upcoming':
        return lessons
          .filter(lesson => new Date(lesson.scheduledAt) > now)
          .sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime())
          .slice(0, 10);
      case 'completed':
        return lessons
          .filter(lesson => lesson.status === 'COMPLETED')
          .sort((a, b) => new Date(b.scheduledAt).getTime() - new Date(a.scheduledAt).getTime())
          .slice(0, 10);
      default:
        return lessons
          .sort((a, b) => new Date(b.scheduledAt).getTime() - new Date(a.scheduledAt).getTime())
          .slice(0, 10);
    }
  };

  const filteredLessons = getFilteredLessons();

  const handleLessonPress = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    setModalVisible(true);
  };

  const handleEditLesson = () => {
    alert('Редактирование урока (в разработке)');
    setModalVisible(false);
  };

  const handleDeleteLesson = () => {
    alert('Урок удалён! (это мок)');
    setModalVisible(false);
  };

  const handleChangeStatus = (status: Lesson['status']) => {
    console.log('Смена статуса на:', status);
    alert(`Статус изменён на: ${status} (это мок)`);
    setModalVisible(false);
  };

  const filterButtons = [
    { id: 'upcoming', label: 'Предстоящие', icon: 'time' },
    { id: 'all', label: 'Все', icon: 'list' },
    { id: 'completed', label: 'Завершённые', icon: 'checkmark-circle' },
  ];

  return (
    <View style={styles.container}>
      <FuturisticBackground />
      <ScrollView 
        style={styles.scrollView} 
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Заголовок с приветствием */}
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text style={styles.greeting}>{greeting}! 👋</Text>
            <Text style={styles.title}>{mockTeacher.firstName} {mockTeacher.lastName}</Text>
          </View>
          <LinearGradient
            colors={Colors.gradients.primary}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.avatar}
          >
            <Text style={styles.avatarText}>
              {mockTeacher.firstName[0]}{mockTeacher.lastName[0]}
            </Text>
          </LinearGradient>
        </View>

        {/* Мини статистика */}
        <View style={styles.statsRow}>
          <GlassCard style={styles.statCard}>
            <View style={styles.statIcon}>
              <Ionicons name="calendar" size={20} color={Colors.primaryIndigo} />
            </View>
            <Text style={styles.statValue}>{stats.todayLessons}</Text>
            <Text style={styles.statLabel}>Сегодня</Text>
          </GlassCard>

          <GlassCard style={styles.statCard}>
            <View style={styles.statIcon}>
              <Ionicons name="checkmark-circle" size={20} color={Colors.statusCompleted} />
            </View>
            <Text style={styles.statValue}>{stats.completedLessons}</Text>
            <Text style={styles.statLabel}>Завершено</Text>
          </GlassCard>

          <GlassCard style={styles.statCard}>
            <View style={styles.statIcon}>
              <Ionicons name="people" size={20} color={Colors.secondaryGreen} />
            </View>
            <Text style={styles.statValue}>{stats.activeStudents}</Text>
            <Text style={styles.statLabel}>Студентов</Text>
          </GlassCard>

          <GlassCard style={styles.statCard}>
            <View style={styles.statIcon}>
              <Ionicons name="cash" size={20} color={Colors.accentPurple} />
            </View>
            <Text style={styles.statValue}>₽{(stats.totalEarnings / 1000).toFixed(0)}K</Text>
            <Text style={styles.statLabel}>Доход</Text>
          </GlassCard>
        </View>

        {/* Фильтры */}
        <View style={styles.filtersSection}>
          <Text style={styles.sectionTitle}>Мои уроки</Text>
          <View style={styles.filters}>
            {filterButtons.map((btn) => (
              <TouchableOpacity
                key={btn.id}
                style={[
                  styles.filterButton,
                  filterStatus === btn.id && styles.filterButtonActive,
                ]}
                onPress={() => setFilterStatus(btn.id as any)}
                activeOpacity={0.7}
              >
                <Ionicons
                  name={btn.icon as any}
                  size={18}
                  color={filterStatus === btn.id ? Colors.textPrimary : Colors.textSecondary}
                />
                <Text
                  style={[
                    styles.filterButtonText,
                    filterStatus === btn.id && styles.filterButtonTextActive,
                  ]}
                >
                  {btn.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Список уроков */}
        <View style={styles.lessonsSection}>
          <View style={styles.lessonHeader}>
            <Text style={styles.lessonCount}>
              {filteredLessons.length} {filteredLessons.length === 1 ? 'урок' : 'уроков'}
            </Text>
          </View>

          {isLoading ? (
            <GlassCard style={styles.emptyCard}><Text style={styles.emptyText}>Загрузка...</Text></GlassCard>
          ) : error ? (
            <GlassCard style={styles.emptyCard}><Text style={styles.emptyText}>{error}</Text></GlassCard>
          ) : filteredLessons.length > 0 ? (
            filteredLessons.map(lesson => (
              <LessonCard
                key={lesson.id}
                lesson={lesson}
                onPress={() => handleLessonPress(lesson)}
              />
            ))
          ) : (
            <GlassCard style={styles.emptyCard}>
              <Text style={styles.emptyIcon}>📚</Text>
              <Text style={styles.emptyTitle}>Уроков нет</Text>
              <Text style={styles.emptyText}>
                {filterStatus === 'upcoming' && 'Нет предстоящих уроков'}
                {filterStatus === 'completed' && 'Нет завершённых уроков'}
                {filterStatus === 'all' && 'Создайте первый урок в календаре'}
              </Text>
            </GlassCard>
          )}
        </View>

        {/* Пустое место снизу */}
        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* Модальное окно деталей урока */}
      <LessonDetailsModal
        visible={modalVisible}
        lesson={selectedLesson}
        onClose={() => setModalVisible(false)}
        onEdit={handleEditLesson}
        onDelete={handleDeleteLesson}
        onChangeStatus={handleChangeStatus}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingTop: 60,
  },
  
  // Заголовок
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  headerText: {
    flex: 1,
  },
  greeting: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 16,
  },
  avatarText: {
    fontSize: 22,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
  },

  // Статистика
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 32,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 8,
    gap: 4,
  },
  statIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '800' as any,
    color: Colors.textPrimary,
  },
  statLabel: {
    fontSize: 10,
    color: Colors.textSecondary,
    textAlign: 'center',
  },

  // Фильтры
  filtersSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
    marginBottom: 16,
  },
  filters: {
    flexDirection: 'row',
    gap: 8,
  },
  filterButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  filterButtonActive: {
    backgroundColor: Colors.primaryIndigo,
  },
  filterButtonText: {
    fontSize: 13,
    fontWeight: '600' as any,
    color: Colors.textSecondary,
  },
  filterButtonTextActive: {
    color: Colors.textPrimary,
  },

  // Уроки
  lessonsSection: {
    marginBottom: 20,
  },
  lessonHeader: {
    marginBottom: 12,
  },
  lessonCount: {
    fontSize: 14,
    fontWeight: '600' as any,
    color: Colors.textSecondary,
  },

  // Empty state
  emptyCard: {
    padding: 40,
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  
  bottomSpacer: {
    height: 20,
  },
});
