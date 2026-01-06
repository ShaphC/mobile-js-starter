import React, { useContext } from 'react';
import { View, Text, Button } from 'react-native';
import { AuthContext } from '../context/AuthContext';

export default function SettingsScreen() {
  const { logout } = useContext(AuthContext);

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 16 }}>
      <Text style={{ fontSize: 24, marginBottom: 24 }}>
        Settings
      </Text>

      <Button
        title="Toggle Dark Mode (coming soon)"
        onPress={() => {}}
      />

      <View style={{ marginVertical: 12 }} />

      <Button
        title="Logout"
        color="red"
        onPress={logout}
      />
    </View>
  );
}
