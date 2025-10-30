import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../constants/colors';
import { FuturisticBackground } from '../components/FuturisticBackground';
import { GlassCard } from '../components/GlassCard';
import { getAllLessons, LessonDto } from '../services/lessonsService';
import { getTeacherByUserId, getStudentsByTeacherId, TeacherDto } from '../services/teacherService';
import { authService } from '../services/authService';
import { Lesson, User } from '../types';

interface ProfileScreenProps {
  currentUser: User;
  onLogout?: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ currentUser, onLogout }) => {
  const [lessons, setLessons] = React.useState<Lesson[]>([]);
  const [teacher, setTeacher] = React.useState<TeacherDto | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    let mounted = true;
    const load = async () => {
      setLoading(true);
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
        // Teacher profile by userId
        const t = await getTeacherByUserId(currentUser.id, authService.getCurrentToken());
        if (mounted) setTeacher(t);
      } catch (e: any) {
        if (mounted) setError(e?.message || 'Не удалось загрузить данные');
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => { mounted = false; };
  }, []);

  const [studentsCount, setStudentsCount] = React.useState<number>(0);

  React.useEffect(() => {
    let mounted = true;
    const loadStudents = async () => {
      if (teacher?.id != null) {
        try {
          const students = await getStudentsByTeacherId(teacher.id, authService.getCurrentToken());
          if (mounted) setStudentsCount(students.length);
        } catch {}
      }
    };
    loadStudents();
    return () => { mounted = false; };
  }, [teacher]);

  const computed = React.useMemo(() => {
    const completed = lessons.filter(l => l.status === 'COMPLETED');
    const completedLessons = completed.length;
    const activeStudents = studentsCount;
    const hoursTaught = Math.round(completed.reduce((sum, l) => sum + (l.durationMinutes || 0), 0) / 60);
    return { completedLessons, activeStudents, hoursTaught };
  }, [lessons, studentsCount]);

  const stats = [
    { label: 'Уроков проведено', value: String(computed.completedLessons), icon: 'checkmark-circle' },
    { label: 'Активных студентов', value: String(computed.activeStudents), icon: 'people' },
    { label: 'Часов обучения', value: String(computed.hoursTaught), icon: 'time' },
    { label: 'Рейтинг', value: '—', icon: 'star' },
  ];

  const menuItems = [
    { icon: 'settings', label: 'Настройки', color: Colors.primaryIndigo },
    { icon: 'notifications', label: 'Уведомления', color: Colors.accentPurple },
    { icon: 'card', label: 'Оплата', color: Colors.secondaryGreen },
    { icon: 'help-circle', label: 'Помощь', color: Colors.accentBlue },
  ];

  return (
    <View style={styles.container}>
      <FuturisticBackground />
      <ScrollView 
        style={styles.scrollView} 
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Заголовок */}
        <View style={styles.header}>
          <Text style={styles.title}>Профиль</Text>
          <TouchableOpacity style={styles.editButton}>
            <Ionicons name="create-outline" size={20} color={Colors.primaryIndigo} />
            <Text style={styles.editButtonText}>Редактировать</Text>
          </TouchableOpacity>
        </View>

        {/* Профильная карточка с градиентом */}
        <GlassCard style={styles.profileCard}>
          <LinearGradient
            colors={[Colors.primaryIndigo + '40', Colors.accentPurple + '40']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.profileGradient}
          >
            <LinearGradient
              colors={Colors.gradients.primary}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.avatar}
            >
              <Text style={styles.avatarText}>
                {(currentUser.firstName?.[0] || '?')}{(currentUser.lastName?.[0] || '')}
              </Text>
            </LinearGradient>
            
            <Text style={styles.name}>
              {(teacher?.firstName || currentUser.firstName)} {(teacher?.lastName || currentUser.lastName)}
            </Text>
            <Text style={styles.specialization}>{teacher?.subject || '—'}</Text>
            
            <View style={styles.badge}>
              <Ionicons name="shield-checkmark" size={14} color={Colors.secondaryGreen} />
              <Text style={styles.badgeText}>Верифицирован</Text>
            </View>
          </LinearGradient>
        </GlassCard>

        {/* Контакты */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Контакты</Text>
          <GlassCard style={styles.contactCard}>
            <View style={styles.contactRow}>
              <View style={styles.contactIcon}>
                <Ionicons name="mail" size={20} color={Colors.primaryIndigo} />
              </View>
              <View style={styles.contactInfo}>
                <Text style={styles.contactLabel}>Email</Text>
                <Text style={styles.contactText}>{currentUser.email}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Colors.textSecondary} />
            </View>
          </GlassCard>
          <GlassCard style={styles.contactCard}>
            <View style={styles.contactRow}>
              <View style={styles.contactIcon}>
                <Ionicons name="call" size={20} color={Colors.secondaryGreen} />
              </View>
              <View style={styles.contactInfo}>
                <Text style={styles.contactLabel}>Телефон</Text>
                <Text style={styles.contactText}>{teacher?.timeZone || '—'}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Colors.textSecondary} />
            </View>
          </GlassCard>
          <GlassCard style={styles.contactCard}>
            <View style={styles.contactRow}>
              <View style={styles.contactIcon}>
                <Ionicons name="location" size={20} color={Colors.accentPurple} />
              </View>
              <View style={styles.contactInfo}>
                <Text style={styles.contactLabel}>Город</Text>
                <Text style={styles.contactText}>—</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Colors.textSecondary} />
            </View>
          </GlassCard>
        </View>

        {/* Достижения */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Достижения</Text>
          <GlassCard style={styles.achievementsCard}>
            {stats.map((stat, index) => (
              <View key={index} style={styles.achievementRow}>
                <View style={styles.achievementIcon}>
                  <Ionicons name={stat.icon as any} size={20} color={Colors.primaryIndigo} />
                </View>
                <View style={styles.achievementInfo}>
                  <Text style={styles.achievementLabel}>{stat.label}</Text>
                  <View style={styles.achievementProgress}>
                    <View style={[styles.achievementBar, { width: '75%' }]} />
                  </View>
                </View>
                <Text style={styles.achievementValue}>{stat.value}</Text>
              </View>
            ))}
          </GlassCard>
        </View>

        {/* Настройки */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Настройки</Text>
          <GlassCard>
            {menuItems.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.menuItem,
                  index < menuItems.length - 1 && styles.menuItemBorder,
                ]}
                activeOpacity={0.7}
              >
                <View style={[styles.menuIcon, { backgroundColor: item.color + '20' }]}>
                  <Ionicons name={item.icon as any} size={20} color={item.color} />
                </View>
                <Text style={styles.menuLabel}>{item.label}</Text>
                <Ionicons name="chevron-forward" size={20} color={Colors.textSecondary} />
              </TouchableOpacity>
            ))}
          </GlassCard>
        </View>

        {/* Выход */}
        <TouchableOpacity 
          style={styles.logoutButton}
          onPress={onLogout}
        >
          <LinearGradient
            colors={[Colors.statusCancelled + '40', Colors.statusCancelled + '20']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.logoutGradient}
          >
            <Ionicons name="log-out" size={20} color={Colors.statusCancelled} />
            <Text style={styles.logoutText}>Выйти из аккаунта</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Версия */}
        <Text style={styles.version}>Версия 1.0.0</Text>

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
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  editButtonText: {
    fontSize: 14,
    fontWeight: '600' as any,
    color: Colors.primaryIndigo,
  },

  // Профиль
  profileCard: {
    marginBottom: 32,
  },
  profileGradient: {
    alignItems: 'center',
    padding: 20,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
  },
  name: {
    fontSize: 24,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  specialization: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 12,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: Colors.secondaryGreen + '20',
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600' as any,
    color: Colors.secondaryGreen,
  },

  // Секции
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
    marginBottom: 12,
  },

  // Контакты
  contactCard: {
    marginBottom: 12,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  contactIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactInfo: {
    flex: 1,
  },
  contactLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 2,
  },
  contactText: {
    fontSize: 15,
    fontWeight: '600' as any,
    color: Colors.textPrimary,
  },

  // Достижения
  achievementsCard: {
    gap: 16,
  },
  achievementRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  achievementIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primaryIndigo + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  achievementInfo: {
    flex: 1,
  },
  achievementLabel: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  achievementProgress: {
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  achievementBar: {
    height: '100%',
    backgroundColor: Colors.primaryIndigo,
    borderRadius: 2,
  },
  achievementValue: {
    fontSize: 18,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
  },

  // Меню
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
  },
  menuItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuLabel: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600' as any,
    color: Colors.textPrimary,
  },

  // Выход
  logoutButton: {
    marginTop: 8,
    borderRadius: 16,
    overflow: 'hidden',
  },
  logoutGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '700' as any,
    color: Colors.statusCancelled,
  },

  // Версия
  version: {
    fontSize: 12,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: 24,
  },

  bottomSpacer: {
    height: 20,
  },
});

