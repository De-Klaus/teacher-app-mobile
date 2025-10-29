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
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        {/* Профиль */}
        <GlassCard style={styles.profileCard}>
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

          <View style={styles.contactInfo}>
            <View style={styles.contactRow}>
              <Ionicons name="mail" size={16} color={Colors.textSecondary} />
              <Text style={styles.contactText}>{teacher.email}</Text>
            </View>
            <View style={styles.contactRow}>
              <Ionicons name="call" size={16} color={Colors.textSecondary} />
              <Text style={styles.contactText}>{teacher.phone}</Text>
            </View>
          </View>
        </GlassCard>

        {/* Статистика */}
        <View style={styles.statsGrid}>
          {stats.map((stat, index) => (
            <GlassCard key={index} style={styles.statCard}>
              <Ionicons
                name={stat.icon as any}
                size={24}
                color={Colors.primaryIndigo}
              />
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </GlassCard>
          ))}
        </View>

        {/* Меню */}
        <View style={styles.menu}>
          {menuItems.map((item, index) => (
            <TouchableOpacity key={index}>
              <GlassCard style={styles.menuItem}>
                <View style={[styles.menuIcon, { backgroundColor: item.color + '33' }]}>
                  <Ionicons name={item.icon as any} size={24} color={item.color} />
                </View>
                <Text style={styles.menuLabel}>{item.label}</Text>
                <Ionicons name="chevron-forward" size={20} color={Colors.textSecondary} />
              </GlassCard>
            </TouchableOpacity>
          ))}
        </View>

        {/* Версия */}
        <Text style={styles.version}>TeacherApp v1.0.0</Text>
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
  profileCard: {
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  avatarText: {
    fontSize: 36,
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
    fontSize: 16,
    color: Colors.textSecondary,
    marginBottom: 16,
  },
  contactInfo: {
    width: '100%',
    gap: 8,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  contactText: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -8,
    marginBottom: 24,
  },
  statCard: {
    width: '48%',
    margin: 8,
    padding: 16,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 28,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  menu: {
    gap: 12,
    marginBottom: 24,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  menuIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuLabel: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600' as any,
    color: Colors.textPrimary,
  },
  version: {
    fontSize: 12,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: 8,
  },
});
