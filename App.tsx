import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function App() {
  return (
    <SafeAreaProvider>
      <View style={styles.container}>
        <Text style={styles.text}>TeacherApp ✅</Text>
        <Text style={styles.subtext}>Минимальная версия работает!</Text>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0E27',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 32,
    fontWeight: '700' as any,
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subtext: {
    fontSize: 18,
    color: '#A0AEC0',
  },
});
