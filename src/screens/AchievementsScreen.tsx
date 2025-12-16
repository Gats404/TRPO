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

type NavigationProp = StackNavigationProp<RootStackParamList>;

const AchievementsScreen = () => {
  const { theme } = useTheme();
  const { achievements } = useApp();
  const navigation = useNavigation<NavigationProp>();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.header, { backgroundColor: theme.surface }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Мои достижения</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Разблокировано: {achievements.filter(a => a.unlocked).length} / {achievements.length}
          </Text>
        </View>

        <View style={styles.section}>
          {achievements.map((achievement) => (
            <View
              key={achievement.id}
              style={[
                styles.achievementCard,
                { backgroundColor: theme.surface },
                !achievement.unlocked && styles.achievementLocked,
              ]}
            >
              <View style={[
                styles.achievementIcon,
                { backgroundColor: achievement.unlocked ? theme.primary : theme.surfaceSecondary },
              ]}>
                <Ionicons
                  name={achievement.icon as any}
                  size={32}
                  color={achievement.unlocked ? '#fff' : theme.textSecondary}
                />
              </View>
              <View style={styles.achievementInfo}>
                <Text style={[styles.achievementTitle, { color: theme.text }]}>
                  {achievement.title}
                </Text>
                <Text style={[styles.achievementDescription, { color: theme.textSecondary }]}>
                  {achievement.description}
                </Text>
                {achievement.unlocked && achievement.unlockedDate && (
                  <Text style={[styles.achievementDate, { color: theme.primary }]}>
                    Разблокировано: {new Date(achievement.unlockedDate).toLocaleDateString('ru-RU')}
                  </Text>
                )}
              </View>
              {!achievement.unlocked && (
                <Ionicons name="lock-closed" size={24} color={theme.textSecondary} />
              )}
            </View>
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  achievementCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  achievementLocked: {
    opacity: 0.6,
  },
  achievementIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  achievementDescription: {
    fontSize: 14,
    marginBottom: 4,
  },
  achievementDate: {
    fontSize: 12,
    marginTop: 4,
  },
});

export default AchievementsScreen;


