import React, { useContext } from 'react';
import { View, ActivityIndicator } from 'react-native';
import {
  NavigationContainer,
  DefaultTheme as NavLightTheme,
  DarkTheme as NavDarkTheme,
} from '@react-navigation/native';
import {
  Provider as PaperProvider,
  MD3LightTheme as PaperLightTheme,
  MD3DarkTheme as PaperDarkTheme,
} from 'react-native-paper';

import { AuthProvider, AuthContext } from './context/AuthContext';
import { ThemeProvider, ThemeContext } from './context/ThemeContext';

import AuthStack from './navigation/AuthStack';
import MainStack from './navigation/MainStack';

function RootNavigator() {
  const { user, loading } = useContext(AuthContext);
  const { isDark } = useContext(ThemeContext);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  // 🔹 Paper theme (inputs, buttons, surfaces)
  const paperTheme = {
    ...(isDark ? PaperDarkTheme : PaperLightTheme),
    colors: {
      ...(isDark ? PaperDarkTheme.colors : PaperLightTheme.colors),
      background: isDark ? '#121212' : '#FFFFFF',
      surface: isDark ? '#121212' : '#FFFFFF',
      primary: '#1E88E5', // your blue
    },
  };

  // 🔹 Navigation theme (screen + header background)
  const navTheme = {
    ...(isDark ? NavDarkTheme : NavLightTheme),
    colors: {
      ...(isDark ? NavDarkTheme.colors : NavLightTheme.colors),
      background: isDark ? '#121212' : '#FFFFFF',
      card: isDark ? '#1E1E1E' : '#FFFFFF',
      primary: '#1E88E5',
    },
  };

  return (
    <PaperProvider theme={paperTheme}>
      <NavigationContainer theme={navTheme}>
        {user ? <MainStack /> : <AuthStack />}
      </NavigationContainer>
    </PaperProvider>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <RootNavigator />
      </ThemeProvider>
    </AuthProvider>
  );
}
