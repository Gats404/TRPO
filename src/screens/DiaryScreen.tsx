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

const DiaryScreen = () => {
  const { theme } = useTheme();
  const { 
    foodItems, 
    getDailyCalories, 
    getDailyProtein,
    getDailyCarbs,
    getDailyFats,
    getMealItems,
    removeFoodItem,
    dailyCaloriesGoal,
    dailyProteinGoal,
    dailyCarbsGoal,
    dailyFatsGoal
  } = useApp();
  const navigation = useNavigation<NavigationProp>();
  const [selectedDay, setSelectedDay] = useState('Вт');
  const [expandedMeals, setExpandedMeals] = useState<Record<string, boolean>>({});
  
  const today = new Date().toISOString().split('T')[0];
  const calories = getDailyCalories(today);
  const protein = getDailyProtein(today);
  const carbs = getDailyCarbs(today);
  const fats = getDailyFats(today);
  
  const mealTypeMap: Record<string, 'breakfast' | 'lunch' | 'dinner' | 'snack'> = {
    'Завтрак': 'breakfast',
    'Обед': 'lunch',
    'Ужин': 'dinner',
    'Перекус/Другое': 'snack',
  };

  const getMealStats = (mealType: string) => {
    const type = mealTypeMap[mealType];
    const items = getMealItems(today, type);
    return {
      calories: items.reduce((sum, item) => sum + item.calories, 0),
      protein: items.reduce((sum, item) => sum + item.protein, 0),
      carbs: items.reduce((sum, item) => sum + item.carbs, 0),
      fats: items.reduce((sum, item) => sum + item.fats, 0),
      items,
    };
  };

  const toggleMeal = (mealName: string) => {
    setExpandedMeals(prev => ({
      ...prev,
      [mealName]: !prev[mealName],
    }));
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
              <Text style={[styles.nutrientLabel, { color: theme.textSecondary }]}>Калории</Text>
              <Text style={[styles.nutrientValue, { color: theme.text }]}>{Math.round(calories)}</Text>
              <Text style={[styles.nutrientGoal, { color: theme.textSecondary }]}>
                / {dailyCaloriesGoal}
              </Text>
            </View>
            <View style={styles.nutrientItem}>
              <Text style={[styles.nutrientLabel, { color: theme.textSecondary }]}>Белки</Text>
              <Text style={[styles.nutrientValue, { color: theme.text }]}>{Math.round(protein)}</Text>
              <Text style={[styles.nutrientGoal, { color: theme.textSecondary }]}>
                / {dailyProteinGoal}г
              </Text>
            </View>
            <View style={styles.nutrientItem}>
              <Text style={[styles.nutrientLabel, { color: theme.textSecondary }]}>Углеводы</Text>
              <Text style={[styles.nutrientValue, { color: theme.text }]}>{Math.round(carbs)}</Text>
              <Text style={[styles.nutrientGoal, { color: theme.textSecondary }]}>
                / {dailyCarbsGoal}г
              </Text>
            </View>
            <View style={styles.nutrientItem}>
              <Text style={[styles.nutrientLabel, { color: theme.textSecondary }]}>Жиры</Text>
              <Text style={[styles.nutrientValue, { color: theme.text }]}>{Math.round(fats)}</Text>
              <Text style={[styles.nutrientGoal, { color: theme.textSecondary }]}>
                / {dailyFatsGoal}г
              </Text>
            </View>
          </View>
        </View>

        {/* Meals */}
        <View style={styles.section}>
          {meals.map((meal) => {
            const stats = getMealStats(meal.name);
            const isExpanded = expandedMeals[meal.name];
            
            return (
              <View key={meal.id} style={[styles.mealCard, { backgroundColor: theme.surface }]}>
                <View style={styles.mealHeader}>
                  <TouchableOpacity
                    style={styles.mealHeaderContent}
                    onPress={() => {
                      if (stats.items.length > 0) {
                        toggleMeal(meal.name);
                      } else {
                        navigation.navigate('FoodSearch', { mealType: meal.name });
                      }
                    }}
                    activeOpacity={0.7}
                  >
                    <View style={styles.mealLeft}>
                      <Ionicons name={meal.icon as any} size={24} color={meal.color} />
                      <View style={styles.mealInfo}>
                        <Text style={[styles.mealName, { color: theme.text }]}>{meal.name}</Text>
                        {stats.items.length > 0 && (
                          <View style={styles.mealStatsRow}>
                            <Text style={[styles.mealStat, { color: theme.textSecondary }]}>
                              {Math.round(stats.calories)} ккал
                            </Text>
                            <Text style={[styles.mealStat, { color: theme.textSecondary }]}>
                              Б: {Math.round(stats.protein)}г
                            </Text>
                            <Text style={[styles.mealStat, { color: theme.textSecondary }]}>
                              У: {Math.round(stats.carbs)}г
                            </Text>
                            <Text style={[styles.mealStat, { color: theme.textSecondary }]}>
                              Ж: {Math.round(stats.fats)}г
                            </Text>
                          </View>
                        )}
                        {stats.items.length === 0 && (
                          <Text style={[styles.emptyMealText, { color: theme.textSecondary }]}>
                            Нажмите, чтобы добавить еду
                          </Text>
                        )}
                      </View>
                    </View>
                    <View style={styles.mealRight}>
                      {stats.items.length > 0 && (
                        <Ionicons 
                          name={isExpanded ? 'chevron-up' : 'chevron-down'} 
                          size={20} 
                          color={theme.textSecondary} 
                        />
                      )}
                    </View>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.addButton, { backgroundColor: theme.primary }]}
                    onPress={() => navigation.navigate('FoodSearch', { mealType: meal.name })}
                  >
                    <Text style={styles.addButtonText}>+</Text>
                  </TouchableOpacity>
                </View>

                {/* Список продуктов */}
                {isExpanded && stats.items.length > 0 && (
                  <View style={styles.mealItemsList}>
                    {stats.items.map((item) => (
                      <View 
                        key={item.id} 
                        style={[styles.foodItemRow, { borderBottomColor: theme.surfaceSecondary }]}
                      >
                        <View style={styles.foodItemInfo}>
                          <Text style={[styles.foodItemName, { color: theme.text }]}>
                            {item.name}
                          </Text>
                          <Text style={[styles.foodItemDetails, { color: theme.textSecondary }]}>
                            {item.weight}г • {Math.round(item.calories)} ккал • 
                            Б: {Math.round(item.protein)}г • У: {Math.round(item.carbs)}г • Ж: {Math.round(item.fats)}г
                          </Text>
                        </View>
                        <TouchableOpacity
                          onPress={() => {
                            Alert.alert(
                              'Удалить продукт',
                              `Удалить "${item.name}" из ${meal.name}?`,
                              [
                                { text: 'Отмена', style: 'cancel' },
                                { 
                                  text: 'Удалить', 
                                  style: 'destructive',
                                  onPress: () => removeFoodItem(item.id)
                                },
                              ]
                            );
                          }}
                          style={styles.deleteButton}
                        >
                          <Ionicons name="close-circle" size={24} color="#ff4444" />
                        </TouchableOpacity>
                      </View>
                    ))}
                  </View>
                )}
              </View>
            );
          })}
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
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
  },
  mealHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    gap: 8,
  },
  mealHeaderContent: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  emptyMealText: {
    fontSize: 12,
    marginTop: 4,
    fontStyle: 'italic',
  },
  mealLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  mealInfo: {
    flex: 1,
  },
  mealName: {
    fontSize: 16,
    fontWeight: '500',
  },
  mealStatsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },
  mealStat: {
    fontSize: 12,
  },
  mealRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  mealItemsList: {
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
  foodItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  foodItemInfo: {
    flex: 1,
  },
  foodItemName: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 4,
  },
  foodItemDetails: {
    fontSize: 12,
  },
  deleteButton: {
    padding: 4,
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

