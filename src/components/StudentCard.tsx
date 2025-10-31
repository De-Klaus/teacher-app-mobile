import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Student } from '../types';
import { Colors } from '../constants/colors';
import { GlassCard } from './GlassCard';

interface StudentCardProps {
  student: Student;
  onPress?: () => void;
  statusMeta?: { text: string; color: string };
}

export const StudentCard: React.FC<StudentCardProps> = ({ student, onPress, statusMeta }) => {
  const isActive = student.status === 'ACTIVE';

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={styles.touchable}>
      <GlassCard style={styles.container}>
        <View style={styles.content}>
          {/* Аватар с градиентом */}
          {isActive ? (
            <LinearGradient
              colors={Colors.gradients.primary}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.avatar}
            >
              <Text style={styles.avatarText}>
                {student.firstName?.charAt(0) || '?'}{student.lastName?.charAt(0) || '?'}
              </Text>
            </LinearGradient>
          ) : (
            <View style={[styles.avatar, styles.avatarInactive]}>
              <Text style={styles.avatarText}>
                {student.firstName?.charAt(0) || '?'}{student.lastName?.charAt(0) || '?'}
              </Text>
            </View>
          )}

          {/* Информация */}
          <View style={styles.info}>
            <View style={styles.nameRow}>
              <Text style={styles.name}>
                {student.firstName} {student.lastName}
              </Text>
              {isActive && (
                <View style={styles.activeBadge}>
                  <View style={styles.activeDot} />
                </View>
              )}
            </View>
            
            <View style={styles.details}>
              {student.grade && (
                <View style={styles.detail}>
                  <View style={styles.detailIcon}>
                    <Ionicons name="school" size={14} color={Colors.primaryIndigo} />
                  </View>
                  <Text style={styles.detailText}>{student.grade} класс</Text>
                </View>
              )}
              {student.school && (
                <View style={styles.detail}>
                  <View style={styles.detailIcon}>
                    <Ionicons name="business" size={14} color={Colors.accentPurple} />
                  </View>
                  <Text style={styles.detailText} numberOfLines={1}>
                    {student.school}
                  </Text>
                </View>
              )}
            </View>
            
            {statusMeta && (
              <View style={[styles.inactiveBadge, { backgroundColor: (statusMeta.color === 'success' ? Colors.secondaryGreen : statusMeta.color === 'error' ? Colors.statusCancelled : Colors.accentPurple) + '20' }]}>
                <Ionicons name="ellipse" size={10} color={statusMeta.color === 'success' ? Colors.secondaryGreen : statusMeta.color === 'error' ? Colors.statusCancelled : Colors.accentPurple} />
                <Text style={[styles.inactiveText, { color: statusMeta.color === 'success' ? Colors.secondaryGreen : statusMeta.color === 'error' ? Colors.statusCancelled : Colors.accentPurple }]}>{statusMeta.text}</Text>
              </View>
            )}
          </View>

          {/* Стрелка в градиентном круге */}
          <View style={styles.chevronContainer}>
            <LinearGradient
              colors={['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.chevronCircle}
            >
              <Ionicons
                name="chevron-forward"
                size={20}
                color={Colors.textPrimary}
              />
            </LinearGradient>
          </View>
        </View>
      </GlassCard>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  touchable: {
    marginBottom: 12,
  },
  container: {},
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  avatarInactive: {
    backgroundColor: Colors.textSecondary + '80',
  },
  avatarText: {
    fontSize: 22,
    fontWeight: '800' as any,
    color: Colors.textPrimary,
  },
  info: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  name: {
    fontSize: 18,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
  },
  activeBadge: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.secondaryGreen + '40',
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.secondaryGreen,
  },
  details: {
    gap: 6,
  },
  detail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  detailIcon: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailText: {
    fontSize: 14,
    color: Colors.textSecondary,
    flex: 1,
  },
  inactiveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: Colors.statusCancelled + '20',
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  inactiveText: {
    fontSize: 12,
    fontWeight: '600' as any,
    color: Colors.statusCancelled,
  },
  chevronContainer: {
    marginLeft: 12,
  },
  chevronCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

