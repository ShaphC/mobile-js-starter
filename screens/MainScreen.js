import React from 'react';
import { View, Button } from 'react-native';
import { Text } from 'react-native-paper';

export default function MainScreen({ navigation }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 }}>
      <Text variant="headlineMedium" style={{ marginBottom: 16 }}>
        Main App Screen
      </Text>

      <Button
        title="Go to Settings"
        onPress={() => navigation.navigate('Settings')}
      />

      <View style={{ marginVertical: 8 }} />

      <Button
        title="Go to Paywall"
        onPress={() => navigation.navigate('Paywall')}
      />
    </View>
  );
}
