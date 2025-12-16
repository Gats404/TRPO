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
import { Ionicons } from '@expo/vector-icons';

const PremiumScreen = () => {
  const { theme } = useTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.content}>
        <View style={styles.premiumHeader}>
          <Ionicons name="lock-closed" size={64} color={theme.primary} />
          <Text style={[styles.premiumTitle, { color: theme.text }]}>Premium</Text>
          <Text style={[styles.premiumSubtitle, { color: theme.textSecondary }]}>
            Разблокируйте все функции приложения
          </Text>
        </View>

        <View style={styles.featuresList}>
          <View style={styles.featureItem}>
            <Ionicons name="checkmark-circle" size={24} color={theme.primary} />
            <Text style={[styles.featureText, { color: theme.text }]}>
              Неограниченное отслеживание калорий
            </Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="checkmark-circle" size={24} color={theme.primary} />
            <Text style={[styles.featureText, { color: theme.text }]}>
              Расширенная аналитика
            </Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="checkmark-circle" size={24} color={theme.primary} />
            <Text style={[styles.featureText, { color: theme.text }]}>
              Персональные планы питания
            </Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="checkmark-circle" size={24} color={theme.primary} />
            <Text style={[styles.featureText, { color: theme.text }]}>
              Без рекламы
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.subscribeButton, { backgroundColor: theme.primary }]}
        >
          <Text style={styles.subscribeButtonText}>Подписаться</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  premiumHeader: {
    alignItems: 'center',
    marginBottom: 48,
  },
  premiumTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
  },
  premiumSubtitle: {
    fontSize: 16,
    textAlign: 'center',
  },
  featuresList: {
    gap: 20,
    marginBottom: 32,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  featureText: {
    fontSize: 16,
    flex: 1,
  },
  subscribeButton: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  subscribeButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default PremiumScreen;


