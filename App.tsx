import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import CommunityScreen from './src/screens/CommunityScreen';
import MeScreen from './src/screens/MeScreen';
import DiaryScreen from './src/screens/DiaryScreen';
import ReportsScreen from './src/screens/ReportsScreen';
import FoodSearchScreen from './src/screens/FoodSearchScreen';
import CameraScreen from './src/screens/CameraScreen';
import GoalsScreen from './src/screens/GoalsScreen';
import WeightScreen from './src/screens/WeightScreen';
import AchievementsScreen from './src/screens/AchievementsScreen';
import RemindersScreen from './src/screens/RemindersScreen';
import PhotoAlbumScreen from './src/screens/PhotoAlbumScreen';
import SupportScreen from './src/screens/SupportScreen';
import AddFoodScreen from './src/screens/AddFoodScreen';
import AddPostScreen from './src/screens/AddPostScreen';
import PostDetailScreen from './src/screens/PostDetailScreen';
import EditProfileScreen from './src/screens/EditProfileScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import { ThemeProvider } from './src/context/ThemeContext';
import { AppProvider, useApp } from './src/context/AppContext';
import { initDatabase, clearAllUsers } from './src/database/database';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: '#4CAF50',
        tabBarInactiveTintColor: '#666',
        tabBarLabelStyle: styles.tabBarLabel,
      }}
    >
      <Tab.Screen 
        name="Community" 
        component={CommunityScreen}
        options={{
          tabBarLabel: 'Общество',
          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.iconContainer, focused && { backgroundColor: '#4CAF50' }]}>
              <View style={[styles.iconSquare, { borderColor: color }]} />
            </View>
          ),
        }}
      />
      <Tab.Screen 
        name="Me" 
        component={MeScreen}
        options={{
          tabBarLabel: 'Я',
          tabBarIcon: ({ color }) => (
            <View style={styles.iconContainer}>
              <Ionicons name="heart" size={20} color={color} />
            </View>
          ),
        }}
      />
      <Tab.Screen 
        name="Diary" 
        component={DiaryScreen}
        options={{
          tabBarLabel: 'Дневник',
          tabBarIcon: ({ color }) => (
            <View style={styles.iconContainer}>
              <Ionicons name="restaurant" size={20} color={color} />
            </View>
          ),
        }}
      />
      <Tab.Screen 
        name="Reports" 
        component={ReportsScreen}
        options={{
          tabBarLabel: 'Отчеты',
          tabBarIcon: ({ color }) => (
            <View style={styles.iconContainer}>
              <Ionicons name="bar-chart" size={20} color={color} />
            </View>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

function AppNavigator() {
  const { isAuthenticated } = useApp();
  
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!isAuthenticated ? (
        <>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
        </>
      ) : (
        <>
          <Stack.Screen name="MainTabs" component={MainTabs} />
          <Stack.Screen name="FoodSearch" component={FoodSearchScreen} />
          <Stack.Screen name="Camera" component={CameraScreen} />
          <Stack.Screen name="Goals" component={GoalsScreen} />
          <Stack.Screen name="WeightScreen" component={WeightScreen} />
          <Stack.Screen name="AchievementsScreen" component={AchievementsScreen} />
          <Stack.Screen name="RemindersScreen" component={RemindersScreen} />
          <Stack.Screen name="PhotoAlbumScreen" component={PhotoAlbumScreen} />
          <Stack.Screen name="SupportScreen" component={SupportScreen} />
          <Stack.Screen name="AddFood" component={AddFoodScreen} />
          <Stack.Screen name="AddPost" component={AddPostScreen} />
          <Stack.Screen name="PostDetail" component={PostDetailScreen} />
          <Stack.Screen name="EditProfile" component={EditProfileScreen} />
          <Stack.Screen name="SettingsScreen" component={SettingsScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}

export default function App() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Сбрасываем регистрацию и инициализируем базу данных при запуске приложения
    const resetAndInit = async () => {
      try {
        // Очищаем всех пользователей из базы данных
        await clearAllUsers();
        // Очищаем сохраненную сессию из AsyncStorage
        await AsyncStorage.removeItem('currentUserId');
        console.log('Регистрация сброшена - можно регистрироваться заново');
        
        // Инициализируем базу данных
        await initDatabase();
        setIsReady(true);
      } catch (error) {
        console.error('Ошибка сброса регистрации или инициализации базы данных:', error);
        // Устанавливаем isReady в true даже при ошибке, чтобы приложение загрузилось
        setIsReady(true);
      }
    };
    
    resetAndInit();
  }, []);

  if (!isReady) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0a0a0a' }}>
        <ActivityIndicator size="large" color="#4CAF50" />
      </View>
    );
  }

  return (
    <ThemeProvider>
      <AppProvider>
        <NavigationContainer>
          <StatusBar style="light" />
          <AppNavigator />
        </NavigationContainer>
      </AppProvider>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#1a1a1a',
    borderTopColor: '#333',
    borderTopWidth: 1,
    height: 60,
    paddingBottom: 8,
    paddingTop: 8,
  },
  tabBarLabel: {
    fontSize: 10,
    fontWeight: '500',
  },
  iconContainer: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconSquare: {
    width: 16,
    height: 16,
    borderWidth: 2,
    borderRadius: 2,
  },
});
