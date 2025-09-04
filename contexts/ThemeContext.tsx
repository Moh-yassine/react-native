import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    success: string;
    warning: string;
    error: string;
    card: string;
    shadow: string;
  };
}

const lightColors = {
  primary: '#2196F3',
  secondary: '#1976D2',
  background: '#f5f5f5',
  surface: '#ffffff',
  text: '#333333',
  textSecondary: '#666666',
  border: '#e0e0e0',
  success: '#4CAF50',
  warning: '#FF9800',
  error: '#f44336',
  card: '#ffffff',
  shadow: '#000000',
};

const darkColors = {
  primary: '#6366f1', // Indigo moderne
  secondary: '#8b5cf6', // Violet
  background: '#0f0f23', // Bleu très sombre
  surface: '#1a1a2e', // Bleu sombre
  text: '#e2e8f0', // Blanc cassé
  textSecondary: '#94a3b8', // Gris clair
  border: '#334155', // Gris foncé
  success: '#10b981', // Vert émeraude
  warning: '#f59e0b', // Orange ambré
  error: '#ef4444', // Rouge vif
  card: '#1e293b', // Bleu-gris sombre
  shadow: '#000000',
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    loadTheme();
  }, []);

  const loadTheme = async () => {
    try {
      const savedTheme = await AsyncStorage.getItem('theme');
      if (savedTheme && (savedTheme === 'light' || savedTheme === 'dark')) {
        setTheme(savedTheme as Theme);
      } else {
        // Par défaut, toujours en mode sombre
        setTheme('dark');
      }
    } catch (error) {
      console.error('Erreur lors du chargement du thème:', error);
      setTheme('dark');
    }
  };

  const toggleTheme = async () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    try {
      await AsyncStorage.setItem('theme', newTheme);
    } catch (error) {
      console.error('Erreur lors de la sauvegarde du thème:', error);
    }
  };

  const colors = theme === 'light' ? lightColors : darkColors;

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, colors }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}