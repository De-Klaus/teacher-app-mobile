import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Student } from '../types';
import { Colors } from '../constants/colors';
import { GlassCard } from './GlassCard';

interface StudentCardProps {
  student: Student;
  onPress?: () => void;
}

export const StudentCard: React.FC<StudentCardProps> = ({ student, onPress }) => {
  const isActive = student.status === 'ACTIVE';

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <GlassCard style={styles.container}>
        <View style={styles.content}>
          {/* Аватар */}
          <View style={[styles.avatar, !isActive && styles.avatarInactive]}>
            <Text style={styles.avatarText}>
              {student.firstName?.charAt(0) || '?'}{student.lastName?.charAt(0) || '?'}
            </Text>
          </View>

          {/* Информация */}
          <View style={styles.info}>
            <Text style={styles.name}>
              {student.firstName} {student.lastName}
            </Text>
            <View style={styles.details}>
              {student.grade && (
                <View style={styles.detail}>
                  <Ionicons name="school-outline" size={14} color={Colors.textSecondary} />
                  <Text style={styles.detailText}>{student.grade} класс</Text>
                </View>
              )}
              {student.school && (
                <View style={styles.detail}>
                  <Ionicons name="business-outline" size={14} color={Colors.textSecondary} />
                  <Text style={styles.detailText} numberOfLines={1}>
                    {student.school}
                  </Text>
                </View>
              )}
            </View>
            {!isActive && (
              <View style={styles.inactiveBadge}>
                <Text style={styles.inactiveText}>Неактивен</Text>
              </View>
            )}
          </View>

          {/* Стрелка */}
          <Ionicons
            name="chevron-forward"
            size={20}
            color={Colors.textSecondary}
            style={styles.chevron}
          />
        </View>
      </GlassCard>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primaryIndigo,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarInactive: {
    backgroundColor: Colors.textSecondary,
  },
  avatarText: {
    fontSize: 20,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 17,
    fontWeight: '600' as any,
    color: Colors.textPrimary,
    marginBottom: 6,
  },
  details: {
    gap: 4,
  },
  detail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  detailText: {
    fontSize: 13,
    color: Colors.textSecondary,
    flex: 1,
  },
  inactiveBadge: {
    marginTop: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: Colors.statusCancelled + '33',
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  inactiveText: {
    fontSize: 11,
    fontWeight: '600' as any,
    color: Colors.statusCancelled,
  },
  chevron: {
    marginLeft: 8,
  },
});

