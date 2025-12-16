import React from 'react';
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
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types/navigation';
import { Image } from 'react-native';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const MeScreen = () => {
  const { theme } = useTheme();
  const { userName, userEmail, userAvatar, userWeight, getDailyCalories } = useApp();
  const navigation = useNavigation<NavigationProp>();
  
  const today = new Date().toISOString().split('T')[0];
  const todayCalories = getDailyCalories(today);

  const menuItems = [
    { id: 1, title: 'Мой Вес', icon: 'scale', screen: 'WeightScreen' },
    { id: 2, title: 'Мои достижения', icon: 'star-outline', screen: 'AchievementsScreen' },
    { id: 3, title: 'Напоминания', icon: 'alarm-outline', screen: 'RemindersScreen' },
    { id: 4, title: 'Фотоальбом', icon: 'images-outline', screen: 'PhotoAlbumScreen' },
    { id: 5, title: 'Обратная связь', icon: 'chatbubble-outline', screen: 'SupportScreen' },
  ];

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
          onPress={() => navigation.navigate('SettingsScreen')}
        >
          <Text style={[styles.settingsText, { color: theme.text }]}>Настройки</Text>
          <Ionicons name="settings-outline" size={24} color={theme.text} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {/* Profile Section */}
        <View style={styles.profileSection}>
          <View style={styles.profileEdit}>
            {userAvatar ? (
              <Image source={{ uri: userAvatar }} style={styles.profileAvatar} />
            ) : (
              <View style={[styles.profileAvatar, { backgroundColor: theme.surfaceSecondary }]}>
                <Ionicons name="person" size={30} color={theme.textSecondary} />
              </View>
            )}
            <TouchableOpacity onPress={() => navigation.navigate('EditProfile')}>
              <Text style={[styles.editText, { color: theme.primary }]}>Изменить</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.profileInfo}>
            <Text style={[styles.username, { color: theme.text }]}>
              {userName}
            </Text>
            <Text style={[styles.email, { color: theme.textSecondary }]}>
              {userEmail}
            </Text>
            <Text style={[styles.accountType, { color: theme.textSecondary }]}>
              Тип учетной записи: Бесплатная
            </Text>
          </View>
        </View>

        {/* Quick Summary */}
        <View style={styles.quickSummary}>
          <View style={styles.summaryRow}>
            <TouchableOpacity style={[styles.summaryCard, { backgroundColor: theme.surface }]}>
              <Ionicons name="restaurant" size={20} color={theme.text} />
              <Text style={[styles.summaryText, { color: theme.text }]}>{todayCalories} кал</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.summaryCard, { backgroundColor: theme.surface }]}>
              <Ionicons name="fitness" size={20} color={theme.text} />
              <Text style={[styles.summaryText, { color: theme.text }]}>0 кал</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.summaryRow}>
            <TouchableOpacity
              style={[styles.summaryCard, { backgroundColor: theme.surface }]}
              onPress={() => navigation.navigate('WeightScreen')}
            >
              <Ionicons name="person-add" size={20} color={theme.text} />
              <Text style={[styles.summaryText, { color: theme.text }]}>{userWeight} кг</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.summaryCard, { backgroundColor: theme.surface }]}
              onPress={() => navigation.navigate('Camera')}
            >
              <Ionicons name="camera" size={20} color={theme.text} />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.summaryCard, { backgroundColor: theme.surface }]}
              onPress={() => navigation.navigate('Goals')}
            >
              <Ionicons name="create-outline" size={20} color={theme.text} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Menu Items */}
        <View style={styles.menuSection}>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[styles.menuItem, { backgroundColor: theme.surface }]}
              onPress={() => {
                if (item.screen) {
                  navigation.navigate(item.screen as any);
                }
              }}
            >
              <View style={styles.menuItemLeft}>
                <Ionicons name={item.icon as any} size={24} color={theme.text} />
                <Text style={[styles.menuItemText, { color: theme.text }]}>
                  {item.title}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />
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
    gap: 8,
  },
  settingsText: {
    fontSize: 16,
    fontWeight: '500',
  },
  profileIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  content: {
    flex: 1,
  },
  profileSection: {
    padding: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  profileEdit: {
    alignItems: 'center',
    marginRight: 16,
  },
  profileAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  editText: {
    fontSize: 14,
    fontWeight: '500',
  },
  profileInfo: {
    flex: 1,
  },
  username: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  email: {
    fontSize: 14,
    marginBottom: 4,
  },
  accountType: {
    fontSize: 14,
  },
  quickSummary: {
    padding: 16,
    gap: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: 12,
  },
  summaryCard: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 70,
  },
  summaryText: {
    fontSize: 14,
    marginTop: 8,
    fontWeight: '500',
  },
  menuSection: {
    padding: 16,
    gap: 12,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  menuItemText: {
    fontSize: 16,
    fontWeight: '500',
  },
});

export default MeScreen;

