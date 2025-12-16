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
import { useApp } from '../context/AppContext';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types/navigation';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const DiaryScreen = () => {
  const { theme } = useTheme();
  const { foodItems, getDailyCalories, dailyCaloriesGoal } = useApp();
  const navigation = useNavigation<NavigationProp>();
  const [selectedDay, setSelectedDay] = useState('Вт');
  
  const today = new Date().toISOString().split('T')[0];
  const calories = getDailyCalories(today);
  const todayFoods = foodItems.filter(item => item.date === today);
  
  const getMealCalories = (mealType: string) => {
    const mealTypeMap: Record<string, 'breakfast' | 'lunch' | 'dinner' | 'snack'> = {
      'Завтрак': 'breakfast',
      'Обед': 'lunch',
      'Ужин': 'dinner',
      'Перекус/Другое': 'snack',
    };
    return todayFoods
      .filter(item => item.mealType === mealTypeMap[mealType])
      .reduce((sum, item) => sum + item.calories, 0);
  };

  const days = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
  const meals = [
    { id: 1, name: 'Завтрак', icon: 'sunny', color: '#FFC107' },
    { id: 2, name: 'Обед', icon: 'partly-sunny', color: '#03A9F4' },
    { id: 3, name: 'Ужин', icon: 'sunny-outline', color: '#FF9800' },
    { id: 4, name: 'Перекус/Другое', icon: 'moon', color: '#9C27B0' },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.surface }]}>
        <View style={styles.headerLeft}>
          <View style={[styles.profileIcon, { backgroundColor: theme.surfaceSecondary }]} />
          <Ionicons name="notifications-outline" size={24} color={theme.text} />
        </View>
        <View style={styles.headerRight}>
          <Ionicons name="search" size={24} color={theme.text} style={styles.headerIcon} />
          <Ionicons name="calendar" size={24} color={theme.text} />
        </View>
      </View>

      <ScrollView style={styles.content}>
        {/* Today Section */}
        <View style={styles.section}>
          <Text style={[styles.title, { color: theme.text }]}>Сегодня</Text>
          
          {/* Days of week */}
          <View style={styles.daysContainer}>
            {days.map((day) => (
              <TouchableOpacity
                key={day}
                style={[
                  styles.dayCircle,
                  selectedDay === day && { backgroundColor: theme.primary },
                ]}
                onPress={() => setSelectedDay(day)}
              >
                <Text
                  style={[
                    styles.dayText,
                    { color: selectedDay === day ? theme.background : theme.textSecondary },
                  ]}
                >
                  {day}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Streak */}
          <View style={styles.streakContainer}>
            <Text style={[styles.streakText, { color: theme.text }]}>
              0 <Ionicons name="flame" size={16} color="#FF9800" /> Запишите еду, чтобы начать серию
            </Text>
            <Ionicons name="information-circle-outline" size={20} color={theme.textSecondary} />
          </View>
        </View>

        {/* Diet Plans */}
        <View style={styles.section}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.plansScroll}>
            <View style={[styles.planCard, { backgroundColor: '#FFC107' }]}>
              <Text style={styles.planTitle}>Средиземноморская диета</Text>
              <Text style={styles.planCalories}>2400 кал</Text>
              <View style={styles.planFooter}>
                <Ionicons name="bookmark" size={12} color="#000" />
                <Text style={styles.planFooterText}>Планы Питания от fatsecret</Text>
              </View>
            </View>
            <View style={[styles.planCard, { backgroundColor: '#FF9800' }]}>
              <Text style={styles.planTitle}>Высокобелковая</Text>
              <Text style={styles.planCalories}>2400 кал</Text>
              <View style={styles.planFooter}>
                <Ionicons name="bookmark" size={12} color="#000" />
                <Text style={styles.planFooterText}>Планы Питания</Text>
              </View>
            </View>
          </ScrollView>
        </View>

        {/* Nutrient Summary */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.collapseButton}>
            <Text style={[styles.collapseText, { color: theme.text }]}>Свернуть</Text>
            <Ionicons name="chevron-up" size={16} color={theme.text} />
          </TouchableOpacity>
          <View style={styles.nutrientsRow}>
            <View style={styles.nutrientItem}>
              <Text style={[styles.nutrientLabel, { color: theme.textSecondary }]}>Жиры</Text>
              <Text style={[styles.nutrientValue, { color: theme.text }]}>-</Text>
            </View>
            <View style={styles.nutrientItem}>
              <Text style={[styles.nutrientLabel, { color: theme.textSecondary }]}>Углев</Text>
              <Text style={[styles.nutrientValue, { color: theme.text }]}>-</Text>
            </View>
            <View style={styles.nutrientItem}>
              <Text style={[styles.nutrientLabel, { color: theme.textSecondary }]}>Белк</Text>
              <Text style={[styles.nutrientValue, { color: theme.text }]}>-</Text>
            </View>
            <View style={styles.nutrientItem}>
              <Text style={[styles.nutrientLabel, { color: theme.textSecondary }]}>РСК</Text>
              <Text style={[styles.nutrientValue, { color: theme.text }]}>-</Text>
            </View>
            <View style={styles.nutrientItem}>
              <Text style={[styles.nutrientLabel, { color: theme.textSecondary }]}>Калории</Text>
              <Text style={[styles.nutrientValue, { color: theme.text }]}>{calories}</Text>
              <Text style={[styles.nutrientGoal, { color: theme.textSecondary }]}>
                / {dailyCaloriesGoal}
              </Text>
            </View>
          </View>
        </View>

        {/* Meals */}
        <View style={styles.section}>
          {meals.map((meal) => (
            <TouchableOpacity
              key={meal.id}
              style={[styles.mealCard, { backgroundColor: theme.surface }]}
              onPress={() => navigation.navigate('FoodSearch', { mealType: meal.name })}
            >
              <View style={styles.mealLeft}>
                <Ionicons name={meal.icon as any} size={24} color={meal.color} />
                <View>
                  <Text style={[styles.mealName, { color: theme.text }]}>{meal.name}</Text>
                  {getMealCalories(meal.name) > 0 && (
                    <Text style={[styles.mealCalories, { color: theme.textSecondary }]}>
                      {getMealCalories(meal.name)} ккал
                    </Text>
                  )}
                </View>
              </View>
              <TouchableOpacity
                style={[styles.addButton, { backgroundColor: theme.primary }]}
                onPress={() => navigation.navigate('FoodSearch', { mealType: meal.name })}
              >
                <Text style={styles.addButtonText}>+</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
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
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  headerIcon: {
    marginRight: 8,
  },
  profileIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  content: {
    flex: 1,
  },
  section: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  daysContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  dayCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#252525',
  },
  dayText: {
    fontSize: 14,
    fontWeight: '600',
  },
  streakContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  streakText: {
    fontSize: 14,
  },
  plansScroll: {
    marginHorizontal: -16,
    paddingHorizontal: 16,
  },
  planCard: {
    width: 200,
    height: 150,
    borderRadius: 12,
    padding: 16,
    marginRight: 12,
    justifyContent: 'space-between',
  },
  planTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  planCalories: {
    fontSize: 14,
    color: '#000',
    marginTop: 8,
  },
  planFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 8,
  },
  planFooterText: {
    fontSize: 10,
    color: '#000',
  },
  collapseButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 12,
  },
  collapseText: {
    fontSize: 14,
  },
  nutrientsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
  },
  nutrientItem: {
    alignItems: 'center',
  },
  nutrientLabel: {
    fontSize: 12,
    marginBottom: 4,
  },
  nutrientValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  mealCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  mealLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  mealName: {
    fontSize: 16,
    fontWeight: '500',
  },
  mealCalories: {
    fontSize: 12,
    marginTop: 4,
  },
  nutrientGoal: {
    fontSize: 12,
    marginTop: 2,
  },
  addButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default DiaryScreen;

