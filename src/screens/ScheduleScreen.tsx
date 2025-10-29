import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/colors';
import { ScheduleItem } from '../components/ScheduleItem';
import { mockSchedule, mockClasses } from '../utils/mockData';

const WEEKDAYS = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];

export const ScheduleScreen = () => {
  const [selectedDay, setSelectedDay] = useState(new Date().getDay());

  const daySchedule = mockSchedule
    .filter(s => s.dayOfWeek === selectedDay)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Расписание</Text>
      </View>

      {/* Weekday Selector */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.weekdayContainer}
        contentContainerStyle={styles.weekdayContent}
      >
        {WEEKDAYS.map((day, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.weekdayButton,
              selectedDay === index && styles.weekdayButtonActive,
            ]}
            onPress={() => setSelectedDay(index)}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.weekdayText,
                selectedDay === index && styles.weekdayTextActive,
              ]}
            >
              {day}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Schedule List */}
      <ScrollView style={styles.scheduleList} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {daySchedule.length > 0 ? (
            daySchedule.map(schedule => {
              const classItem = mockClasses.find(c => c.id === schedule.classId)!;
              return (
                <ScheduleItem
                  key={schedule.id}
                  schedule={schedule}
                  classItem={classItem}
                />
              );
            })
          ) : (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>
                В этот день нет запланированных уроков
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    padding: 20,
    paddingBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.text.primary,
  },
  weekdayContainer: {
    maxHeight: 60,
  },
  weekdayContent: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 8,
  },
  weekdayButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  weekdayButtonActive: {
    backgroundColor: Colors.primary,
  },
  weekdayText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text.secondary,
  },
  weekdayTextActive: {
    color: Colors.text.inverse,
  },
  scheduleList: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingTop: 8,
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: Colors.text.secondary,
    textAlign: 'center',
  },
});

