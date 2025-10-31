import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../constants/colors';
import { GlassCard } from './GlassCard';
import { getTimezones, TimeZoneResponseDto } from '../services/dictionaryService';
import { authService } from '../services/authService';

export interface CreateStudentForm {
  firstName: string;
  lastName: string;
  birthDate: string; // YYYY-MM-DD
  phoneNumber: string;
  city: string;
  timeZone: string;
  grade: string; // as string input
  school: string;
  startDate?: string; // YYYY-MM-DD
  endDate?: string;   // YYYY-MM-DD
  agreedRate?: string; // number as string
}

interface CreateStudentModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: (form: CreateStudentForm) => void;
}

export const CreateStudentModal: React.FC<CreateStudentModalProps> = ({ visible, onClose, onSave }) => {
  const [form, setForm] = useState<CreateStudentForm>({
    firstName: '',
    lastName: '',
    birthDate: '',
    phoneNumber: '',
    city: '',
    timeZone: 'Europe/Moscow',
    grade: '',
    school: '',
    startDate: new Date().toISOString().slice(0, 10),
    endDate: '',
    agreedRate: '',
  });

  const [timezones, setTimezones] = useState<TimeZoneResponseDto[]>([]);
  const [tzOpen, setTzOpen] = useState(false);
  const [birthPickerOpen, setBirthPickerOpen] = useState(false);
  const now = new Date();
  const [birthYear, setBirthYear] = useState<number>(now.getFullYear());
  const [birthMonth, setBirthMonth] = useState<number>(now.getMonth() + 1); // 1-12
  const [birthDay, setBirthDay] = useState<number>(now.getDate());

  const years: number[] = Array.from({ length: 70 }, (_, i) => now.getFullYear() - i); // 70 лет назад
  const months = [
    { value: 1, label: 'Янв' },
    { value: 2, label: 'Фев' },
    { value: 3, label: 'Мар' },
    { value: 4, label: 'Апр' },
    { value: 5, label: 'Май' },
    { value: 6, label: 'Июн' },
    { value: 7, label: 'Июл' },
    { value: 8, label: 'Авг' },
    { value: 9, label: 'Сен' },
    { value: 10, label: 'Окт' },
    { value: 11, label: 'Ноя' },
    { value: 12, label: 'Дек' },
  ];
  const daysInMonth = new Date(birthYear, birthMonth, 0).getDate();
  const daysArr: number[] = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const list = await getTimezones(authService.getCurrentToken());
        if (mounted) {
          setTimezones(list);
          // Установим дефолт, если текущее значение пусто или отсутствует в словаре
          const exists = list.some(t => t.value === form.timeZone);
          if (!exists && list.length > 0) {
            setForm(prev => ({ ...prev, timeZone: list[0].value }));
          }
        }
      } catch {
        // ignore
      }
    };
    load();
    return () => { mounted = false; };
  }, []);

  const set = (k: keyof CreateStudentForm, v: string) => setForm(prev => ({ ...prev, [k]: v }));

  const handleSave = () => {
    if (!form.firstName.trim() || !form.lastName.trim()) {
      alert('Имя и фамилия обязательны');
      return;
    }
    onSave(form);
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <GlassCard style={styles.modal}>
            <View style={styles.header}>
              <Text style={styles.title}>Новый студент</Text>
              <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                <Ionicons name="close" size={24} color={Colors.textPrimary} />
              </TouchableOpacity>
            </View>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.row2}>
                <GlassCard style={styles.inputCard}><TextInput placeholder="Имя" placeholderTextColor={Colors.textSecondary} value={form.firstName} onChangeText={v => set('firstName', v)} style={styles.input} /></GlassCard>
                <GlassCard style={styles.inputCard}><TextInput placeholder="Фамилия" placeholderTextColor={Colors.textSecondary} value={form.lastName} onChangeText={v => set('lastName', v)} style={styles.input} /></GlassCard>
              </View>
              <View style={styles.sectionMini}><Text style={styles.miniLabel}>Дата рождения</Text></View>
              <View style={styles.row2}>
                <GlassCard style={styles.inputCard}>
                  <TouchableOpacity onPress={() => setBirthPickerOpen(true)} activeOpacity={0.8}>
                    <View style={styles.selectRow}>
                      <Text style={styles.input}>
                        {form.birthDate ? new Date(form.birthDate).toLocaleDateString('ru-RU') : 'Дата рождения'}
                      </Text>
                      <Ionicons name="calendar" size={18} color={Colors.textSecondary} />
                    </View>
                  </TouchableOpacity>
                </GlassCard>
                <GlassCard style={styles.inputCard}><TextInput placeholder="Телефон" placeholderTextColor={Colors.textSecondary} value={form.phoneNumber} onChangeText={v => set('phoneNumber', v)} style={styles.input} /></GlassCard>
              </View>
              {birthPickerOpen && (
                <View style={styles.birthPickerPanel}>
                  <View style={styles.birthColumns}>
                    <View style={styles.birthCol}>
                      <Text style={styles.miniLabel}>День</Text>
                      <ScrollView style={styles.birthList} nestedScrollEnabled showsVerticalScrollIndicator={false}>
                        {daysArr.map(d => (
                          <TouchableOpacity key={`d-${d}`} onPress={() => setBirthDay(d)}>
                            <Text style={[styles.selectItem, birthDay === d && styles.selectItemActive]}>{d}</Text>
                          </TouchableOpacity>
                        ))}
                      </ScrollView>
                    </View>
                    <View style={styles.birthCol}>
                      <Text style={styles.miniLabel}>Месяц</Text>
                      <ScrollView style={styles.birthList} nestedScrollEnabled showsVerticalScrollIndicator={false}>
                        {months.map(m => (
                          <TouchableOpacity key={`m-${m.value}`} onPress={() => setBirthMonth(m.value)}>
                            <Text style={[styles.selectItem, birthMonth === m.value && styles.selectItemActive]}>{m.label}</Text>
                          </TouchableOpacity>
                        ))}
                      </ScrollView>
                    </View>
                    <View style={styles.birthCol}>
                      <Text style={styles.miniLabel}>Год</Text>
                      <ScrollView style={styles.birthList} nestedScrollEnabled showsVerticalScrollIndicator={false}>
                        {years.map(y => (
                          <TouchableOpacity key={`y-${y}`} onPress={() => setBirthYear(y)}>
                            <Text style={[styles.selectItem, birthYear === y && styles.selectItemActive]}>{y}</Text>
                          </TouchableOpacity>
                        ))}
                      </ScrollView>
                    </View>
                  </View>
                  <View style={{ flexDirection: 'row', gap: 12, marginTop: 8 }}>
                    <TouchableOpacity style={styles.cancelButton} onPress={() => setBirthPickerOpen(false)}>
                      <Text style={styles.cancelText}>Отмена</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.saveButton} onPress={() => {
                      const mm = String(birthMonth).padStart(2, '0');
                      const dd = String(birthDay).padStart(2, '0');
                      set('birthDate', `${birthYear}-${mm}-${dd}`);
                      setBirthPickerOpen(false);
                    }}>
                      <LinearGradient colors={Colors.gradients.primary} style={styles.saveGradient}>
                        <Ionicons name="checkmark" size={20} color={Colors.textPrimary} />
                        <Text style={styles.saveText}>Выбрать</Text>
                      </LinearGradient>
                    </TouchableOpacity>
                  </View>
                </View>
              )}
              <View style={styles.row2}>
                <GlassCard style={styles.inputCard}><TextInput placeholder="Город" placeholderTextColor={Colors.textSecondary} value={form.city} onChangeText={v => set('city', v)} style={styles.input} /></GlassCard>
                <View style={[styles.inputCard, styles.selectWrapper]}>
                  <GlassCard>
                    <TouchableOpacity onPress={() => setTzOpen(v => !v)} activeOpacity={0.8}>
                      <View style={styles.selectRow}>
                        <Text style={styles.input}>{(timezones.find(t => t.value === form.timeZone)?.label) || form.timeZone || 'Часовой пояс'}</Text>
                        <Ionicons name={tzOpen ? 'chevron-up' : 'chevron-down'} size={18} color={Colors.textSecondary} />
                      </View>
                    </TouchableOpacity>
                  </GlassCard>
                  {tzOpen && (
                    <View style={styles.selectDropdown}>
                      <ScrollView style={styles.selectList} nestedScrollEnabled showsVerticalScrollIndicator={false}>
                        {timezones.map(tz => (
                          <TouchableOpacity key={tz.value} onPress={() => { set('timeZone', tz.value); setTzOpen(false); }}>
                            <Text style={styles.selectItem}>{tz.label}</Text>
                          </TouchableOpacity>
                        ))}
                      </ScrollView>
                    </View>
                  )}
                </View>
              </View>
              <View style={styles.row2}>
                <GlassCard style={styles.inputCard}><TextInput placeholder="Класс" placeholderTextColor={Colors.textSecondary} value={form.grade} onChangeText={v => set('grade', v)} keyboardType="number-pad" style={styles.input} /></GlassCard>
                <GlassCard style={styles.inputCard}><TextInput placeholder="Школа" placeholderTextColor={Colors.textSecondary} value={form.school} onChangeText={v => set('school', v)} style={styles.input} /></GlassCard>
              </View>
              {/* startDate не отображаем, подставляем автоматически на бэкенд */}
              <GlassCard style={styles.inputCard}><TextInput placeholder="Ставка (₽)" placeholderTextColor={Colors.textSecondary} value={form.agreedRate} onChangeText={v => set('agreedRate', v)} keyboardType="decimal-pad" style={styles.input} /></GlassCard>
            </ScrollView>
            <View style={styles.actions}>
              <TouchableOpacity style={styles.cancelButton} onPress={onClose}><Text style={styles.cancelText}>Отмена</Text></TouchableOpacity>
              <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                <LinearGradient colors={Colors.gradients.primary} style={styles.saveGradient}>
                  <Ionicons name="checkmark" size={20} color={Colors.textPrimary} />
                  <Text style={styles.saveText}>Создать</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </GlassCard>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'flex-end' },
  container: { maxHeight: '90%' },
  modal: { borderBottomLeftRadius: 0, borderBottomRightRadius: 0 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  title: { fontSize: 20, fontWeight: '700' as any, color: Colors.textPrimary },
  closeButton: { padding: 4 },
  row2: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  inputCard: { flex: 1, paddingHorizontal: 12, paddingVertical: 10 },
  input: { fontSize: 16, color: Colors.textPrimary },
  actions: { flexDirection: 'row', gap: 12, marginTop: 12 },
  cancelButton: { flex: 1, paddingVertical: 16, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.05)', alignItems: 'center' },
  cancelText: { fontSize: 16, fontWeight: '700' as any, color: Colors.textSecondary },
  saveButton: { flex: 1, borderRadius: 16, overflow: 'hidden' },
  saveGradient: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 16 },
  saveText: { fontSize: 16, fontWeight: '700' as any, color: Colors.textPrimary },
  sectionMini: { marginTop: 4 },
  miniLabel: { fontSize: 12, color: Colors.textSecondary, marginBottom: 6 },
  selectRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  selectList: { maxHeight: 200 },
  selectItem: { paddingVertical: 10, color: Colors.textPrimary },
  selectItemActive: { color: Colors.primaryIndigo, fontWeight: '700' as any },
  birthPickerPanel: { marginTop: 8 },
  birthColumns: { flexDirection: 'row', gap: 12 },
  birthCol: { flex: 1 },
  birthList: { maxHeight: 160 },
  selectWrapper: { position: 'relative', flex: 1 },
  selectDropdown: { position: 'absolute', top: 52, left: 0, right: 0, borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)', backgroundColor: 'rgba(20,20,28,0.95)', zIndex: 10 },
});


