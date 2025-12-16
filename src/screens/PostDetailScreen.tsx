import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  Image,
  Alert,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useApp } from '../context/AppContext';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types/navigation';

type NavigationProp = StackNavigationProp<RootStackParamList>;
type RouteProp = {
  params: {
    postId: string;
  };
};

const PostDetailScreen = () => {
  const { theme } = useTheme();
  const { posts, toggleLike, addComment } = useApp();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProp>();
  const [commentText, setCommentText] = useState('');

  const post = posts.find(p => p.id === route.params.postId);

  if (!post) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
        <View style={[styles.header, { backgroundColor: theme.surface }]}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={theme.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: theme.text }]}>Публикация</Text>
          <View style={{ width: 24 }} />
        </View>
        <View style={styles.errorContainer}>
          <Text style={[styles.errorText, { color: theme.textSecondary }]}>
            Публикация не найдена
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const handleAddComment = () => {
    if (!commentText.trim()) {
      Alert.alert('Ошибка', 'Введите комментарий');
      return;
    }

    addComment(post.id, {
      username: 'Вы',
      text: commentText,
      timeAgo: 'ТОЛЬКО ЧТО',
    });

    setCommentText('');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.header, { backgroundColor: theme.surface }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Публикация</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content}>
        <View style={[styles.postCard, { backgroundColor: theme.surface }]}>
          <View style={styles.postHeader}>
            <View style={[styles.postAvatar, { backgroundColor: theme.surfaceSecondary }]} />
            <View style={styles.postUserInfo}>
              <Text style={[styles.postUsername, { color: theme.text }]}>
                {post.username}
              </Text>
              <Text style={[styles.postTime, { color: theme.textSecondary }]}>
                {post.timeAgo}
              </Text>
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

          {post.imageUri && (
            <Image source={{ uri: post.imageUri }} style={styles.postImage} />
          )}

          <View style={styles.postActions}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => toggleLike(post.id)}
            >
              <Ionicons
                name={post.isLiked ? "heart" : "heart-outline"}
                size={24}
                color={post.isLiked ? theme.primary : theme.text}
              />
              {post.likes > 0 && (
                <Text style={[styles.actionCount, { color: theme.text }]}>
                  {post.likes}
                </Text>
              )}
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.commentsSection}>
          <Text style={[styles.commentsTitle, { color: theme.text }]}>
            Комментарии ({post.comments.length})
          </Text>

          {post.comments.map((comment) => (
            <View
              key={comment.id}
              style={[styles.commentCard, { backgroundColor: theme.surface }]}
            >
              <View style={[styles.commentAvatar, { backgroundColor: theme.surfaceSecondary }]} />
              <View style={styles.commentContent}>
                <Text style={[styles.commentUsername, { color: theme.text }]}>
                  {comment.username}
                </Text>
                <Text style={[styles.commentText, { color: theme.text }]}>
                  {comment.text}
                </Text>
                <Text style={[styles.commentTime, { color: theme.textSecondary }]}>
                  {comment.timeAgo}
                </Text>
              </View>
            </View>
          ))}

          {post.comments.length === 0 && (
            <Text style={[styles.noComments, { color: theme.textSecondary }]}>
              Пока нет комментариев. Будьте первым!
            </Text>
          )}
        </View>
      </ScrollView>

      <View style={[styles.commentInputContainer, { backgroundColor: theme.surface }]}>
        <TextInput
          style={[styles.commentInput, { color: theme.text, backgroundColor: theme.background }]}
          placeholder="Написать комментарий..."
          placeholderTextColor={theme.textSecondary}
          value={commentText}
          onChangeText={setCommentText}
          multiline
        />
        <TouchableOpacity
          style={[styles.sendButton, { backgroundColor: theme.primary }]}
          onPress={handleAddComment}
        >
          <Ionicons name="send" size={20} color="#fff" />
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
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 16,
  },
  postCard: {
    padding: 16,
    marginBottom: 16,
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
  postTime: {
    fontSize: 12,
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
  postImage: {
    width: '100%',
    height: 300,
    borderRadius: 12,
    marginBottom: 12,
  },
  postActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  actionCount: {
    fontSize: 14,
    fontWeight: '500',
  },
  commentsSection: {
    padding: 16,
  },
  commentsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  commentCard: {
    flexDirection: 'row',
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
  },
  commentAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 12,
  },
  commentContent: {
    flex: 1,
  },
  commentUsername: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  commentText: {
    fontSize: 14,
    marginBottom: 4,
  },
  commentTime: {
    fontSize: 12,
  },
  noComments: {
    textAlign: 'center',
    fontSize: 14,
    marginTop: 16,
  },
  commentInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: '#333',
    gap: 8,
  },
  commentInput: {
    flex: 1,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    fontSize: 14,
    maxHeight: 100,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default PostDetailScreen;


