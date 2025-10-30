import React, { useState } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import { LoginScreen } from './src/screens/LoginScreen';
import { RegisterScreen } from './src/screens/RegisterScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { CalendarScreen } from './src/screens/CalendarScreen';
import { StudentsScreen } from './src/screens/StudentsScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { BottomTabNavigator } from './src/navigation/BottomTabNavigator';
import { User } from './src/types';
import { Colors } from './src/constants/colors';

type AuthScreen = 'login' | 'register';
type MainTab = 'home' | 'calendar' | 'students' | 'profile';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authScreen, setAuthScreen] = useState<AuthScreen>('login');
  const [activeTab, setActiveTab] = useState<MainTab>('home');

  // Обработчики аутентификации
  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsAuthenticated(false);
    setAuthScreen('login');
  };

  const handleRegisterSuccess = () => {
    setAuthScreen('login');
  };

  // Рендер экранов
  const renderAuthScreen = () => {
    if (authScreen === 'login') {
      return (
        <LoginScreen
          onLoginSuccess={handleLoginSuccess}
          onNavigateToRegister={() => setAuthScreen('register')}
        />
      );
    }

    return (
      <RegisterScreen
        onRegisterSuccess={handleRegisterSuccess}
        onNavigateToLogin={() => setAuthScreen('login')}
      />
    );
  };

  const renderMainScreen = () => {
    switch (activeTab) {
      case 'home':
        return <HomeScreen currentUser={currentUser!} />;
      case 'calendar':
        return <CalendarScreen />;
      case 'students':
        return <StudentsScreen />;
      case 'profile':
        return <ProfileScreen currentUser={currentUser!} onLogout={handleLogout} />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {!isAuthenticated ? (
        // Экраны аутентификации
        renderAuthScreen()
      ) : (
        // Основное приложение
        <>
          <View style={styles.screen}>{renderMainScreen()}</View>
          <BottomTabNavigator
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bgDark1,
  },
  screen: {
    flex: 1,
  },
});
