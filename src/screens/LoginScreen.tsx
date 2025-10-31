import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../constants/colors';
import { FuturisticBackground } from '../components/FuturisticBackground';
import { GlassCard } from '../components/GlassCard';
import { authService } from '../services/authService';
import { User } from '../types';

interface LoginScreenProps {
  onLoginSuccess: (user: User) => void;
  onNavigateToRegister: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  onLoginSuccess,
  onNavigateToRegister
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    // Валидация
    if (!email.trim() || !password.trim()) {
      Alert.alert('Ошибка', 'Заполните все поля');
      return;
    }

    if (!email.includes('@')) {
      Alert.alert('Ошибка', 'Введите корректный email');
      return;
    }

    setIsLoading(true);

    try {
      const response = await authService.signIn({ email, password });
      const profile = await authService.fetchCurrentUserFromToken();
      onLoginSuccess(profile || response.user);
    } catch (error) {
      Alert.alert(
        'Ошибка входа',
        'Неверный email или пароль\n\nПопробуйте:\nemail:ek.vk.teacher@smart.school\nпароль: teacher'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickLogin = async () => {
    setEmail('ek.vk.teacher@smart.school');
    setPassword('teacher');

    setIsLoading(true);
    try {
      const response = await authService.signIn({
        email: 'ek.vk.teacher@smart.school',
        password: 'teacher'
      });
      const profile = await authService.fetchCurrentUserFromToken();
      onLoginSuccess(profile || response.user);
    } catch (error) {
      Alert.alert('Ошибка', 'Не удалось войти');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    try {
      const response = await authService.signInWithGoogle();
      const profile = await authService.fetchCurrentUserFromToken();
      onLoginSuccess(profile || response.user);
    } catch (error) {
      Alert.alert('Ошибка', 'Не удалось войти через Google');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <FuturisticBackground />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Логотип и заголовок */}
          <View style={styles.header}>
            <LinearGradient
              colors={Colors.gradients.primary}
              style={styles.logoContainer}
            >
              <Ionicons name="school" size={48} color={Colors.textPrimary} />
            </LinearGradient>
            <Text style={styles.title}>Teacher App</Text>
            <Text style={styles.subtitle}>Войдите в свой аккаунт</Text>
          </View>

          {/* Форма входа */}
          <GlassCard style={styles.formCard}>
            {/* Email */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="mail" size={20} color={Colors.textSecondary} />
                <TextInput
                  style={styles.input}
                  placeholder="your@email.com"
                  placeholderTextColor={Colors.textSecondary}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
            </View>

            {/* Password */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Пароль</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="lock-closed" size={20} color={Colors.textSecondary} />
                <TextInput
                  style={styles.input}
                  placeholder="Введите пароль"
                  placeholderTextColor={Colors.textSecondary}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  style={styles.eyeButton}
                >
                  <Ionicons
                    name={showPassword ? 'eye-off' : 'eye'}
                    size={20}
                    color={Colors.textSecondary}
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Забыли пароль */}
            <TouchableOpacity style={styles.forgotButton}>
              <Text style={styles.forgotText}>Забыли пароль?</Text>
            </TouchableOpacity>

            {/* Кнопка входа */}
            <TouchableOpacity
              style={styles.loginButton}
              onPress={handleLogin}
              disabled={isLoading}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={Colors.gradients.primary}
                style={styles.loginGradient}
              >
                {isLoading ? (
                  <ActivityIndicator color={Colors.textPrimary} />
                ) : (
                  <>
                    <Ionicons name="log-in" size={20} color={Colors.textPrimary} />
                    <Text style={styles.loginText}>Войти</Text>
                  </>
                )}
              </LinearGradient>
            </TouchableOpacity>

            {/* Google вход (мок) */}
            <TouchableOpacity
              style={styles.googleButton}
              onPress={handleGoogleLogin}
              disabled={isLoading}
              activeOpacity={0.85}
            >
              <Ionicons name="logo-google" size={16} color={Colors.textPrimary} />
              <Text style={styles.googleText}>Войти через Google</Text>
            </TouchableOpacity>

            {/* Быстрый вход (для демо) */}
            <TouchableOpacity
              style={styles.quickLoginButton}
              onPress={handleQuickLogin}
              disabled={isLoading}
            >
              <Ionicons name="flash" size={16} color={Colors.accentPurple} />
              <Text style={styles.quickLoginText}>Быстрый вход (демо)</Text>
            </TouchableOpacity>
          </GlassCard>

          {/* Регистрация */}
          <View style={styles.registerSection}>
            <Text style={styles.registerQuestion}>Нет аккаунта?</Text>
            <TouchableOpacity onPress={onNavigateToRegister}>
              <Text style={styles.registerLink}>Зарегистрироваться</Text>
            </TouchableOpacity>
          </View>

          {/* Подсказка */}
          <View style={styles.hint}>
            <Ionicons name="information-circle" size={16} color={Colors.textSecondary} />
            <Text style={styles.hintText}>
              Тестовый аккаунт:{'\n'}
              Email: ek.vk.teacher@smart.school{'\n'}
              Пароль: teacher
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
    paddingTop: 80,
    paddingBottom: 40,
  },

  // Заголовок
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: Colors.primaryIndigo,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: '800' as any,
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
  },

  // Форма
  formCard: {
    marginBottom: 24,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600' as any,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: Colors.textPrimary,
  },
  eyeButton: {
    padding: 4,
  },
  forgotButton: {
    alignSelf: 'flex-end',
    marginBottom: 24,
  },
  forgotText: {
    fontSize: 14,
    color: Colors.primaryIndigo,
    fontWeight: '600' as any,
  },

  // Кнопка входа
  loginButton: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: Colors.primaryIndigo,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 10,
    marginBottom: 16,
  },
  loginGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
  },
  loginText: {
    fontSize: 18,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
  },

  // Быстрый вход
  quickLoginButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
    backgroundColor: Colors.accentPurple + '20',
    borderRadius: 12,
  },
  quickLoginText: {
    fontSize: 14,
    fontWeight: '600' as any,
    color: Colors.accentPurple,
  },

  // Google
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  googleText: {
    fontSize: 14,
    fontWeight: '600' as any,
    color: Colors.textPrimary,
  },

  // Регистрация
  registerSection: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 24,
  },
  registerQuestion: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  registerLink: {
    fontSize: 14,
    fontWeight: '700' as any,
    color: Colors.primaryIndigo,
  },

  // Подсказка
  hint: {
    flexDirection: 'row',
    gap: 8,
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 12,
    borderLeftWidth: 3,
    borderLeftColor: Colors.primaryIndigo,
  },
  hintText: {
    flex: 1,
    fontSize: 12,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
});

