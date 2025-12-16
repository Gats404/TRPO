import React, { createContext, useContext, useState } from 'react';

interface ThemeContextType {
  theme: {
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    primary: string;
    accent: string;
  };
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme] = useState({
    background: '#0a0a0a',
    surface: '#1a1a1a',
    surfaceSecondary: '#252525',
    text: '#ffffff',
    textSecondary: '#999999',
    primary: '#4CAF50',
    accent: '#66BB6A',
  });

  return (
    <ThemeContext.Provider value={{ theme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};


