import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useApp } from '../context/AppContext';
import { Ionicons } from '@expo/vector-icons';
import { LineChart } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types/navigation';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const ReportsScreen = () => {
  const { theme } = useTheme();
  const { foodItems, getDailyCalories, dailyCaloriesGoal, dailyProteinGoal, dailyCarbsGoal, dailyFatsGoal } = useApp();
  const navigation = useNavigation<NavigationProp>();
  const [activeTab, setActiveTab] = useState('КАЛОРИИ');
  const screenWidth = Dimensions.get('window').width;
  
  // Получаем данные за последние 7 дней
  const getWeekData = () => {
    const days = [];
    const data = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const dayNames = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
      days.push(`${dayNames[date.getDay()]} ${date.getDate()}`);
      data.push(getDailyCalories(dateStr));
    }
    return { days, data };
  };

  const weekData = getWeekData();
  
  const today = new Date().toISOString().split('T')[0];
  const todayCalories = getDailyCalories(today);
  const todayFoods = foodItems.filter(item => item.date === today);
  
  const getMealCalories = (mealType: string) => {
    const mealTypeMap: Record<string, 'breakfast' | 'lunch' | 'dinner' | 'snack'> = {
      'Завтрак': 'breakfast',
      'Обед': 'lunch',
      'Ужин': 'dinner',
      'Перекус/Другое': 'snack',
    };
    const calories = todayFoods
      .filter(item => item.mealType === mealTypeMap[mealType])
      .reduce((sum, item) => sum + item.calories, 0);
    const total = todayCalories || 1;
    return { calories, percentage: Math.round((calories / total) * 100) };
  };

  const tabs = ['КАЛОРИИ', 'МАКРОЭЛЕМЕН...', 'ПИТАТЕЛЬНЫЕ...'];
  const days = ['Пн 20', 'Вт 21', 'Ср 22', 'Чт 23', 'Пт 24', 'Сб 25', 'Вс 26'];
  
  const meals = [
    { name: 'Завтрак', color: '#FFC107', percentage: 0 },
    { name: 'Обед', color: '#03A9F4', percentage: 0 },
    { name: 'Ужин', color: '#FF9800', percentage: 0 },
    { name: 'Перекус/Другое', color: '#9C27B0', percentage: 0 },
  ];

  const chartData = {
    labels: weekData.days,
    datasets: [
      {
        data: weekData.data,
        color: (opacity = 1) => `rgba(76, 175, 80, ${opacity})`,
        strokeWidth: 2,
      },
    ],
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.surface }]}>
        <View style={styles.headerLeft}>
          <View style={[styles.profileIcon, { backgroundColor: theme.surfaceSecondary }]} />
          <Ionicons name="notifications-outline" size={24} color={theme.text} />
        </View>
        <TouchableOpacity
          style={styles.headerRight}
          onPress={() => navigation.navigate('Goals')}
        >
          <Text style={[styles.goalsText, { color: theme.text }]}>Цели</Text>
          <Ionicons name="target" size={24} color={theme.text} />
        </TouchableOpacity>
      </View>

      {/* Week Navigation */}
      <View style={[styles.weekNav, { backgroundColor: theme.surface }]}>
        <Ionicons name="chevron-back" size={20} color={theme.text} />
        <Text style={[styles.weekText, { color: theme.text }]}>Текущая неделя</Text>
        <Ionicons name="chevron-forward" size={20} color={theme.text} />
        <Ionicons name="chevron-down" size={16} color={theme.text} style={styles.dropdownIcon} />
      </View>

      {/* Tabs */}
      <View style={[styles.tabsContainer, { backgroundColor: theme.surface }]}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[
              styles.tab,
              activeTab === tab && styles.tabActive,
            ]}
            onPress={() => setActiveTab(tab)}
          >
            <Text
              style={[
                styles.tabText,
                { color: activeTab === tab ? '#FFC107' : theme.textSecondary },
              ]}
            >
              {tab}
            </Text>
            {activeTab === tab && <View style={[styles.tabUnderline, { backgroundColor: '#FFC107' }]} />}
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.content}>
        {/* Calories Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Калории</Text>
          <Text style={[styles.caloriesValue, { color: theme.text }]}>{todayCalories}</Text>
          <Text style={[styles.averageText, { color: theme.textSecondary }]}>
            Среднесуточная норма: {Math.round(weekData.data.reduce((a, b) => a + b, 0) / 7) || 0}
          </Text>
          <Text style={[styles.goalText, { color: theme.text }]}>
            Цель: {dailyCaloriesGoal}ккал
          </Text>
        </View>

        {/* Chart */}
        <View style={[styles.chartContainer, { backgroundColor: theme.surface }]}>
          <LineChart
            data={chartData}
            width={screenWidth - 32}
            height={220}
            chartConfig={{
              backgroundColor: theme.surface,
              backgroundGradientFrom: theme.surface,
              backgroundGradientTo: theme.surface,
              decimalPlaces: 0,
              color: (opacity = 1) => `rgba(76, 175, 80, ${opacity})`,
              labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
              style: {
                borderRadius: 16,
              },
              propsForDots: {
                r: '0',
              },
              propsForBackgroundLines: {
                strokeDasharray: '5,5',
                stroke: theme.textSecondary,
                strokeWidth: 1,
              },
            }}
            bezier
            style={{
              marginVertical: 8,
              borderRadius: 16,
            }}
            withInnerLines={true}
            withOuterLines={false}
            withVerticalLines={false}
            withHorizontalLines={true}
          />
          <View style={styles.chartLabel}>
            <Text style={[styles.chartLabelText, { color: theme.textSecondary }]}>
              Кал (ккал)
            </Text>
          </View>
        </View>

        {/* Meals Breakdown */}
        <View style={styles.mealsSection}>
          {meals.map((meal) => {
            const mealData = getMealCalories(meal.name);
            return (
              <View key={meal.name} style={styles.mealBreakdown}>
                <View style={styles.mealBreakdownLeft}>
                  <View style={[styles.mealColorSquare, { backgroundColor: meal.color }]} />
                  <Text style={[styles.mealBreakdownText, { color: theme.text }]}>
                    {meal.name}
                  </Text>
                </View>
                <Text style={[styles.mealBreakdownValue, { color: theme.textSecondary }]}>
                  ({mealData.percentage}%) {mealData.calories} ккал
                </Text>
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
    gap: 8,
  },
  goalsText: {
    fontSize: 16,
    fontWeight: '500',
  },
  profileIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  weekNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
    gap: 8,
  },
  weekText: {
    fontSize: 16,
    fontWeight: '500',
    marginHorizontal: 8,
  },
  dropdownIcon: {
    marginLeft: 8,
  },
  tabsContainer: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    position: 'relative',
  },
  tabActive: {
    borderBottomWidth: 2,
    borderBottomColor: '#FFC107',
  },
  tabText: {
    fontSize: 12,
    fontWeight: '500',
  },
  tabUnderline: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
  },
  content: {
    flex: 1,
  },
  section: {
    padding: 16,
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  caloriesValue: {
    fontSize: 48,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  averageText: {
    fontSize: 14,
    marginBottom: 4,
  },
  goalText: {
    fontSize: 16,
    fontWeight: '500',
  },
  chartContainer: {
    padding: 16,
    marginHorizontal: 16,
    borderRadius: 16,
    marginBottom: 16,
  },
  chartLabel: {
    alignItems: 'flex-end',
    marginTop: 8,
  },
  chartLabelText: {
    fontSize: 12,
  },
  mealsSection: {
    padding: 16,
    gap: 12,
  },
  mealBreakdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  mealBreakdownLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  mealColorSquare: {
    width: 16,
    height: 16,
    borderRadius: 2,
  },
  mealBreakdownText: {
    fontSize: 14,
    fontWeight: '500',
  },
  mealBreakdownValue: {
    fontSize: 14,
  },
});

export default ReportsScreen;

