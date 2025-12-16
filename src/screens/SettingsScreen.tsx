import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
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

const SettingsScreen = () => {
  const { theme } = useTheme();
  const { logout } = useApp();
  const navigation = useNavigation<NavigationProp>();
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
  const [darkMode, setDarkMode] = React.useState(true);

  const settingsSections = [
    {
      title: 'Уведомления',
      items: [
        {
          id: 1,
          title: 'Push-уведомления',
          icon: 'notifications-outline',
          type: 'switch',
          value: notificationsEnabled,
          onToggle: setNotificationsEnabled,
        },
        {
          id: 2,
          title: 'Напоминания о еде',
          icon: 'restaurant-outline',
          type: 'switch',
          value: true,
          onToggle: () => {},
        },
        {
          id: 3,
          title: 'Напоминания о воде',
          icon: 'water-outline',
          type: 'switch',
          value: true,
          onToggle: () => {},
        },
      ],
    },
    {
      title: 'Внешний вид',
      items: [
        {
          id: 4,
          title: 'Темная тема',
          icon: 'moon-outline',
          type: 'switch',
          value: darkMode,
          onToggle: setDarkMode,
        },
      ],
    },
    {
      title: 'Данные',
      items: [
        {
          id: 5,
          title: 'Экспорт данных',
          icon: 'download-outline',
          type: 'action',
          onPress: () => {
            Alert.alert('Экспорт данных', 'Функция экспорта данных будет реализована');
          },
        },
        {
          id: 6,
          title: 'Очистить кеш',
          icon: 'trash-outline',
          type: 'action',
          onPress: () => {
            Alert.alert(
              'Очистить кеш',
              'Вы уверены, что хотите очистить кеш?',
              [
                { text: 'Отмена', style: 'cancel' },
                {
                  text: 'Очистить',
                  style: 'destructive',
                  onPress: () => {
                    Alert.alert('Успех', 'Кеш очищен');
                  },
                },
              ]
            );
          },
        },
      ],
    },
        {
          title: 'Аккаунт',
          items: [
            {
              id: 7,
              title: 'Изменить пароль',
              icon: 'lock-closed-outline',
              type: 'action',
              onPress: () => {
                Alert.alert('Изменение пароля', 'Функция изменения пароля будет реализована');
              },
            },
            {
              id: 8,
              title: 'Выйти из аккаунта',
              icon: 'log-out-outline',
              type: 'action',
              onPress: () => {
                Alert.alert(
                  'Выйти',
                  'Вы уверены, что хотите выйти?',
                  [
                    { text: 'Отмена', style: 'cancel' },
                    {
                      text: 'Выйти',
                      style: 'destructive',
                      onPress: () => {
                        logout();
                        navigation.reset({
                          index: 0,
                          routes: [{ name: 'Login' }],
                        });
                      },
                    },
                  ]
                );
              },
            },
            {
              id: 9,
              title: 'Удалить аккаунт',
              icon: 'person-remove-outline',
              type: 'action',
              onPress: () => {
                Alert.alert(
                  'Удалить аккаунт',
                  'Вы уверены? Это действие нельзя отменить.',
                  [
                    { text: 'Отмена', style: 'cancel' },
                    {
                      text: 'Удалить',
                      style: 'destructive',
                      onPress: () => {
                        Alert.alert('Аккаунт удален', 'Ваш аккаунт будет удален');
                      },
                    },
                  ]
                );
              },
            },
          ],
        },
        {
          title: 'О приложении',
          items: [
            {
              id: 10,
              title: 'Версия приложения',
              icon: 'information-circle-outline',
              type: 'info',
              value: '1.0.0',
            },
            {
              id: 11,
              title: 'Политика конфиденциальности',
              icon: 'shield-checkmark-outline',
              type: 'action',
              onPress: () => {
                Alert.alert('Политика конфиденциальности', 'Политика конфиденциальности будет отображена');
              },
            },
            {
              id: 12,
              title: 'Условия использования',
              icon: 'document-text-outline',
              type: 'action',
              onPress: () => {
                Alert.alert('Условия использования', 'Условия использования будут отображены');
              },
            },
          ],
        },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.header, { backgroundColor: theme.surface }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Настройки</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content}>
        {settingsSections.map((section, sectionIndex) => (
          <View key={sectionIndex} style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
              {section.title}
            </Text>
            {section.items.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[styles.settingItem, { backgroundColor: theme.surface }]}
                onPress={() => {
                  if (item.type === 'action' && item.onPress) {
                    item.onPress();
                  }
                }}
                disabled={item.type === 'switch' || item.type === 'info'}
              >
                <View style={styles.settingItemLeft}>
                  <Ionicons name={item.icon as any} size={24} color={theme.text} />
                  <Text style={[styles.settingItemText, { color: theme.text }]}>
                    {item.title}
                  </Text>
                </View>
                <View style={styles.settingItemRight}>
                  {item.type === 'switch' && (
                    <Switch
                      value={item.value as boolean}
                      onValueChange={item.onToggle}
                      trackColor={{ false: theme.surfaceSecondary, true: theme.primary }}
                    />
                  )}
                  {item.type === 'info' && (
                    <Text style={[styles.settingItemValue, { color: theme.textSecondary }]}>
                      {item.value}
                    </Text>
                  )}
                  {item.type === 'action' && (
                    <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        ))}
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
    paddingTop: 16,
    paddingBottom: 8,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 12,
  },
  settingItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  settingItemText: {
    fontSize: 16,
    fontWeight: '500',
  },
  settingItemRight: {
    alignItems: 'center',
  },
  settingItemValue: {
    fontSize: 14,
  },
});

export default SettingsScreen;

