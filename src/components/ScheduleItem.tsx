import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Schedule, Class } from '../types';
import { Colors } from '../constants/colors';
import { Card } from './Card';

interface ScheduleItemProps {
  schedule: Schedule;
  classItem: Class;
}

export const ScheduleItem: React.FC<ScheduleItemProps> = ({ schedule, classItem }) => {
  return (
    <Card style={styles.container}>
      <View style={[styles.colorIndicator, { backgroundColor: classItem.color }]} />
      <View style={styles.content}>
        <View style={styles.timeContainer}>
          <Ionicons name="time-outline" size={18} color={Colors.text.secondary} />
          <Text style={styles.time}>
            {schedule.startTime} - {schedule.endTime}
          </Text>
        </View>
        <Text style={styles.className}>{classItem.name}</Text>
        <Text style={styles.subject}>{classItem.subject}</Text>
        {schedule.room && (
          <View style={styles.roomContainer}>
            <Ionicons name="location-outline" size={16} color={Colors.text.secondary} />
            <Text style={styles.room}>{schedule.room}</Text>
          </View>
        )}
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 12,
  },
  colorIndicator: {
    width: 4,
    borderRadius: 2,
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  time: {
    fontSize: 14,
    fontWeight: '600' as any,
    color: Colors.text.primary,
    marginLeft: 6,
  },
  className: {
    fontSize: 16,
    fontWeight: '600' as any,
    color: Colors.text.primary,
    marginBottom: 2,
  },
  subject: {
    fontSize: 14,
    color: Colors.text.secondary,
    marginBottom: 6,
  },
  roomContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  room: {
    fontSize: 13,
    color: Colors.text.secondary,
    marginLeft: 4,
  },
});

