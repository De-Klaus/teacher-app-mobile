import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../constants/colors';
import { FuturisticBackground } from '../components/FuturisticBackground';
import { GlassCard } from '../components/GlassCard';
import { StatCard } from '../components/StatCard';
import { LessonCard } from '../components/LessonCard';
import { mockLessons } from '../utils/mockData';

export const HomeScreen = () => {
  const currentDate = new Date();
  const greeting = currentDate.getHours() < 12 ? 'Доброе утро' : currentDate.getHours() < 18 ? 'Добрый день' : 'Добрый вечер';
  const todayLessons = (mockLessons || []).slice(0, 3);

  const quickActions = [
    { icon: 'add-circle', label: 'Новый урок', color: Colors.primaryIndigo },
    { icon: 'calendar', label: 'Расписание', color: Colors.accentBlue },
    { icon: 'people', label: 'Студенты', color: Colors.secondaryGreen },
    { icon: 'stats-chart', label: 'Отчёты', color: Colors.accentPurple },
  ];

  return (
    <View style={styles.container}>
      <FuturisticBackground />
      <ScrollView 
        style={styles.scrollView} 
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Красивый заголовок с аватаром */}
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text style={styles.greeting}>{greeting}! 👋</Text>
            <Text style={styles.title}>Александр Иванов</Text>
            <Text style={styles.subtitle}>
              {currentDate.toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' })}
            </Text>
          </View>
          <LinearGradient
            colors={Colors.gradients.primary}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.avatar}
          >
            <Text style={styles.avatarText}>АИ</Text>
          </LinearGradient>
        </View>

        {/* Быстрые действия */}
        <View style={styles.quickActionsContainer}>
          <Text style={styles.quickActionsTitle}>Быстрые действия</Text>
          <View style={styles.quickActions}>
            {quickActions.map((action, index) => (
              <TouchableOpacity key={index} style={styles.quickActionButton}>
                <GlassCard style={styles.quickActionCard}>
                  <View style={[styles.quickActionIcon, { backgroundColor: action.color + '33' }]}>
                    <Ionicons name={action.icon as any} size={24} color={action.color} />
                  </View>
                  <Text style={styles.quickActionLabel}>{action.label}</Text>
                </GlassCard>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Статистика с красивым заголовком */}
        <View style={styles.statsSection}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>Статистика</Text>
              <Text style={styles.sectionSubtitle}>Ваши показатели за сегодня</Text>
            </View>
            <TouchableOpacity style={styles.seeAllButton}>
              <Text style={styles.seeAllText}>Подробнее</Text>
              <Ionicons name="chevron-forward" size={16} color={Colors.primaryIndigo} />
            </TouchableOpacity>
          </View>
          
          <View style={styles.statsGrid}>
            <View style={styles.statsRow}>
              <StatCard
                icon="calendar"
                title="Уроков сегодня"
                value="5"
                color={Colors.primaryIndigo}
              />
              <StatCard
                icon="checkmark-circle"
                title="Завершено"
                value="12"
                color={Colors.statusCompleted}
              />
            </View>
            <View style={styles.statsRow}>
              <StatCard
                icon="people"
                title="Студентов"
                value="24"
                color={Colors.secondaryGreen}
              />
              <StatCard
                icon="cash"
                title="Доход"
                value="₽15,600"
                color={Colors.accentPurple}
              />
            </View>
          </View>
        </View>

        {/* Следующий урок - большая карточка */}
        {todayLessons.length > 0 && (
          <View style={styles.nextLessonSection}>
            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionTitle}>Следующий урок</Text>
                <Text style={styles.sectionSubtitle}>Начало через 15 минут</Text>
              </View>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>Скоро</Text>
              </View>
            </View>
            
            <GlassCard style={styles.nextLessonCard}>
              <LinearGradient
                colors={Colors.gradients.primary}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.nextLessonGradient}
              >
                <View style={styles.nextLessonHeader}>
                  <View style={styles.nextLessonIcon}>
                    <Ionicons name="book" size={28} color={Colors.textPrimary} />
                  </View>
                  <View style={styles.nextLessonInfo}>
                    <Text style={styles.nextLessonSubject}>{todayLessons[0].subject}</Text>
                    <Text style={styles.nextLessonStudent}>{todayLessons[0].studentName}</Text>
                  </View>
                </View>
                
                <View style={styles.nextLessonDetails}>
                  <View style={styles.nextLessonDetail}>
                    <Ionicons name="time" size={18} color={Colors.textSecondary} />
                    <Text style={styles.nextLessonDetailText}>
                      {new Date(todayLessons[0].scheduledAt).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}
                    </Text>
                  </View>
                  <View style={styles.nextLessonDetail}>
                    <Ionicons name="hourglass" size={18} color={Colors.textSecondary} />
                    <Text style={styles.nextLessonDetailText}>{todayLessons[0].duration} мин</Text>
                  </View>
                </View>

                <TouchableOpacity style={styles.startLessonButton}>
                  <Text style={styles.startLessonButtonText}>Начать урок</Text>
                  <Ionicons name="arrow-forward" size={20} color={Colors.textPrimary} />
                </TouchableOpacity>
              </LinearGradient>
            </GlassCard>
          </View>
        )}

        {/* Остальные уроки */}
        {todayLessons.length > 1 && (
          <View style={styles.upcomingSection}>
            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionTitle}>Ближайшие уроки</Text>
                <Text style={styles.sectionSubtitle}>
                  Ещё {todayLessons.length - 1} {todayLessons.length - 1 === 1 ? 'урок' : 'урока'}
                </Text>
              </View>
              <TouchableOpacity style={styles.seeAllButton}>
                <Text style={styles.seeAllText}>Все уроки</Text>
                <Ionicons name="chevron-forward" size={16} color={Colors.primaryIndigo} />
              </TouchableOpacity>
            </View>

            {todayLessons.slice(1).map(lesson => (
              <LessonCard
                key={lesson.id}
                lesson={lesson}
                onPress={() => console.log('Открыть урок:', lesson.id)}
              />
            ))}
          </View>
        )}

        {/* Пустое место снизу */}
        <View style={styles.bottomSpacer} />
      </ScrollView>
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
    marginBottom: 32,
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
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    textTransform: 'capitalize',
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

  // Быстрые действия
  quickActionsContainer: {
    marginBottom: 32,
  },
  quickActionsTitle: {
    fontSize: 18,
    fontWeight: '600' as any,
    color: Colors.textPrimary,
    marginBottom: 16,
  },
  quickActions: {
    flexDirection: 'row',
    gap: 12,
  },
  quickActionButton: {
    flex: 1,
  },
  quickActionCard: {
    padding: 16,
    alignItems: 'center',
    gap: 8,
  },
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickActionLabel: {
    fontSize: 12,
    fontWeight: '600' as any,
    color: Colors.textPrimary,
    textAlign: 'center',
  },

  // Секции
  statsSection: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '600' as any,
    color: Colors.primaryIndigo,
  },

  // Статистика
  statsGrid: {
    gap: 12,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },

  // Следующий урок
  nextLessonSection: {
    marginBottom: 32,
  },
  badge: {
    backgroundColor: Colors.statusActive + '33',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600' as any,
    color: Colors.statusActive,
  },
  nextLessonCard: {
    overflow: 'hidden',
  },
  nextLessonGradient: {
    padding: 20,
  },
  nextLessonHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 16,
  },
  nextLessonIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.glassLight + '40',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextLessonInfo: {
    flex: 1,
  },
  nextLessonSubject: {
    fontSize: 20,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  nextLessonStudent: {
    fontSize: 15,
    color: Colors.textSecondary,
  },
  nextLessonDetails: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 20,
  },
  nextLessonDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  nextLessonDetailText: {
    fontSize: 14,
    fontWeight: '600' as any,
    color: Colors.textSecondary,
  },
  startLessonButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.textPrimary + '20',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },
  startLessonButtonText: {
    fontSize: 16,
    fontWeight: '600' as any,
    color: Colors.textPrimary,
  },

  // Ближайшие уроки
  upcomingSection: {
    marginBottom: 20,
  },
  
  bottomSpacer: {
    height: 20,
  },
});
