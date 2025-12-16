import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useApp } from '../context/AppContext';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types/navigation';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const CommunityScreen = () => {
  const { theme } = useTheme();
  const { posts, toggleLike, addComment } = useApp();
  const navigation = useNavigation<NavigationProp>();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.surface }]}>
        <View style={styles.headerLeft}>
          <View style={[styles.profileIcon, { backgroundColor: theme.surfaceSecondary }]} />
          <Ionicons name="notifications-outline" size={24} color={theme.text} />
        </View>
        <View style={styles.tabs}>
          <TouchableOpacity style={styles.tab}>
            <Text style={[styles.tabText, { color: theme.text }]}>Все</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.tab, styles.tabActive]}>
            <Ionicons name="bulb" size={16} color={theme.primary} />
            <Text style={[styles.tabText, { color: theme.primary }]}>Популярное</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.tab}>
            <Ionicons name="people" size={16} color={theme.text} />
            <Text style={[styles.tabText, { color: theme.text }]}>Подписки</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <TouchableOpacity style={[styles.quickActionCard, { backgroundColor: theme.surface }]}>
          <Ionicons name="restaurant" size={20} color={theme.text} />
          <Text style={[styles.quickActionText, { color: theme.text }]}>0 кал</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.quickActionCard, { backgroundColor: theme.surface }]}>
          <Ionicons name="fitness" size={20} color={theme.text} />
          <Text style={[styles.quickActionText, { color: theme.text }]}>0 кал</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.quickActionCard, { backgroundColor: theme.surface }]}>
          <Ionicons name="location" size={20} color={theme.text} />
          <Text style={[styles.quickActionText, { color: theme.text }]}>75 кг</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.quickActionCard, { backgroundColor: theme.surface }]}
          onPress={() => navigation.navigate('Camera')}
        >
          <Ionicons name="camera" size={20} color={theme.text} />
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.quickActionCard, { backgroundColor: theme.surface }]}
          onPress={() => navigation.navigate('AddPost')}
        >
          <Ionicons name="create-outline" size={20} color={theme.text} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {posts.map((post) => (
          <View key={post.id} style={[styles.postCard, { backgroundColor: theme.surface }]}>
            <View style={styles.postHeader}>
              <View style={[styles.postAvatar, { backgroundColor: theme.surfaceSecondary }]} />
              <View style={styles.postUserInfo}>
                <Text style={[styles.postUsername, { color: theme.text }]}>
                  {post.username}
                </Text>
                <View style={[styles.progressBar, { backgroundColor: theme.surfaceSecondary }]}>
                  <View style={[styles.progressFill, { backgroundColor: theme.primary }]} />
                </View>
              </View>
            </View>
            <Text style={[styles.mealType, { color: theme.text }]}>
              {post.mealType} {post.mealType === 'Обед' && '🥬'}
            </Text>
            {post.mealName && (
              <Text style={[styles.mealName, { color: theme.text }]}>
                {post.mealName} 😊
              </Text>
            )}
            {post.hasImage && (
              <View style={[styles.postImagePlaceholder, { backgroundColor: theme.surfaceSecondary }]}>
                <Ionicons name="image-outline" size={48} color={theme.textSecondary} />
              </View>
            )}
            <View style={styles.postFooter}>
              <Text style={[styles.postTime, { color: theme.textSecondary }]}>
                {post.timeAgo}
              </Text>
              <View style={styles.postActions}>
                <TouchableOpacity onPress={() => toggleLike(post.id)}>
                  <Ionicons
                    name={post.isLiked ? "heart" : "heart-outline"}
                    size={20}
                    color={post.isLiked ? theme.primary : theme.text}
                  />
                  {post.likes > 0 && (
                    <Text style={[styles.likeCount, { color: theme.textSecondary }]}>
                      {post.likes}
                    </Text>
                  )}
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => navigation.navigate('PostDetail', { postId: post.id })}
                  style={styles.postActionIcon}
                >
                  <Ionicons name="chatbubble-outline" size={20} color={theme.text} />
                  {post.comments.length > 0 && (
                    <Text style={[styles.commentCount, { color: theme.textSecondary }]}>
                      {post.comments.length}
                    </Text>
                  )}
                </TouchableOpacity>
              </View>
            </View>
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
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  profileIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  tabs: {
    flexDirection: 'row',
    gap: 16,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  tabActive: {
    borderBottomWidth: 2,
    borderBottomColor: '#4CAF50',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
  },
  quickActions: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  quickActionCard: {
    flex: 1,
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 60,
  },
  quickActionText: {
    fontSize: 12,
    marginTop: 4,
  },
  content: {
    flex: 1,
  },
  postCard: {
    padding: 16,
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  postAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  postUserInfo: {
    flex: 1,
  },
  postUsername: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  progressBar: {
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    width: '60%',
  },
  mealType: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 8,
  },
  mealName: {
    fontSize: 14,
    marginBottom: 12,
  },
  postImagePlaceholder: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  postFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  postTime: {
    fontSize: 12,
  },
  postActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  postActionIcon: {
    marginLeft: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  likeCount: {
    fontSize: 12,
    marginLeft: 4,
  },
  commentCount: {
    fontSize: 12,
    marginLeft: 4,
  },
});

export default CommunityScreen;

