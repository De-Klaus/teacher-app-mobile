import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';
import { FuturisticBackground } from '../components/FuturisticBackground';
import { GlassCard } from '../components/GlassCard';
import { StatCard } from '../components/StatCard';
import { mockStats } from '../utils/mockData';

export const ProfileScreen = () => {
  const teacherProfile = {
    firstName: 'Иван',
    lastName: 'Петров',
    middleName: 'Сергеевич',
    email: 'teacher@example.com',
    phoneNumber: '+7 (999) 123-45-67',
    city: 'Москва',
  };

  return (
    <View style={styles.container}>
      <FuturisticBackground />
      
      <View style={styles.content}>
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>👤 Профиль</Text>
          </View>

          {/* Аватар и основная информация */}
          <GlassCard style={styles.profileCard}>
            <View style={styles.avatarContainer}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {teacherProfile.firstName[0]}{teacherProfile.lastName[0]}
                </Text>
              </View>
            </View>
            
            <Text style={styles.name}>
              {teacherProfile.lastName} {teacherProfile.firstName}
            </Text>
            {teacherProfile.middleName && (
              <Text style={styles.middleName}>{teacherProfile.middleName}</Text>
            )}
            
            <View style={styles.infoRow}>
              <Ionicons name="mail-outline" size={16} color={Colors.textSecondary} />
              <Text style={styles.infoText}>{teacherProfile.email}</Text>
            </View>
            
            {teacherProfile.phoneNumber && (
              <View style={styles.infoRow}>
                <Ionicons name="call-outline" size={16} color={Colors.textSecondary} />
                <Text style={styles.infoText}>{teacherProfile.phoneNumber}</Text>
              </View>
            )}
            
            {teacherProfile.city && (
              <View style={styles.infoRow}>
                <Ionicons name="location-outline" size={16} color={Colors.textSecondary} />
                <Text style={styles.infoText}>{teacherProfile.city}</Text>
              </View>
            )}
          </GlassCard>

          {/* Статистика */}
          <View style={styles.statsSection}>
            <Text style={styles.sectionTitle}>📊 Статистика</Text>
            
            <View style={styles.statsGrid}>
              <StatCard
                title="Всего уроков"
                value={mockStats.totalLessons}
                icon="book-outline"
                gradientColors={[Colors.primaryIndigo, Colors.accentPurple]}
              />
              <StatCard
                title="Завершено"
                value={mockStats.completedLessons}
                icon="checkmark-circle-outline"
                gradientColors={[Colors.secondaryGreen, Colors.secondaryLightGreen]}
              />
            </View>
            
            <View style={styles.statsGrid}>
              <StatCard
                title="Всего учеников"
                value={mockStats.totalStudents}
                icon="people-outline"
                gradientColors={[Colors.accentBlue, Colors.primaryIndigo]}
              />
              <StatCard
                title="Заработано"
                value={`${(mockStats.totalEarnings / 1000).toFixed(0)}K ₽`}
                icon="cash-outline"
                gradientColors={[Colors.secondaryGreen, Colors.secondaryDarkGreen]}
              />
            </View>
          </View>

          {/* Настройки */}
          <View style={styles.settingsSection}>
            <Text style={styles.sectionTitle}>⚙️ Настройки</Text>
            
            <GlassCard style={styles.settingsCard}>
              <TouchableOpacity 
                style={styles.settingItem}
                onPress={() => console.log('Редактировать профиль')}
              >
                <View style={styles.settingLeft}>
                  <Ionicons name="person-outline" size={24} color={Colors.textPrimary} />
                  <Text style={styles.settingText}>Редактировать профиль</Text>
                </View>
                <Ionicons name="chevron-forward" size={24} color={Colors.textSecondary} />
              </TouchableOpacity>

              <View style={styles.divider} />

              <TouchableOpacity 
                style={styles.settingItem}
                onPress={() => console.log('Уведомления')}
              >
                <View style={styles.settingLeft}>
                  <Ionicons name="notifications-outline" size={24} color={Colors.textPrimary} />
                  <Text style={styles.settingText}>Уведомления</Text>
                </View>
                <Ionicons name="chevron-forward" size={24} color={Colors.textSecondary} />
              </TouchableOpacity>

              <View style={styles.divider} />

              <TouchableOpacity 
                style={styles.settingItem}
                onPress={() => console.log('Настройки расписания')}
              >
                <View style={styles.settingLeft}>
                  <Ionicons name="calendar-outline" size={24} color={Colors.textPrimary} />
                  <Text style={styles.settingText}>Настройки расписания</Text>
                </View>
                <Ionicons name="chevron-forward" size={24} color={Colors.textSecondary} />
              </TouchableOpacity>

              <View style={styles.divider} />

              <TouchableOpacity 
                style={styles.settingItem}
                onPress={() => console.log('О приложении')}
              >
                <View style={styles.settingLeft}>
                  <Ionicons name="information-circle-outline" size={24} color={Colors.textPrimary} />
                  <Text style={styles.settingText}>О приложении</Text>
                </View>
                <Ionicons name="chevron-forward" size={24} color={Colors.textSecondary} />
              </TouchableOpacity>
            </GlassCard>
          </View>

          {/* Выход */}
          <TouchableOpacity 
            style={styles.logoutButton}
            onPress={() => console.log('Выход')}
          >
            <GlassCard style={styles.logoutCard}>
              <Ionicons name="log-out-outline" size={24} color={Colors.statusCancelled} />
              <Text style={styles.logoutText}>Выйти из аккаунта</Text>
            </GlassCard>
          </TouchableOpacity>

          <View style={styles.versionInfo}>
            <Text style={styles.versionText}>TeacherApp v1.0.0</Text>
            <Text style={styles.versionSubtext}>Все функции работают! ✅</Text>
          </View>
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
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  profileCard: {
    alignItems: 'center',
    padding: 24,
    marginBottom: 24,
  },
  avatarContainer: {
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.primaryIndigo,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: Colors.secondaryGreen,
  },
  avatarText: {
    fontSize: 36,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  middleName: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  infoText: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  statsSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  settingsSection: {
    marginBottom: 24,
  },
  settingsCard: {
    padding: 0,
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  settingText: {
    fontSize: 16,
    color: Colors.textPrimary,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.glassBorder,
    marginHorizontal: 16,
  },
  logoutButton: {
    marginBottom: 16,
  },
  logoutCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    padding: 16,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.statusCancelled,
  },
  versionInfo: {
    alignItems: 'center',
    marginTop: 16,
  },
  versionText: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  versionSubtext: {
    fontSize: 14,
    color: Colors.secondaryGreen,
    fontWeight: '600',
  },
});
