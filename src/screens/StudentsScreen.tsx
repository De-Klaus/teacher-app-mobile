import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../constants/colors';
import { FuturisticBackground } from '../components/FuturisticBackground';
import { GlassCard } from '../components/GlassCard';
import { StudentCard } from '../components/StudentCard';
import { getTeacherByUserId, getStudentsByTeacherId, StudentDto } from '../services/teacherService';
import { authService } from '../services/authService';

export const StudentsScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'active' | 'inactive'>('all');
  const [students, setStudents] = useState<StudentDto[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const current = await authService.fetchCurrentUserFromToken();
        if (!current) throw new Error('Нет пользователя');
        const teacher = await getTeacherByUserId(current.id, authService.getCurrentToken());
        if (teacher?.id != null) {
          const list = await getStudentsByTeacherId(teacher.id, authService.getCurrentToken());
          if (mounted) setStudents(list);
        } else {
          if (mounted) setStudents([]);
        }
      } catch (e: any) {
        if (mounted) setError(e?.message || 'Не удалось загрузить студентов');
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => { mounted = false; };
  }, []);

  // Фильтруем студентов
  const filteredStudents = (students || []).filter(student => {
    const matchesSearch = `${student.firstName} ${student.lastName}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    
    const matchesFilter = 
      filterType === 'all' ? true :
      filterType === 'active' ? (student as any).status === 'ACTIVE' :
      (student as any).status === 'INACTIVE';
    
    return matchesSearch && matchesFilter;
  });

  // Статистика
  const stats = useMemo(() => {
    const total = (students || []).length;
    const active = (students || []).filter(s => (s as any).status === 'ACTIVE').length;
    return { total, active, thisMonth: 8 };
  }, [students]);

  const filterButtons = [
    { id: 'all', label: 'Все', count: stats.total },
    { id: 'active', label: 'Активные', count: stats.active },
    { id: 'inactive', label: 'Неактивные', count: stats.total - stats.active },
  ];

  return (
    <View style={styles.container}>
      <FuturisticBackground />
      <View style={styles.content}>
        {/* Красивый заголовок */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View style={styles.headerText}>
              <Text style={styles.title}>Студенты</Text>
              <Text style={styles.subtitle}>
                {stats.total} студентов · {stats.thisMonth} новых
              </Text>
            </View>
            <View style={styles.addButtonContainer}>
              <TouchableOpacity style={styles.addButton}>
                <LinearGradient
                  colors={Colors.gradients.primary}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.addButtonGradient}
                >
                  <Ionicons name="add" size={24} color={Colors.textPrimary} />
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>

          {/* Статистика */}
          <View style={styles.statsRow}>
            <GlassCard style={styles.statMini}>
              <Ionicons name="people" size={20} color={Colors.primaryIndigo} />
              <Text style={styles.statMiniValue}>{stats.total}</Text>
              <Text style={styles.statMiniLabel}>Всего</Text>
            </GlassCard>
            <GlassCard style={styles.statMini}>
              <Ionicons name="checkmark-circle" size={20} color={Colors.secondaryGreen} />
              <Text style={styles.statMiniValue}>{stats.active}</Text>
              <Text style={styles.statMiniLabel}>Активных</Text>
            </GlassCard>
            <GlassCard style={styles.statMini}>
              <Ionicons name="trending-up" size={20} color={Colors.accentPurple} />
              <Text style={styles.statMiniValue}>{stats.thisMonth}</Text>
              <Text style={styles.statMiniLabel}>За месяц</Text>
            </GlassCard>
          </View>
        </View>

        {/* Поиск */}
        <GlassCard style={styles.searchCard}>
          <View style={styles.searchContainer}>
            <Ionicons name="search" size={20} color={Colors.textSecondary} />
            <TextInput
              style={styles.searchInput}
              placeholder="Поиск студентов..."
              placeholderTextColor={Colors.textSecondary}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Ionicons
                  name="close-circle"
                  size={20}
                  color={Colors.textSecondary}
                />
              </TouchableOpacity>
            )}
          </View>
        </GlassCard>

        {/* Фильтры */}
        <View style={styles.filters}>
          {filterButtons.map((btn) => (
            <TouchableOpacity
              key={btn.id}
              style={[
                styles.filterButton,
                filterType === btn.id && styles.filterButtonActive,
              ]}
              onPress={() => setFilterType(btn.id as any)}
            >
              <Text
                style={[
                  styles.filterButtonText,
                  filterType === btn.id && styles.filterButtonTextActive,
                ]}
              >
                {btn.label} · {btn.count}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Список студентов */}
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {loading ? (
            <GlassCard style={styles.emptyCard}><Text style={styles.emptySubtitle}>Загрузка...</Text></GlassCard>
          ) : error ? (
            <GlassCard style={styles.emptyCard}><Text style={styles.emptySubtitle}>{error}</Text></GlassCard>
          ) : filteredStudents && filteredStudents.length > 0 ? (
            <>
              <Text style={styles.listHeader}>
                {filteredStudents.length} {filteredStudents.length === 1 ? 'студент' : 'студентов'}
              </Text>
              {filteredStudents.map(student => (
                <StudentCard
                  key={String(student.id)}
                  student={{
                    id: String(student.id),
                    studentId: Number(student.id),
                    userId: String(student.userId),
                    firstName: student.firstName,
                    lastName: student.lastName,
                    middleName: '',
                    birthDate: (student as any).birthDate || '',
                    phoneNumber: (student as any).phoneNumber || '',
                    city: (student as any).city || '',
                    timeZone: (student as any).timeZone || '',
                    grade: (student as any).grade || 0,
                    school: (student as any).school || '',
                    status: ((student as any).status || 'ACTIVE'),
                  }}
                  onPress={() => console.log('Open student:', student.id)}
                />
              ))}
            </>
          ) : (
            <GlassCard style={styles.emptyCard}>
              <Text style={styles.emptyText}>
                {searchQuery ? '🔍' : '👥'}
              </Text>
              <Text style={styles.emptyTitle}>
                {searchQuery ? 'Не найдено' : 'Нет студентов'}
              </Text>
              <Text style={styles.emptySubtitle}>
                {searchQuery
                  ? `Студентов с именем "${searchQuery}" не найдено`
                  : 'Добавьте первого студента'}
              </Text>
            </GlassCard>
          )}
          <View style={styles.bottomSpacer} />
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingTop: 60,
  },
  
  // Заголовок
  header: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerText: {
    flex: 1,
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
  },
  addButtonContainer: {
    marginLeft: 12,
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

  // Мини-статистика
  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statMini: {
    flex: 1,
    padding: 12,
    alignItems: 'center',
    gap: 4,
  },
  statMiniValue: {
    fontSize: 20,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
  },
  statMiniLabel: {
    fontSize: 11,
    color: Colors.textSecondary,
    textAlign: 'center',
  },

  // Поиск
  searchCard: {
    marginHorizontal: 20,
    marginBottom: 16,
    padding: 12,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: Colors.textPrimary,
    paddingVertical: 4,
  },

  // Фильтры
  filters: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 16,
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.glassLight + '20',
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

  // Список
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  listHeader: {
    fontSize: 14,
    fontWeight: '600' as any,
    color: Colors.textSecondary,
    marginBottom: 12,
  },

  // Empty state
  emptyCard: {
    padding: 40,
    alignItems: 'center',
    marginTop: 40,
  },
  emptyText: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  
  bottomSpacer: {
    height: 20,
  },
});

