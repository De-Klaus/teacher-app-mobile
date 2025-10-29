import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, ActivityIndicator, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';
import { FuturisticBackground } from '../components/FuturisticBackground';
import { StudentCard } from '../components/StudentCard';
import { NeonButton } from '../components/NeonButton';
import { GlassCard } from '../components/GlassCard';
import { teachersAPI, handleAPIError } from '../services/api';
import { Student } from '../types';

export const StudentsScreen = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'ALL' | 'ACTIVE' | 'INACTIVE'>('ACTIVE');

  // ID учителя (в реальном приложении берется из контекста/store после авторизации)
  const teacherId = 'teacher-1'; // Замените на реальный ID после авторизации

  // Загрузка данных
  const loadStudents = async () => {
    try {
      setError(null);
      const data = await teachersAPI.getStudents(teacherId);
      setStudents(data);
    } catch (err: any) {
      const errorMessage = handleAPIError(err);
      setError(errorMessage);
      console.error('Error loading students:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Загрузка при монтировании
  useEffect(() => {
    loadStudents();
  }, []);

  // Pull to refresh
  const onRefresh = () => {
    setRefreshing(true);
    loadStudents();
  };

  // Фильтрация учеников
  const filteredStudents = students.filter(student => {
    // Фильтр по статусу
    if (filterStatus !== 'ALL' && student.status !== filterStatus) {
      return false;
    }

    // Поиск по имени
    if (searchQuery) {
      const fullName = `${student.firstName} ${student.lastName}`.toLowerCase();
      return fullName.includes(searchQuery.toLowerCase());
    }

    return true;
  });

  // Показываем загрузку
  if (loading) {
    return (
      <View style={styles.container}>
        <FuturisticBackground />
        <View style={styles.centerContent}>
          <ActivityIndicator size="large" color={Colors.primaryIndigo} />
          <Text style={styles.loadingText}>Загрузка учеников...</Text>
        </View>
      </View>
    );
  }

  // Показываем ошибку
  if (error && students.length === 0) {
    return (
      <View style={styles.container}>
        <FuturisticBackground />
        <View style={styles.centerContent}>
          <Text style={styles.errorIcon}>⚠️</Text>
          <Text style={styles.errorTitle}>Ошибка загрузки</Text>
          <Text style={styles.errorText}>{error}</Text>
          <NeonButton
            title="Повторить"
            onPress={() => {
              setLoading(true);
              loadStudents();
            }}
            style={styles.retryButton}
          />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FuturisticBackground />

      <View style={styles.content}>
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={Colors.primaryIndigo}
            />
          }
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>👥 Ученики</Text>
            <View style={styles.countBadge}>
              <Text style={styles.countText}>{filteredStudents.length}</Text>
            </View>
          </View>

          {/* Поиск */}
          <GlassCard style={styles.searchCard}>
            <View style={styles.searchContainer}>
              <Ionicons name="search-outline" size={20} color={Colors.textSecondary} />
              <TextInput
                style={styles.searchInput}
                placeholder="Поиск по имени..."
                placeholderTextColor={Colors.textSecondary}
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
              {searchQuery.length > 0 && (
                <TouchableOpacity onPress={() => setSearchQuery('')}>
                  <Ionicons name="close-circle" size={20} color={Colors.textSecondary} />
                </TouchableOpacity>
              )}
            </View>
          </GlassCard>

          {/* Фильтры */}
          <View style={styles.filtersRow}>
            <TouchableOpacity
              style={[styles.filterChip, filterStatus === 'ALL' && styles.filterChipActive]}
              onPress={() => setFilterStatus('ALL')}
            >
              <Text style={[styles.filterText, filterStatus === 'ALL' && styles.filterTextActive]}>
                Все ({students.length})
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.filterChip, filterStatus === 'ACTIVE' && styles.filterChipActive]}
              onPress={() => setFilterStatus('ACTIVE')}
            >
              <Text style={[styles.filterText, filterStatus === 'ACTIVE' && styles.filterTextActive]}>
                Активные ({students.filter(s => s.status === 'ACTIVE').length})
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.filterChip, filterStatus === 'INACTIVE' && styles.filterChipActive]}
              onPress={() => setFilterStatus('INACTIVE')}
            >
              <Text style={[styles.filterText, filterStatus === 'INACTIVE' && styles.filterTextActive]}>
                Неактивные ({students.filter(s => s.status === 'INACTIVE').length})
              </Text>
            </TouchableOpacity>
          </View>

          {/* Кнопка добавления */}
          <NeonButton
            title="➕ Добавить ученика"
            onPress={() => console.log('Добавить ученика')}
            style={styles.addButton}
          />

          {/* Список учеников */}
          {filteredStudents.map(student => (
            <StudentCard
              key={student.id}
              student={student}
              onPress={() => console.log('Открыть ученика:', student.id)}
            />
          ))}

          {/* Если нет результатов поиска */}
          {filteredStudents.length === 0 && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>🔍</Text>
              <Text style={styles.emptyTitle}>Ничего не найдено</Text>
              <Text style={styles.emptySubtitle}>
                {searchQuery
                  ? `Нет учеников с именем "${searchQuery}"`
                  : 'Нет учеников с выбранным статусом'}
              </Text>
            </View>
          )}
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
    paddingTop: 50,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  countBadge: {
    backgroundColor: Colors.primaryIndigo,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  countText: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  searchCard: {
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
    paddingVertical: 8,
  },
  filtersRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 20,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.glassBg,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
  },
  filterChipActive: {
    backgroundColor: Colors.primaryIndigo,
    borderColor: Colors.primaryIndigo,
  },
  filterText: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  filterTextActive: {
    color: Colors.textPrimary,
  },
  addButton: {
    marginBottom: 24,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    backgroundColor: Colors.glassBg,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
    borderRadius: 16,
    marginTop: 40,
  },
  emptyText: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: Colors.textSecondary,
  },
  errorIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  errorText: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: 24,
  },
  retryButton: {
    paddingHorizontal: 40,
  },
});
