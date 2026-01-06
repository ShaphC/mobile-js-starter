import React, { useContext } from 'react';
import { View, Button } from 'react-native';
import { Text } from 'react-native-paper';
import { AuthContext } from '../context/AuthContext';
import { ThemeContext } from '../context/ThemeContext';

export default function SettingsScreen() {
  const { logout } = useContext(AuthContext);
  const { isDark, toggleTheme } = useContext(ThemeContext);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 }}>
      <Text variant="headlineMedium" style={{ marginBottom: 24 }}>Settings</Text>

      <Button title={`Switch to ${isDark ? 'Light' : 'Dark'} Mode`} onPress={toggleTheme} />
      <View style={{ marginVertical: 12 }} />
      <Button title="Logout" color="red" onPress={logout} />
    </View>
  );
}
