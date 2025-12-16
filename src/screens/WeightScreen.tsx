import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  Alert,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useApp } from '../context/AppContext';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types/navigation';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const WeightScreen = () => {
  const { theme } = useTheme();
  const { userWeight, addWeight, weightHistory } = useApp();
  const navigation = useNavigation<NavigationProp>();
  const [newWeight, setNewWeight] = useState('');

  const handleAddWeight = () => {
    const weight = parseFloat(newWeight);
    if (isNaN(weight) || weight <= 0) {
      Alert.alert('Ошибка', 'Введите корректный вес');
      return;
    }
    addWeight(weight, new Date().toISOString().split('T')[0]);
    setNewWeight('');
    Alert.alert('Успех', 'Вес добавлен');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.header, { backgroundColor: theme.surface }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Мой Вес</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={[styles.currentWeightLabel, { color: theme.textSecondary }]}>
            Текущий вес
          </Text>
          <Text style={[styles.currentWeight, { color: theme.text }]}>
            {userWeight} кг
          </Text>
        </View>

        <View style={[styles.section, { backgroundColor: theme.surface, borderRadius: 12, padding: 16 }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Добавить вес</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={[styles.input, { color: theme.text, borderColor: theme.surfaceSecondary }]}
              placeholder="Введите вес (кг)"
              placeholderTextColor={theme.textSecondary}
              value={newWeight}
              onChangeText={setNewWeight}
              keyboardType="decimal-pad"
            />
            <Text style={[styles.unit, { color: theme.textSecondary }]}>кг</Text>
          </View>
          <TouchableOpacity
            style={[styles.addButton, { backgroundColor: theme.primary }]}
            onPress={handleAddWeight}
          >
            <Text style={styles.addButtonText}>Добавить</Text>
          </TouchableOpacity>
        </View>

        {weightHistory.length > 0 && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>История</Text>
            {weightHistory.slice().reverse().map((entry) => (
              <View
                key={entry.id}
                style={[styles.historyItem, { backgroundColor: theme.surface }]}
              >
                <Text style={[styles.historyDate, { color: theme.textSecondary }]}>
                  {new Date(entry.date).toLocaleDateString('ru-RU')}
                </Text>
                <Text style={[styles.historyWeight, { color: theme.text }]}>
                  {entry.weight} кг
                </Text>
              </View>
            ))}
          </View>
        )}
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
  section: {
    padding: 16,
  },
  currentWeightLabel: {
    fontSize: 14,
    marginBottom: 8,
  },
  currentWeight: {
    fontSize: 48,
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    marginRight: 8,
  },
  unit: {
    fontSize: 16,
  },
  addButton: {
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  historyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  historyDate: {
    fontSize: 14,
  },
  historyWeight: {
    fontSize: 18,
    fontWeight: '600',
  },
});

export default WeightScreen;


