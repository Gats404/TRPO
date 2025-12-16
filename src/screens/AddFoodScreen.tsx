import React, { useState, useEffect } from 'react';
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
import { useNavigation, useRoute } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types/navigation';

type NavigationProp = StackNavigationProp<RootStackParamList>;
type RouteProp = {
  params: {
    mealType: string;
    foodName?: string;
    productId?: number;
    productName?: string;
    productCalories?: number;
    productProtein?: number;
    productCarbs?: number;
    productFats?: number;
  };
};

const AddFoodScreen = () => {
  const { theme } = useTheme();
  const { addFoodItem } = useApp();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProp>();
  const mealType = route.params?.mealType || 'breakfast';
  const foodName = route.params?.foodName || route.params?.productName || '';
  const productCalories = route.params?.productCalories;
  const productProtein = route.params?.productProtein;
  const productCarbs = route.params?.productCarbs;
  const productFats = route.params?.productFats;

  const [name, setName] = useState(foodName);
  const [weight, setWeight] = useState('100'); // По умолчанию 100г
  const [caloriesPer100, setCaloriesPer100] = useState(productCalories?.toString() || '');
  const [proteinPer100, setProteinPer100] = useState(productProtein?.toString() || '');
  const [carbsPer100, setCarbsPer100] = useState(productCarbs?.toString() || '');
  const [fatsPer100, setFatsPer100] = useState(productFats?.toString() || '');

  // Автоматически заполняем данные из базы при загрузке
  useEffect(() => {
    if (productCalories !== undefined) {
      setCaloriesPer100(productCalories.toString());
    }
    if (productProtein !== undefined) {
      setProteinPer100(productProtein.toString());
    }
    if (productCarbs !== undefined) {
      setCarbsPer100(productCarbs.toString());
    }
    if (productFats !== undefined) {
      setFatsPer100(productFats.toString());
    }
  }, [productCalories, productProtein, productCarbs, productFats]);

  // Вычисляем КБЖУ на основе веса
  const calculateNutrition = (valuePer100: string, weight: string) => {
    const per100 = parseFloat(valuePer100) || 0;
    const weightValue = parseFloat(weight) || 0;
    return (per100 * weightValue) / 100;
  };

  const mealTypeMap: Record<string, 'breakfast' | 'lunch' | 'dinner' | 'snack'> = {
    'Завтрак': 'breakfast',
    'Обед': 'lunch',
    'Ужин': 'dinner',
    'Перекус/Другое': 'snack',
  };

  const handleAdd = () => {
    if (!name || !weight) {
      Alert.alert('Ошибка', 'Заполните название и вес продукта');
      return;
    }

    const weightValue = parseFloat(weight);
    if (isNaN(weightValue) || weightValue <= 0) {
      Alert.alert('Ошибка', 'Введите корректный вес');
      return;
    }

    // Вычисляем КБЖУ на основе веса
    const calories = calculateNutrition(caloriesPer100, weight);
    const protein = calculateNutrition(proteinPer100, weight);
    const carbs = calculateNutrition(carbsPer100, weight);
    const fats = calculateNutrition(fatsPer100, weight);

    const foodItem = {
      id: Date.now().toString(),
      name,
      calories: Math.round(calories * 10) / 10,
      protein: Math.round(protein * 10) / 10,
      carbs: Math.round(carbs * 10) / 10,
      fats: Math.round(fats * 10) / 10,
      weight: weightValue,
      mealType: mealTypeMap[mealType] || 'breakfast',
      date: new Date().toISOString().split('T')[0],
    };

    addFoodItem(foodItem);
    Alert.alert('Успех', 'Продукт добавлен в дневник');
    navigation.goBack();
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.header, { backgroundColor: theme.surface }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Добавить продукт</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={[styles.label, { color: theme.text }]}>Название продукта</Text>
          <TextInput
            style={[styles.input, { color: theme.text, borderColor: theme.surfaceSecondary }]}
            placeholder="Введите название"
            placeholderTextColor={theme.textSecondary}
            value={name}
            onChangeText={setName}
          />
        </View>

        <View style={styles.section}>
          <Text style={[styles.label, { color: theme.text }]}>Вес (г)</Text>
          <TextInput
            style={[styles.input, { color: theme.text, borderColor: theme.surfaceSecondary }]}
            placeholder="Введите вес"
            placeholderTextColor={theme.textSecondary}
            value={weight}
            onChangeText={setWeight}
            keyboardType="decimal-pad"
          />
        </View>

        <View style={[styles.section, { backgroundColor: theme.surface, borderRadius: 12, padding: 16 }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>КБЖУ (на 100г)</Text>
          <View style={styles.nutritionGrid}>
            <View style={styles.nutritionItem}>
              <Text style={[styles.nutritionLabel, { color: theme.textSecondary }]}>Калории</Text>
              <TextInput
                style={[styles.nutritionInput, { color: theme.text, borderColor: theme.surfaceSecondary }]}
                placeholder="0"
                placeholderTextColor={theme.textSecondary}
                value={caloriesPer100}
                onChangeText={setCaloriesPer100}
                keyboardType="decimal-pad"
              />
            </View>
            <View style={styles.nutritionItem}>
              <Text style={[styles.nutritionLabel, { color: theme.textSecondary }]}>Белки</Text>
              <TextInput
                style={[styles.nutritionInput, { color: theme.text, borderColor: theme.surfaceSecondary }]}
                placeholder="0"
                placeholderTextColor={theme.textSecondary}
                value={proteinPer100}
                onChangeText={setProteinPer100}
                keyboardType="decimal-pad"
              />
            </View>
            <View style={styles.nutritionItem}>
              <Text style={[styles.nutritionLabel, { color: theme.textSecondary }]}>Углеводы</Text>
              <TextInput
                style={[styles.nutritionInput, { color: theme.text, borderColor: theme.surfaceSecondary }]}
                placeholder="0"
                placeholderTextColor={theme.textSecondary}
                value={carbsPer100}
                onChangeText={setCarbsPer100}
                keyboardType="decimal-pad"
              />
            </View>
            <View style={styles.nutritionItem}>
              <Text style={[styles.nutritionLabel, { color: theme.textSecondary }]}>Жиры</Text>
              <TextInput
                style={[styles.nutritionInput, { color: theme.text, borderColor: theme.surfaceSecondary }]}
                placeholder="0"
                placeholderTextColor={theme.textSecondary}
                value={fatsPer100}
                onChangeText={setFatsPer100}
                keyboardType="decimal-pad"
              />
            </View>
          </View>
        </View>

        {weight && parseFloat(weight) > 0 && (
          <View style={[styles.section, { backgroundColor: theme.surface, borderRadius: 12, padding: 16 }]}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              КБЖУ на {weight}г
            </Text>
            <View style={styles.calculatedNutrition}>
              <View style={styles.calculatedItem}>
                <Text style={[styles.calculatedLabel, { color: theme.textSecondary }]}>Калории</Text>
                <Text style={[styles.calculatedValue, { color: theme.primary }]}>
                  {Math.round(calculateNutrition(caloriesPer100, weight) * 10) / 10} ккал
                </Text>
              </View>
              <View style={styles.calculatedItem}>
                <Text style={[styles.calculatedLabel, { color: theme.textSecondary }]}>Белки</Text>
                <Text style={[styles.calculatedValue, { color: theme.text }]}>
                  {Math.round(calculateNutrition(proteinPer100, weight) * 10) / 10} г
                </Text>
              </View>
              <View style={styles.calculatedItem}>
                <Text style={[styles.calculatedLabel, { color: theme.textSecondary }]}>Углеводы</Text>
                <Text style={[styles.calculatedValue, { color: theme.text }]}>
                  {Math.round(calculateNutrition(carbsPer100, weight) * 10) / 10} г
                </Text>
              </View>
              <View style={styles.calculatedItem}>
                <Text style={[styles.calculatedLabel, { color: theme.textSecondary }]}>Жиры</Text>
                <Text style={[styles.calculatedValue, { color: theme.text }]}>
                  {Math.round(calculateNutrition(fatsPer100, weight) * 10) / 10} г
                </Text>
              </View>
            </View>
          </View>
        )}

        <View style={styles.section}>
          <TouchableOpacity
            style={[styles.addButton, { backgroundColor: theme.primary }]}
            onPress={handleAdd}
          >
            <Text style={styles.addButtonText}>Добавить в дневник</Text>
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
  content: {
    flex: 1,
  },
  section: {
    padding: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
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
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  nutritionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  nutritionItem: {
    width: '48%',
  },
  nutritionLabel: {
    fontSize: 12,
    marginBottom: 4,
  },
  nutritionInput: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
  },
  calculatedNutrition: {
    gap: 8,
  },
  calculatedItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  calculatedLabel: {
    fontSize: 14,
  },
  calculatedValue: {
    fontSize: 16,
    fontWeight: '600',
  },
});

export default AddFoodScreen;

