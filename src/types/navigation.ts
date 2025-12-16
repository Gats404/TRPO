export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  MainTabs: undefined;
  FoodSearch: { mealType?: string };
  Camera: { onPhotoTaken?: (uri: string) => void };
  Goals: undefined;
  WeightScreen: undefined;
  AchievementsScreen: undefined;
  RemindersScreen: undefined;
  PhotoAlbumScreen: undefined;
  SupportScreen: undefined;
  AddPostScreen: undefined;
  PostDetailScreen: { postId: string };
  EditProfile: undefined;
  SettingsScreen: undefined;
  AddFoodScreen: { 
    mealType: string; 
    foodName?: string;
    productId?: number;
    productName?: string;
    productCalories?: number;
    productProtein?: number;
    productCarbs?: number;
    productFats?: number;
  };
  NutritionProgramsScreen: undefined;
  AddNutritionProgramScreen: undefined;
};

export type TabParamList = {
  Community: undefined;
  Me: undefined;
  Diary: undefined;
  Reports: undefined;
};

