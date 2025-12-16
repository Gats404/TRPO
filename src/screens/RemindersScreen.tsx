import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  Switch,
  Alert,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useApp } from '../context/AppContext';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types/navigation';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const RemindersScreen = () => {
  const { theme } = useTheme();
  const { reminders, addReminder, toggleReminder, deleteReminder } = useApp();
  const navigation = useNavigation<NavigationProp>();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newReminderTitle, setNewReminderTitle] = useState('');
  const [newReminderTime, setNewReminderTime] = useState('');
  const [newReminderType, setNewReminderType] = useState<'meal' | 'water' | 'exercise'>('meal');

  const handleAddReminder = () => {
    if (!newReminderTitle || !newReminderTime) {
      Alert.alert('Ошибка', 'Заполните все поля');
      return;
    }
    addReminder({
      title: newReminderTitle,
      time: newReminderTime,
      enabled: true,
      type: newReminderType,
    });
    setNewReminderTitle('');
    setNewReminderTime('');
    setShowAddForm(false);
    Alert.alert('Успех', 'Напоминание добавлено');
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'meal': return 'restaurant';
      case 'water': return 'water';
      case 'exercise': return 'fitness';
      default: return 'alarm';
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.header, { backgroundColor: theme.surface }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Напоминания</Text>
        <TouchableOpacity onPress={() => setShowAddForm(!showAddForm)}>
          <Ionicons name="add" size={24} color={theme.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {showAddForm && (
          <View style={[styles.addForm, { backgroundColor: theme.surface }]}>
            <Text style={[styles.formTitle, { color: theme.text }]}>Новое напоминание</Text>
            <TextInput
              style={[styles.input, { color: theme.text, borderColor: theme.surfaceSecondary }]}
              placeholder="Название"
              placeholderTextColor={theme.textSecondary}
              value={newReminderTitle}
              onChangeText={setNewReminderTitle}
            />
            <TextInput
              style={[styles.input, { color: theme.text, borderColor: theme.surfaceSecondary }]}
              placeholder="Время (например, 08:00)"
              placeholderTextColor={theme.textSecondary}
              value={newReminderTime}
              onChangeText={setNewReminderTime}
            />
            <View style={styles.typeSelector}>
              {(['meal', 'water', 'exercise'] as const).map((type) => (
                <TouchableOpacity
                  key={type}
                  style={[
                    styles.typeButton,
                    { backgroundColor: newReminderType === type ? theme.primary : theme.surfaceSecondary },
                  ]}
                  onPress={() => setNewReminderType(type)}
                >
                  <Text style={[styles.typeButtonText, { color: newReminderType === type ? '#fff' : theme.text }]}>
                    {type === 'meal' ? 'Еда' : type === 'water' ? 'Вода' : 'Тренировка'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <View style={styles.formButtons}>
              <TouchableOpacity
                style={[styles.cancelButton, { backgroundColor: theme.surfaceSecondary }]}
                onPress={() => setShowAddForm(false)}
              >
                <Text style={[styles.cancelButtonText, { color: theme.text }]}>Отмена</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.saveButton, { backgroundColor: theme.primary }]}
                onPress={handleAddReminder}
              >
                <Text style={styles.saveButtonText}>Добавить</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        <View style={styles.section}>
          {reminders.length === 0 ? (
            <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
              Нет напоминаний. Добавьте новое напоминание.
            </Text>
          ) : (
            reminders.map((reminder) => (
              <View
                key={reminder.id}
                style={[styles.reminderCard, { backgroundColor: theme.surface }]}
              >
                <Ionicons
                  name={getTypeIcon(reminder.type) as any}
                  size={24}
                  color={reminder.enabled ? theme.primary : theme.textSecondary}
                />
                <View style={styles.reminderInfo}>
                  <Text style={[styles.reminderTitle, { color: theme.text }]}>
                    {reminder.title}
                  </Text>
                  <Text style={[styles.reminderTime, { color: theme.textSecondary }]}>
                    {reminder.time}
                  </Text>
                </View>
                <Switch
                  value={reminder.enabled}
                  onValueChange={() => toggleReminder(reminder.id)}
                  trackColor={{ false: theme.surfaceSecondary, true: theme.primary }}
                />
                <TouchableOpacity
                  onPress={() => {
                    Alert.alert(
                      'Удалить',
                      'Вы уверены?',
                      [
                        { text: 'Отмена', style: 'cancel' },
                        { text: 'Удалить', onPress: () => deleteReminder(reminder.id), style: 'destructive' },
                      ]
                    );
                  }}
                >
                  <Ionicons name="trash-outline" size={24} color={theme.textSecondary} />
                </TouchableOpacity>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
  addForm: {
    padding: 16,
    margin: 16,
    borderRadius: 12,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    marginBottom: 12,
  },
  typeSelector: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  typeButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  typeButtonText: {
    fontSize: 14,
    fontWeight: '500',
  },
  formButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '500',
  },
  saveButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  section: {
    padding: 16,
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 16,
    marginTop: 32,
  },
  reminderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    gap: 12,
  },
  reminderInfo: {
    flex: 1,
  },
  reminderTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  reminderTime: {
    fontSize: 14,
  },
});

export default RemindersScreen;


