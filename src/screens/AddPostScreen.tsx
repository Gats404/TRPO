import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  Alert,
  Image,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useApp } from '../context/AppContext';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types/navigation';
import * as ImagePicker from 'expo-image-picker';
import * as MediaLibrary from 'expo-media-library';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const AddPostScreen = () => {
  const { theme } = useTheme();
  const { addPost } = useApp();
  const navigation = useNavigation<NavigationProp>();
  const [mealType, setMealType] = useState('Обед');
  const [mealName, setMealName] = useState('');
  const [imageUri, setImageUri] = useState<string | undefined>();
  const [saveToAlbum, setSaveToAlbum] = useState(true); // По умолчанию сохраняем в альбом

  const mealTypes = ['Завтрак', 'Обед', 'Ужин', 'Перекус'];

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Ошибка', 'Нужно разрешение на доступ к галерее');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled && result.assets[0]) {
      setImageUri(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Ошибка', 'Нужно разрешение на использование камеры');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled && result.assets[0]) {
      setImageUri(result.assets[0].uri);
    }
  };

  const showImageOptions = () => {
    Alert.alert(
      'Добавить фото',
      'Выберите источник',
      [
        { text: 'Камера', onPress: takePhoto },
        { text: 'Галерея', onPress: pickImage },
        { text: 'Отмена', style: 'cancel' },
      ]
    );
  };

  const handlePublish = async () => {
    if (!mealName.trim()) {
      Alert.alert('Ошибка', 'Введите название блюда');
      return;
    }

    // Если есть фото и включено сохранение в альбом, сохраняем в медиатеку устройства
    if (imageUri && saveToAlbum) {
      try {
        const { status } = await MediaLibrary.requestPermissionsAsync();
        if (status === 'granted') {
          await MediaLibrary.createAssetAsync(imageUri);
        }
      } catch (error) {
        console.log('Ошибка сохранения в медиатеку:', error);
      }
    }

    addPost({
      username: 'Вы',
      userId: 'current_user',
      mealType,
      mealName,
      imageUri,
      timeAgo: 'ТОЛЬКО ЧТО',
    });

    Alert.alert('Успех', 'Публикация добавлена' + (imageUri && saveToAlbum ? ' и фото сохранено в альбом' : ''));
    navigation.goBack();
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.header, { backgroundColor: theme.surface }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={[styles.cancelButton, { color: theme.text }]}>Отмена</Text>
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Новая публикация</Text>
        <TouchableOpacity onPress={handlePublish}>
          <Text style={[styles.publishButton, { color: theme.primary }]}>Опубликовать</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={[styles.label, { color: theme.text }]}>Тип приема пищи</Text>
          <View style={styles.mealTypeContainer}>
            {mealTypes.map((type) => (
              <TouchableOpacity
                key={type}
                style={[
                  styles.mealTypeButton,
                  { backgroundColor: mealType === type ? theme.primary : theme.surfaceSecondary },
                ]}
                onPress={() => setMealType(type)}
              >
                <Text
                  style={[
                    styles.mealTypeText,
                    { color: mealType === type ? '#fff' : theme.text },
                  ]}
                >
                  {type}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.label, { color: theme.text }]}>Название блюда</Text>
          <TextInput
            style={[styles.input, { color: theme.text, borderColor: theme.surfaceSecondary }]}
            placeholder="Введите название блюда"
            placeholderTextColor={theme.textSecondary}
            value={mealName}
            onChangeText={setMealName}
          />
        </View>

        <View style={styles.section}>
          <Text style={[styles.label, { color: theme.text }]}>Фото</Text>
          {imageUri ? (
            <View>
              <View style={styles.imageContainer}>
                <Image source={{ uri: imageUri }} style={styles.image} />
                <TouchableOpacity
                  style={[styles.removeImageButton, { backgroundColor: 'rgba(0,0,0,0.6)' }]}
                  onPress={() => setImageUri(undefined)}
                >
                  <Ionicons name="close" size={20} color="#fff" />
                </TouchableOpacity>
              </View>
              <TouchableOpacity
                style={styles.saveToAlbumOption}
                onPress={() => setSaveToAlbum(!saveToAlbum)}
              >
                <Ionicons
                  name={saveToAlbum ? "checkbox" : "checkbox-outline"}
                  size={24}
                  color={saveToAlbum ? theme.primary : theme.textSecondary}
                />
                <Text style={[styles.saveToAlbumText, { color: theme.text }]}>
                  Сохранить фото в альбом
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              style={[styles.addImageButton, { backgroundColor: theme.surface, borderColor: theme.surfaceSecondary }]}
              onPress={showImageOptions}
            >
              <Ionicons name="camera" size={32} color={theme.textSecondary} />
              <Text style={[styles.addImageText, { color: theme.textSecondary }]}>
                Добавить фото
              </Text>
            </TouchableOpacity>
          )}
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
  cancelButton: {
    fontSize: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  publishButton: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
  section: {
    padding: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 12,
  },
  mealTypeContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  mealTypeButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  mealTypeText: {
    fontSize: 14,
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: 200,
    borderRadius: 12,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  removeImageButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    padding: 8,
    borderRadius: 16,
  },
  addImageButton: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    borderWidth: 2,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addImageText: {
    marginTop: 8,
    fontSize: 14,
  },
  saveToAlbumOption: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    gap: 8,
  },
  saveToAlbumText: {
    fontSize: 14,
  },
});

export default AddPostScreen;

