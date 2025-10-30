import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';

type TabName = 'home' | 'calendar' | 'students' | 'profile';

interface BottomTabNavigatorProps {
  activeTab: TabName;
  onTabChange: (tab: TabName) => void;
}

export const BottomTabNavigator: React.FC<BottomTabNavigatorProps> = ({
  activeTab,
  onTabChange,
}) => {
  const tabs = [
    {
      name: 'home' as TabName,
      icon: 'home',
      iconOutline: 'home-outline',
      label: 'Главная',
    },
    {
      name: 'calendar' as TabName,
      icon: 'calendar',
      iconOutline: 'calendar-outline',
      label: 'Календарь',
    },
    {
      name: 'students' as TabName,
      icon: 'people',
      iconOutline: 'people-outline',
      label: 'Ученики',
    },
    {
      name: 'profile' as TabName,
      icon: 'person',
      iconOutline: 'person-outline',
      label: 'Профиль',
    },
  ];

  return (
    <View style={styles.tabBar}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.name;
        
        return (
          <TouchableOpacity
            key={tab.name}
            style={styles.tab}
            onPress={() => onTabChange(tab.name)}
            activeOpacity={0.7}
          >
            <Ionicons
              name={isActive ? tab.icon : tab.iconOutline}
              size={24}
              color={isActive ? Colors.primaryIndigo : Colors.textSecondary}
            />
            <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    backgroundColor: Colors.bgDark2,
    borderTopWidth: 1,
    borderTopColor: Colors.glassBorder,
    paddingBottom: 34,
    paddingTop: 8,
    height: 90,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 4,
    fontWeight: '600' as any,
  },
  tabLabelActive: {
    color: Colors.primaryIndigo,
  },
});

