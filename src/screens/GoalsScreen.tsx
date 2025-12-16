import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types/navigation';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const GoalsScreen = () => {
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProp>();
  const [calories, setCalories] = useState('3250');
  const [carbsPercent, setCarbsPercent] = useState('55');
  const [proteinPercent, setProteinPercent] = useState('31');
  const [fatPercent, setFatPercent] = useState('14');

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.surface }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Мои цели</Text>
        <TouchableOpacity>
          <Text style={[styles.saveButton, { color: theme.primary }]}>Сохранить</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {/* Calories Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Требуемые показатели калорий
          </Text>
          <View style={styles.inputContainer}>
            <Text style={[styles.inputLabel, { color: theme.text }]}>Калории</Text>
            <View style={styles.inputRow}>
              <TextInput
                style={[styles.input, { color: theme.text, borderColor: theme.surfaceSecondary }]}
                value={calories}
                onChangeText={setCalories}
                keyboardType="numeric"
              />
              <Text style={[styles.inputUnit, { color: theme.text }]}>кал</Text>
            </View>
          </View>
          <Text style={[styles.description, { color: theme.textSecondary }]}>
            fatsecret рассчитывает Ваше Рекомендуемое Суточное Количество или РСК, чтобы дать вам
            ежедневную цель количества калорий, нужных для достижения вашего желаемого веса.
          </Text>
          <TouchableOpacity
            style={[styles.calculateButton, { backgroundColor: theme.primary }]}
          >
            <Text style={styles.calculateButtonText}>ВЫЧИСЛИТЬ МОЁ РСК</Text>
          </TouchableOpacity>
        </View>

        {/* Macronutrients Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Требуемые показатели макроэлементов
          </Text>
          
          <View style={styles.macroItem}>
            <Text style={[styles.macroLabel, { color: theme.text }]}>Углеводы</Text>
            <Text style={[styles.macroValue, { color: theme.text }]}>450г</Text>
            <View style={styles.inputRow}>
              <TextInput
                style={[styles.macroInput, { color: theme.text, borderColor: theme.surfaceSecondary }]}
                value={carbsPercent}
                onChangeText={setCarbsPercent}
                keyboardType="numeric"
              />
              <Text style={[styles.inputUnit, { color: theme.text }]}>%</Text>
            </View>
          </View>

          <View style={styles.macroItem}>
            <Text style={[styles.macroLabel, { color: theme.text }]}>Белки</Text>
            <Text style={[styles.macroValue, { color: theme.text }]}>250г</Text>
            <View style={styles.inputRow}>
              <TextInput
                style={[styles.macroInput, { color: theme.text, borderColor: theme.surfaceSecondary }]}
                value={proteinPercent}
                onChangeText={setProteinPercent}
                keyboardType="numeric"
              />
              <Text style={[styles.inputUnit, { color: theme.text }]}>%</Text>
            </View>
          </View>

          <View style={styles.macroItem}>
            <Text style={[styles.macroLabel, { color: theme.text }]}>Жиры</Text>
            <Text style={[styles.macroValue, { color: theme.text }]}>50г</Text>
            <View style={styles.inputRow}>
              <TextInput
                style={[styles.macroInput, { color: theme.text, borderColor: theme.surfaceSecondary }]}
                value={fatPercent}
                onChangeText={setFatPercent}
                keyboardType="numeric"
              />
              <Text style={[styles.inputUnit, { color: theme.text }]}>%</Text>
            </View>
          </View>

          <TouchableOpacity
            style={[styles.calculateButton, { backgroundColor: theme.primary }]}
          >
            <Text style={styles.calculateButtonText}>ИСПОЛЬЗОВАТЬ ГРАММЫ</Text>
          </TouchableOpacity>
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
  saveButton: {
    fontSize: 16,
    fontWeight: '500',
  },
  content: {
    flex: 1,
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  inputContainer: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 8,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  macroInput: {
    width: 80,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  inputUnit: {
    fontSize: 16,
    fontWeight: '500',
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  calculateButton: {
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  calculateButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  macroItem: {
    marginBottom: 20,
  },
  macroLabel: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 8,
  },
  macroValue: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
});

export default GoalsScreen;

