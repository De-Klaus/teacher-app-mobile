import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { format } from 'date-fns';
import { Task } from '../types';
import { Colors } from '../constants/colors';
import { Card } from './Card';

interface TaskItemProps {
  task: Task;
  onToggle?: (taskId: string) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle }) => {
  const isOverdue = !task.completed && task.dueDate < new Date();

  return (
    <Card style={styles.container}>
      <TouchableOpacity
        style={styles.checkbox}
        onPress={() => onToggle?.(task.id)}
        activeOpacity={0.7}
      >
        <Ionicons
          name={task.completed ? 'checkbox' : 'square-outline'}
          size={24}
          color={task.completed ? Colors.success : Colors.text.secondary}
        />
      </TouchableOpacity>
      <View style={styles.content}>
        <Text style={[styles.title, task.completed && styles.completedText]}>
          {task.title}
        </Text>
        {task.description && (
          <Text style={[styles.description, task.completed && styles.completedText]}>
            {task.description}
          </Text>
        )}
        <View style={styles.footer}>
          <Ionicons
            name="calendar-outline"
            size={14}
            color={isOverdue ? Colors.error : Colors.text.secondary}
          />
          <Text style={[styles.date, isOverdue && styles.overdueDate]}>
            {format(task.dueDate, 'd MMMM, yyyy')}
          </Text>
        </View>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  checkbox: {
    marginRight: 12,
    paddingTop: 2,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600' as any,
    color: Colors.text.primary,
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: Colors.text.secondary,
    marginBottom: 8,
  },
  completedText: {
    textDecorationLine: 'line-through',
    opacity: 0.6,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  date: {
    fontSize: 13,
    color: Colors.text.secondary,
    marginLeft: 4,
  },
  overdueDate: {
    color: Colors.error,
    fontWeight: '500' as any,
  },
});

