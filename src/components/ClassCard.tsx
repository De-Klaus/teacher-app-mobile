import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Class } from '../types';
import { Colors } from '../constants/colors';
import { Card } from './Card';

interface ClassCardProps {
  classItem: Class;
  onPress?: () => void;
}

export const ClassCard: React.FC<ClassCardProps> = ({ classItem, onPress }) => {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Card>
        <View style={styles.container}>
          <View style={[styles.colorBar, { backgroundColor: classItem.color }]} />
          <View style={styles.content}>
            <View style={styles.header}>
              <Text style={styles.className}>{classItem.name}</Text>
              <Ionicons name="chevron-forward" size={20} color={Colors.text.secondary} />
            </View>
            <Text style={styles.subject}>{classItem.subject}</Text>
            <View style={styles.footer}>
              <Ionicons name="people" size={16} color={Colors.text.secondary} />
              <Text style={styles.studentCount}>
                {classItem.students.length} {classItem.students.length === 1 ? 'ученик' : 'учеников'}
              </Text>
            </View>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
  },
  colorBar: {
    width: 4,
    borderRadius: 2,
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  className: {
    fontSize: 18,
    fontWeight: '600' as any,
    color: Colors.text.primary,
  },
  subject: {
    fontSize: 14,
    color: Colors.text.secondary,
    marginBottom: 8,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  studentCount: {
    fontSize: 14,
    color: Colors.text.secondary,
    marginLeft: 6,
  },
});

