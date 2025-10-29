import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../constants/colors';
import { FuturisticBackground } from '../components/FuturisticBackground';
import { GlassCard } from '../components/GlassCard';

export const ProfileScreen = () => {
  const teacher = {
    firstName: 'Александр',
    lastName: 'Иванов',
    email: 'alex.ivanov@example.com',
    phone: '+7 (999) 123-45-67',
    specialization: 'Математика и Физика',
  };

  const stats = [
    { label: 'Уроков проведено', value: '245', icon: 'checkmark-circle' },
    { label: 'Активных студентов', value: '24', icon: 'people' },
    { label: 'Часов обучения', value: '180', icon: 'time' },
    { label: 'Рейтинг', value: '4.9', icon: 'star' },
  ];

  const menuItems = [
    { icon: 'settings', label: 'Настройки', color: Colors.primaryIndigo },
    { icon: 'notifications', label: 'Уведомления', color: Colors.accentPurple },
    { icon: 'card', label: 'Оплата', color: Colors.secondaryGreen },
    { icon: 'help-circle', label: 'Помощь', color: Colors.accentBlue },
    { icon: 'log-out', label: 'Выход', color: Colors.statusCancelled },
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
                {teacher.firstName[0]}{teacher.lastName[0]}
              </Text>
            </LinearGradient>
            
            <Text style={styles.name}>
              {teacher.firstName} {teacher.lastName}
            </Text>
            <Text style={styles.specialization}>{teacher.specialization}</Text>
            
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
                <Text style={styles.contactText}>{teacher.email}</Text>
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
                <Text style={styles.contactText}>{teacher.phone}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Colors.textSecondary} />
            </View>
          </GlassCard>
        </View>

        {/* Статистика */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Достижения</Text>
          <View style={styles.statsGrid}>
            {stats.map((stat, index) => (
              <GlassCard key={index} style={styles.statCard}>
                <View style={styles.statHeader}>
                  <Ionicons
                    name={stat.icon as any}
                    size={24}
                    color={Colors.primaryIndigo}
                  />
                  <Text style={styles.statValue}>{stat.value}</Text>
                </View>
                <Text style={styles.statLabel}>{stat.label}</Text>
                <View style={styles.progressBar}>
                  <LinearGradient
                    colors={Colors.gradients.primary}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={[styles.progressFill, { width: `${(Number(stat.value.replace('₽', '').replace(',', '')) / 300) * 100}%` }]}
                  />
                </View>
              </GlassCard>
            ))}
          </View>
        </View>

        {/* Меню */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Настройки</Text>
          <View style={styles.menu}>
            {menuItems.map((item, index) => (
              <TouchableOpacity key={index}>
                <GlassCard style={styles.menuItem}>
                  <View style={[styles.menuIcon, { backgroundColor: item.color + '33' }]}>
                    <Ionicons name={item.icon as any} size={22} color={item.color} />
                  </View>
                  <Text style={styles.menuLabel}>{item.label}</Text>
                  <Ionicons name="chevron-forward" size={20} color={Colors.textSecondary} />
                </GlassCard>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Версия и выход */}
        <View style={styles.footer}>
          <TouchableOpacity style={styles.logoutButton}>
            <Ionicons name="log-out-outline" size={20} color={Colors.statusCancelled} />
            <Text style={styles.logoutButtonText}>Выйти из аккаунта</Text>
          </TouchableOpacity>
          <Text style={styles.version}>TeacherApp v1.0.0</Text>
        </View>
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
    paddingBottom: 40,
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
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: Colors.primaryIndigo + '20',
    borderRadius: 12,
  },
  editButtonText: {
    fontSize: 14,
    fontWeight: '600' as any,
    color: Colors.primaryIndigo,
  },

  // Профиль
  profileCard: {
    overflow: 'hidden',
    marginBottom: 24,
  },
  profileGradient: {
    padding: 32,
    alignItems: 'center',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    borderWidth: 4,
    borderColor: Colors.backgroundDark + '40',
  },
  avatarText: {
    fontSize: 36,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
  },
  name: {
    fontSize: 26,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  specialization: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginBottom: 12,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.secondaryGreen + '20',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '600' as any,
    color: Colors.secondaryGreen,
  },

  // Секции
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
    marginBottom: 12,
  },

  // Контакты
  contactCard: {
    padding: 16,
    marginBottom: 12,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  contactIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.glassLight + '20',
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
    fontWeight: '500' as any,
    color: Colors.textPrimary,
  },
  // Статистика
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    width: 'calc(50% - 6px)',
    padding: 16,
  },
  statHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  progressBar: {
    height: 4,
    backgroundColor: Colors.glassLight + '20',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    maxWidth: '100%',
  },
  // Меню
  menu: {
    gap: 8,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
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
    fontWeight: '500' as any,
    color: Colors.textPrimary,
  },

  // Футер
  footer: {
    marginTop: 16,
    alignItems: 'center',
    gap: 16,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 24,
    paddingVertical: 12,
    backgroundColor: Colors.statusCancelled + '20',
    borderRadius: 12,
  },
  logoutButtonText: {
    fontSize: 15,
    fontWeight: '600' as any,
    color: Colors.statusCancelled,
  },
  version: {
    fontSize: 12,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
});
