import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';

interface AuthWrapperProps {
  children: React.ReactNode;
  onAuthChange: (isAuthenticated: boolean) => void;
}

export const AuthWrapper: React.FC<AuthWrapperProps> = ({ children, onAuthChange }) => {
  const { isAuthenticated } = useApp();
  const { theme } = useTheme();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Небольшая задержка для проверки авторизации
    const timer = setTimeout(() => {
      setIsLoading(false);
      onAuthChange(isAuthenticated);
    }, 500);

    return () => clearTimeout(timer);
  }, [isAuthenticated]);

  if (isLoading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.background }]}>
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

  return <>{children}</>;
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});


