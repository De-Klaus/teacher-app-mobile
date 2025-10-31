import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../constants/colors';
import { FuturisticBackground } from '../components/FuturisticBackground';
import { GlassCard } from '../components/GlassCard';
import { CreateStudentModal, CreateStudentForm } from '../components/CreateStudentModal';
import { StudentCard } from '../components/StudentCard';
import { getTeacherByUserId, getStudentsByTeacherId, StudentDto } from '../services/teacherService';
import { authService } from '../services/authService';
import { getStudentStatuses, StudentStatusDto } from '../services/dictionaryService';
import { generateStudentClaimToken } from '../services/studentsService';
import { REGISTRATION_FRONTEND_URL } from '../config/api';

export const StudentsScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'active' | 'no_account' | 'inactive' | 'by_status'>('all');
  const [students, setStudents] = useState<StudentDto[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createVisible, setCreateVisible] = useState(false);
  const [teacherId, setTeacherId] = useState<number | null>(null);
  const [statusMap, setStatusMap] = useState<Record<string, { text: string; color: string }>>({});
  const [claimModalVisible, setClaimModalVisible] = useState(false);
  const [claimToken, setClaimToken] = useState<string>('');
  const [claimStudentName, setClaimStudentName] = useState<string>('');
  const [claimExpiresAt, setClaimExpiresAt] = useState<string | undefined>(undefined);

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
          setTeacherId(teacher.id);
          const list = await getStudentsByTeacherId(teacher.id, authService.getCurrentToken());
          if (mounted) setStudents(list);
          try {
            const statuses = await getStudentStatuses(authService.getCurrentToken());
            if (mounted) {
              const map: Record<string, { text: string; color: string }> = {};
              statuses.forEach(s => { map[s.name] = { text: s.text, color: s.color }; });
              setStatusMap(map);
            }
          } catch { }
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

    const status = (student as any).status;
    const matchesFilter =
      filterType === 'all' ? true :
        filterType === 'active' ? (status === 'ACTIVE' || status === 'CREATED_BY_SYSTEM') :
          filterType === 'no_account' ? status === 'CREATED_BY_SYSTEM' :
            status === 'INACTIVE';

    return matchesSearch && matchesFilter;
  });

  // Статистика
  const stats = useMemo(() => {
    const total = (students || []).length;
    // Активные = ACTIVE + CREATED_BY_SYSTEM
    const active = (students || []).filter(s => (s as any).status === 'ACTIVE' || (s as any).status === 'CREATED_BY_SYSTEM').length;
    const noAccount = (students || []).filter(s => (s as any).status === 'CREATED_BY_SYSTEM').length;
    const inactive = (students || []).filter(s => (s as any).status === 'INACTIVE').length;
    return { total, active, noAccount, inactive, thisMonth: 8 };
  }, [students]);

  const filterButtons = [
    { id: 'all', label: 'Все', count: stats.total },
    { id: 'active', label: 'Активные', count: stats.active },
    { id: 'no_account', label: 'Без аккаунта', count: stats.noAccount },
    { id: 'inactive', label: 'Неактивные', count: stats.inactive },
    { id: 'by_status', label: 'По статусам', count: stats.total },
  ];

  const handleStudentPress = async (s: StudentDto) => {
    const status = (s as any).status;
    if (status === 'CREATED_BY_SYSTEM') {
      try {
        const claim = await generateStudentClaimToken(Number(s.id), authService.getCurrentToken());
        setClaimToken(claim.token);
        setClaimStudentName(`${s.firstName} ${s.lastName}`.trim());
        setClaimExpiresAt((claim as any).expiresAt);
        setClaimModalVisible(true);
      } catch (e: any) {
        Alert.alert('Ошибка', e?.message || 'Не удалось получить токен');
      }
    } else {
      // TODO: переход в карточку ученика
    }
  };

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
              <TouchableOpacity style={styles.addButton} onPress={() => setCreateVisible(true)}>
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
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtersScroll}
        >
          <View style={styles.filtersRow}>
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
        </ScrollView>

        {/* Список/Колонки студентов */}
        {filterType !== 'by_status' ? (
          <View style={{ flex: 14, minHeight: 0 }}>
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
                        userId: String((student as any).userId || ''),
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
                      statusMeta={statusMap[(student as any).status || '']}
                      onPress={() => handleStudentPress(student)}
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
        ) : (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.boardContent} style={{ flex: 1 }}>
            {['CREATED_BY_SYSTEM', 'REGISTERED', 'ACTIVE', 'INACTIVE'].map(key => {
              const column = (students || []).filter(s => (s as any).status === key);
              const meta = statusMap[key] || { text: key, color: 'primary' };
              return (
                <View key={key} style={styles.boardColumn}>
                  <Text style={styles.boardTitle}>{meta.text}</Text>
                  {column.length === 0 ? (
                    <GlassCard style={styles.emptyCard}><Text style={styles.emptySubtitle}>Нет</Text></GlassCard>
                  ) : (
                    column.map(student => (
                      <StudentCard
                        key={String(student.id)}
                        student={{
                          id: String(student.id),
                          studentId: Number(student.id),
                          userId: String((student as any).userId || ''),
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
                        statusMeta={statusMap[(student as any).status || '']}
                        onPress={() => handleStudentPress(student)}
                      />
                    ))
                  )}
                </View>
              );
            })}
          </ScrollView>
        )}
      </View>
      {/* Модальное окно ссылки для регистрации */}
      <Modal
        visible={claimModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setClaimModalVisible(false)}
      >
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setClaimModalVisible(false)}>
          <View style={styles.modalCardWrapper}>
            <GlassCard style={styles.modalCard}>
              <Text style={styles.modalTitle}>Ссылка для регистрации ученика</Text>
              {claimStudentName ? (
                <Text style={styles.modalSubtitle}>{claimStudentName}</Text>
              ) : null}
              {claimExpiresAt ? (
                <Text style={styles.modalHint}>Действует до: {new Date(claimExpiresAt).toLocaleString('ru-RU')}</Text>
              ) : null}

              <View style={styles.modalSection}>
                <Text style={styles.sectionTitle}>Токен</Text>
                <GlassCard style={styles.copyRow}>
                  <Text style={styles.copyValue} numberOfLines={1}>{claimToken}</Text>
                  <TouchableOpacity onPress={async () => { try { const m: any = await import('expo-clipboard'); if (m?.setStringAsync) { await m.setStringAsync(claimToken); } else if (m?.default?.setStringAsync) { await m.default.setStringAsync(claimToken); } } catch { } Alert.alert('Скопировано'); }}>
                    <Ionicons name="copy" size={18} color={Colors.textPrimary} />
                  </TouchableOpacity>
                </GlassCard>
              </View>

              <View style={styles.modalSection}>
                <Text style={styles.sectionTitle}>Ссылка для регистрации</Text>
                <GlassCard style={styles.copyRow}>
                  <Text
                    style={styles.copyValue}
                    selectable
                  >
                    {claimToken ? `${REGISTRATION_FRONTEND_URL}?token=${claimToken}` : `${REGISTRATION_FRONTEND_URL}`}
                  </Text>
                  <TouchableOpacity onPress={async () => { try { const m: any = await import('expo-clipboard'); const text = `${REGISTRATION_FRONTEND_URL}?token=${claimToken}`; if (m?.setStringAsync) { await m.setStringAsync(text); } else if (m?.default?.setStringAsync) { await m.default.setStringAsync(text); } } catch { } Alert.alert('Скопировано'); }}>
                    <Ionicons name="copy" size={18} color={Colors.textPrimary} />
                  </TouchableOpacity>
                </GlassCard>
              </View>

              <View style={styles.instructions}>
                <Text style={styles.instrTitle}>Инструкция для ученика:</Text>
                <Text style={styles.instrItem}>1. Перейдите по ссылке выше</Text>
                <Text style={styles.instrItem}>2. Заполните форму регистрации</Text>
                <Text style={styles.instrItem}>3. Создайте пароль для входа</Text>
              </View>

              <TouchableOpacity style={styles.closeBtn} onPress={() => setClaimModalVisible(false)}>
                <LinearGradient colors={Colors.gradients.primary} style={styles.closeBtnGradient}>
                  <Ionicons name="sparkles" size={18} color={Colors.textPrimary} />
                  <Text style={styles.closeBtnText}>Закрыть</Text>
                </LinearGradient>
              </TouchableOpacity>
            </GlassCard>
          </View>
        </TouchableOpacity>
      </Modal>
      <CreateStudentModal
        visible={createVisible}
        onClose={() => setCreateVisible(false)}
        onSave={async (form: CreateStudentForm) => {
          if (!teacherId) {
            alert('Не найден учитель');
            return;
          }
          try {
            const { createStudentTeacherAndStudentBySystem } = await import('../services/studentTeacherService');
            await createStudentTeacherAndStudentBySystem({
              teacherId,
              // Всегда подставляем текущую дату, не показывая её в UI
              startDate: new Date().toISOString().slice(0, 10),
              endDate: form.endDate || undefined,
              agreedRate: form.agreedRate ? Number(form.agreedRate) : undefined,
              student: {
                firstName: form.firstName,
                lastName: form.lastName,
                birthDate: form.birthDate,
                phoneNumber: form.phoneNumber,
                city: form.city,
                timeZone: form.timeZone,
                grade: parseInt(form.grade || '0') || 0,
                school: form.school,
              },
            }, authService.getCurrentToken());
            // reload list
            const list = await getStudentsByTeacherId(teacherId, authService.getCurrentToken());
            setStudents(list);
          } catch (e: any) {
            alert(e?.message || 'Не удалось создать студента');
          }
        }}
      />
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
    marginBottom: 0,
    padding: 8,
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
  filtersScroll: {
    paddingHorizontal: 20,
    marginBottom: 0,
    paddingVertical: 0,
    alignItems: 'center',
  },
  filtersRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    paddingVertical: 0,
  },
  filterButton: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 14,
    backgroundColor: Colors.glassLight + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterButtonActive: {
    backgroundColor: Colors.primaryIndigo,
  },
  filterButtonText: {
    fontSize: 13,
    fontWeight: '600' as any,
    lineHeight: 16,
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
    marginTop: -4,
    marginBottom: 6,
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
  // Board view
  boardContent: {
    paddingHorizontal: 20,
    gap: 12,
  },
  boardColumn: {
    width: 260,
  },
  boardTitle: {
    fontSize: 14,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
    lineHeight: 14,
    marginBottom: 8,
  },
  // Claim Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  modalCardWrapper: {
    width: '100%',
    maxWidth: 640,
  },
  modalCard: {
    padding: 16,
    gap: 12,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
  },
  modalSubtitle: {
    fontSize: 14,
    color: Colors.textPrimary,
    opacity: 0.9,
  },
  modalHint: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  modalSection: {
    marginTop: 4,
    gap: 8,
  },
  sectionTitle: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  copyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  copyValue: {
    flex: 1,
    fontSize: 13,
    color: Colors.textPrimary,
  },
  instructions: {
    marginTop: 8,
    padding: 12,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 12,
  },
  instrTitle: {
    fontSize: 13,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
    marginBottom: 6,
  },
  instrItem: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  closeBtn: {
    borderRadius: 14,
    overflow: 'hidden',
    marginTop: 4,
  },
  closeBtnGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
  },
  closeBtnText: {
    fontSize: 14,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
  },
});

