import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types/navigation';
import { searchProducts, getAllProducts, Product, initDatabase } from '../database/database';

type NavigationProp = StackNavigationProp<RootStackParamList>;
type RouteProp = {
  params?: {
    mealType?: string;
  };
};

const FoodSearchScreen = () => {
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProp>();
  const mealType = route.params?.mealType || 'Завтрак';
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    if (searchQuery.trim()) {
      searchProductsInDB(searchQuery);
    } else {
      loadProducts();
    }
  }, [searchQuery]);

  const loadProducts = async () => {
    setLoading(true);
    try {
      await initDatabase();
      const allProducts = await getAllProducts();
      setProducts(allProducts);
    } catch (error) {
      console.error('Ошибка загрузки продуктов:', error);
    } finally {
      setLoading(false);
    }
  };

  const searchProductsInDB = async (query: string) => {
    setLoading(true);
    try {
      const results = await searchProducts(query);
      setProducts(results);
    } catch (error) {
      console.error('Ошибка поиска:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.surface }]}>
        <View style={styles.headerTop}>
          <View style={styles.headerLeft}>
            <Text style={[styles.headerTitle, { color: theme.text }]}>{mealType}</Text>
            <Ionicons name="chevron-down" size={20} color={theme.text} />
          </View>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
          >
            <Text style={[styles.cancelButton, { color: theme.primary }]}>Отмена</Text>
          </TouchableOpacity>
        </View>
        <Text style={[styles.headerDate, { color: theme.textSecondary }]}>
          {new Date().toLocaleDateString('ru-RU', { weekday: 'long', month: 'short', day: 'numeric' })}
        </Text>
      </View>

      {/* Tabs */}
      <View style={[styles.tabsContainer, { backgroundColor: theme.surface }]}>
        <TouchableOpacity style={styles.tab}>
          <Ionicons name="chevron-back" size={16} color={theme.primary} />
          <Text style={[styles.tabText, { color: theme.textSecondary }]}>РЕЦЕПТЫ</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.tab, styles.tabActive]}>
          <Text style={[styles.tabText, { color: theme.text }]}>ЕДА</Text>
          <View style={[styles.tabIndicator, { backgroundColor: theme.text }]} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.tab}>
          <Text style={[styles.tabText, { color: theme.textSecondary }]}>
            НЕДАВНО УПОТРЕБЛЕННЫЕ
          </Text>
          <Ionicons name="chevron-forward" size={16} color={theme.primary} />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={[styles.searchContainer, { backgroundColor: theme.surface }]}>
        <Ionicons name="search" size={20} color={theme.textSecondary} />
        <TextInput
          style={[styles.searchInput, { color: theme.text }]}
          placeholder="Поиск Еды"
          placeholderTextColor={theme.textSecondary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Food List */}
      <ScrollView style={styles.content}>
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={theme.primary} />
          </View>
        ) : products.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
              Продукты не найдены
            </Text>
          </View>
        ) : (
          products.map((product) => (
            <TouchableOpacity
              key={product.id}
              style={[styles.foodItem, { backgroundColor: theme.surface }]}
              onPress={() => navigation.navigate('AddFood', { 
                mealType, 
                productId: product.id,
                productName: product.name,
                productCalories: product.calories,
                productProtein: product.protein,
                productCarbs: product.carbs,
                productFats: product.fats,
              })}
            >
              <View style={styles.foodItemContent}>
                <Text style={[styles.foodText, { color: theme.text }]}>{product.name}</Text>
                <Text style={[styles.foodNutrition, { color: theme.textSecondary }]}>
                  {product.calories} ккал • Б: {product.protein}г • У: {product.carbs}г • Ж: {product.fats}г (на 100г)
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />
            </TouchableOpacity>
          ))
        )}
      </ScrollView>

      {/* Bottom Actions */}
      <View style={[styles.bottomActions, { backgroundColor: theme.surface }]}>
        <TouchableOpacity
          style={[styles.bottomAction, { backgroundColor: theme.primary }]}
          onPress={() => navigation.navigate('Camera', { onPhotoTaken: (uri) => {
            // Здесь будет обработка фото через ИИ
            navigation.navigate('AddFood', { mealType, foodName: 'Распознанный продукт' });
          }})}
        >
          <Ionicons name="camera" size={24} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.bottomAction, { backgroundColor: theme.primary }]}>
          <Ionicons name="sparkles" size={24} color="#fff" />
          <View style={[styles.lockBadge, { backgroundColor: '#FFC107' }]}>
            <Ionicons name="lock-closed" size={12} color="#000" />
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.bottomAction, { backgroundColor: theme.surfaceSecondary }]}>
          <Ionicons name="bar-chart" size={24} color={theme.text} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerDate: {
    fontSize: 14,
  },
  cancelButton: {
    fontSize: 16,
    fontWeight: '500',
  },
  loadingContainer: {
    padding: 32,
    alignItems: 'center',
  },
  emptyContainer: {
    padding: 32,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
  },
  foodItemContent: {
    flex: 1,
    marginRight: 8,
  },
  foodNutrition: {
    fontSize: 12,
    marginTop: 4,
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginRight: 16,
  },
  tabActive: {
    position: 'relative',
  },
  tabText: {
    fontSize: 12,
    fontWeight: '500',
  },
  tabIndicator: {
    position: 'absolute',
    bottom: -12,
    left: 0,
    right: 0,
    height: 2,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  content: {
    flex: 1,
  },
  foodItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  foodText: {
    fontSize: 16,
    flex: 1,
  },
  bottomActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
  bottomAction: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  lockBadge: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default FoodSearchScreen;

