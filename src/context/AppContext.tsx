import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { registerUser, loginUser, getUserById, updateUser as updateUserDB } from '../database/database';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Типы данных
export interface FoodItem {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  weight: number;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  date: string;
}

export interface Post {
  id: string;
  username: string;
  userId: string;
  mealType: string;
  mealName?: string;
  imageUri?: string;
  timeAgo: string;
  likes: number;
  comments: Comment[];
  isLiked: boolean;
}

export interface Comment {
  id: string;
  username: string;
  text: string;
  timeAgo: string;
}

export interface WeightEntry {
  id: string;
  weight: number;
  date: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedDate?: string;
}

export interface Reminder {
  id: string;
  title: string;
  time: string;
  enabled: boolean;
  type: 'meal' | 'water' | 'exercise';
}

export interface Photo {
  id: string;
  uri: string;
  date: string;
  description?: string;
}

interface AppContextType {
  // Аутентификация
  isAuthenticated: boolean;
  currentUserId: number | null;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  
  // Данные пользователя
  userName: string;
  userEmail: string;
  userAvatar: string | null;
  userWeight: number;
  userHeight: number;
  dailyCaloriesGoal: number;
  dailyProteinGoal: number;
  dailyCarbsGoal: number;
  dailyFatsGoal: number;
  updateProfile: (profile: { name: string; email: string; avatar: string | null }) => void;
  
  // Дневник питания
  foodItems: FoodItem[];
  addFoodItem: (item: FoodItem) => void;
  removeFoodItem: (id: string) => void;
  getDailyCalories: (date: string) => number;
  getDailyProtein: (date: string) => number;
  getDailyCarbs: (date: string) => number;
  getDailyFats: (date: string) => number;
  getMealItems: (date: string, mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack') => FoodItem[];
  
  // Общество
  posts: Post[];
  addPost: (post: Omit<Post, 'id' | 'likes' | 'comments' | 'isLiked'>) => void;
  deletePost: (id: string) => void;
  toggleLike: (postId: string) => void;
  addComment: (postId: string, comment: Omit<Comment, 'id'>) => void;
  
  // Вес
  weightHistory: WeightEntry[];
  addWeight: (weight: number, date: string) => void;
  
  // Достижения
  achievements: Achievement[];
  unlockAchievement: (id: string) => void;
  
  // Напоминания
  reminders: Reminder[];
  addReminder: (reminder: Omit<Reminder, 'id'>) => void;
  toggleReminder: (id: string) => void;
  deleteReminder: (id: string) => void;
  
  // Фотоальбом
  photos: Photo[];
  addPhoto: (photo: Omit<Photo, 'id'>) => void;
  deletePhoto: (id: string) => void;
  
  // Программы питания
  nutritionPrograms: any[];
  addNutritionProgram: (program: any) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUserId, setCurrentUserId] = useState<number | null>(null);
  const [userName, setUserName] = useState('Jack Hanma');
  const [userEmail, setUserEmail] = useState('ssarockij@gmail.com');
  const [userAvatar, setUserAvatar] = useState<string | null>(null);
  const [userWeight, setUserWeight] = useState(75);
  const [userHeight, setUserHeight] = useState(175);
  const [dailyCaloriesGoal, setDailyCaloriesGoal] = useState(3250);
  const [dailyProteinGoal, setDailyProteinGoal] = useState(250);
  const [dailyCarbsGoal, setDailyCarbsGoal] = useState(450);
  const [dailyFatsGoal, setDailyFatsGoal] = useState(50);

  // Проверка сохраненной сессии при загрузке
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const userId = await AsyncStorage.getItem('currentUserId');
      if (userId) {
        const user = await getUserById(parseInt(userId));
        if (user) {
          setCurrentUserId(user.id);
          setUserName(user.name);
          setUserEmail(user.email);
          setUserAvatar(user.avatar || null);
          setIsAuthenticated(true);
        }
      }
    } catch (error) {
      console.error('Ошибка проверки авторизации:', error);
    }
  };

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    try {
      const userId = await registerUser(name, email, password);
      if (userId) {
        await AsyncStorage.setItem('currentUserId', userId.toString());
        setCurrentUserId(userId);
        setUserName(name);
        setUserEmail(email);
        setIsAuthenticated(true);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Ошибка регистрации:', error);
      return false;
    }
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const user = await loginUser(email, password);
      if (user) {
        await AsyncStorage.setItem('currentUserId', user.id.toString());
        setCurrentUserId(user.id);
        setUserName(user.name);
        setUserEmail(user.email);
        setUserAvatar(user.avatar || null);
        setIsAuthenticated(true);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Ошибка входа:', error);
      return false;
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem('currentUserId');
      setIsAuthenticated(false);
      setCurrentUserId(null);
      setUserName('');
      setUserEmail('');
      setUserAvatar(null);
    } catch (error) {
      console.error('Ошибка выхода:', error);
    }
  };
  
  const updateProfile = async (profile: { name: string; email: string; avatar: string | null }) => {
    setUserName(profile.name);
    setUserEmail(profile.email);
    setUserAvatar(profile.avatar);
    
    // Сохраняем в базу данных
    if (currentUserId) {
      await updateUserDB(currentUserId, {
        name: profile.name,
        email: profile.email,
        avatar: profile.avatar || undefined,
      });
    }
  };
  
  const [foodItems, setFoodItems] = useState<FoodItem[]>([]);
  const [posts, setPosts] = useState<Post[]>([
    {
      id: '1',
      username: 'tatsiana2906',
      userId: 'user1',
      mealType: 'Обед',
      mealName: 'Шпинатные вафли с форелью',
      timeAgo: '35 МИНУТ НАЗАД',
      likes: 12,
      comments: [],
      isLiked: false,
    },
    {
      id: '2',
      username: 'but.ka',
      userId: 'user2',
      mealType: 'Обед',
      timeAgo: '1 ЧАС НАЗАД',
      likes: 5,
      comments: [],
      isLiked: false,
    },
  ]);
  
  const [weightHistory, setWeightHistory] = useState<WeightEntry[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([
    { id: '1', title: 'Первая запись', description: 'Добавьте первую запись в дневник', icon: 'book', unlocked: false },
    { id: '2', title: 'Неделя подряд', description: 'Ведите дневник 7 дней подряд', icon: 'calendar', unlocked: false },
    { id: '3', title: '1000 калорий', description: 'Запишите 1000 калорий за день', icon: 'flame', unlocked: false },
  ]);
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [nutritionPrograms, setNutritionPrograms] = useState<any[]>([]);
  
  const addFoodItem = (item: FoodItem) => {
    setFoodItems([...foodItems, item]);
    // Проверка достижений
    const dailyCalories = getDailyCalories(new Date().toISOString().split('T')[0]);
    if (dailyCalories >= 1000 && !achievements.find(a => a.id === '3')?.unlocked) {
      unlockAchievement('3');
    }
  };
  
  const removeFoodItem = (id: string) => {
    setFoodItems(foodItems.filter(item => item.id !== id));
  };
  
  const getDailyCalories = (date: string) => {
    return foodItems
      .filter(item => item.date === date)
      .reduce((sum, item) => sum + item.calories, 0);
  };

  const getDailyProtein = (date: string) => {
    return foodItems
      .filter(item => item.date === date)
      .reduce((sum, item) => sum + item.protein, 0);
  };

  const getDailyCarbs = (date: string) => {
    return foodItems
      .filter(item => item.date === date)
      .reduce((sum, item) => sum + item.carbs, 0);
  };

  const getDailyFats = (date: string) => {
    return foodItems
      .filter(item => item.date === date)
      .reduce((sum, item) => sum + item.fats, 0);
  };

  const getMealItems = (date: string, mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack') => {
    return foodItems.filter(item => item.date === date && item.mealType === mealType);
  };
  
  const addPost = (post: Omit<Post, 'id' | 'likes' | 'comments' | 'isLiked'>) => {
    const newPost: Post = {
      ...post,
      id: Date.now().toString(),
      likes: 0,
      comments: [],
      isLiked: false,
    };
    setPosts([newPost, ...posts]);
    
    // Если в посте есть фото, автоматически сохраняем его в фотоальбом
    if (post.imageUri) {
      addPhoto({
        uri: post.imageUri,
        date: new Date().toISOString(),
        description: post.mealName || `${post.mealType} - ${new Date().toLocaleDateString('ru-RU')}`,
      });
    }
  };
  
  const deletePost = (id: string) => {
    setPosts(posts.filter(post => post.id !== id));
  };
  
  const toggleLike = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, isLiked: !post.isLiked, likes: post.isLiked ? post.likes - 1 : post.likes + 1 }
        : post
    ));
  };
  
  const addComment = (postId: string, comment: Omit<Comment, 'id'>) => {
    const newComment: Comment = {
      ...comment,
      id: Date.now().toString(),
    };
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, comments: [...post.comments, newComment] }
        : post
    ));
  };
  
  const addWeight = (weight: number, date: string) => {
    const newEntry: WeightEntry = {
      id: Date.now().toString(),
      weight,
      date,
    };
    setWeightHistory([...weightHistory, newEntry]);
    setUserWeight(weight);
  };
  
  const unlockAchievement = (id: string) => {
    setAchievements(achievements.map(achievement => 
      achievement.id === id 
        ? { ...achievement, unlocked: true, unlockedDate: new Date().toISOString() }
        : achievement
    ));
  };
  
  const addReminder = (reminder: Omit<Reminder, 'id'>) => {
    const newReminder: Reminder = {
      ...reminder,
      id: Date.now().toString(),
    };
    setReminders([...reminders, newReminder]);
  };
  
  const toggleReminder = (id: string) => {
    setReminders(reminders.map(reminder => 
      reminder.id === id 
        ? { ...reminder, enabled: !reminder.enabled }
        : reminder
    ));
  };
  
  const deleteReminder = (id: string) => {
    setReminders(reminders.filter(reminder => reminder.id !== id));
  };
  
  const addPhoto = (photo: Omit<Photo, 'id'>) => {
    const newPhoto: Photo = {
      ...photo,
      id: Date.now().toString(),
    };
    setPhotos([...photos, newPhoto]);
  };
  
  const deletePhoto = (id: string) => {
    setPhotos(photos.filter(photo => photo.id !== id));
  };
  
  const addNutritionProgram = (program: any) => {
    setNutritionPrograms([...nutritionPrograms, program]);
  };
  
  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        currentUserId,
        register,
        login,
        logout,
        userName,
        userEmail,
        userAvatar,
        userWeight,
        userHeight,
        dailyCaloriesGoal,
        dailyProteinGoal,
        dailyCarbsGoal,
        dailyFatsGoal,
        updateProfile,
        foodItems,
        addFoodItem,
        removeFoodItem,
        getDailyCalories,
        getDailyProtein,
        getDailyCarbs,
        getDailyFats,
        getMealItems,
        posts,
        addPost,
        deletePost,
        toggleLike,
        addComment,
        weightHistory,
        addWeight,
        achievements,
        unlockAchievement,
        reminders,
        addReminder,
        toggleReminder,
        deleteReminder,
        photos,
        addPhoto,
        deletePhoto,
        nutritionPrograms,
        addNutritionProgram,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

