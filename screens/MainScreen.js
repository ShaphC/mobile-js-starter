import React from 'react';
import { View, Text, Button } from 'react-native';

export default function MainScreen({ navigation }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 24, marginBottom: 16 }}>
        Main App Screen
      </Text>

      <Button
        title="Go to Settings"
        onPress={() => navigation.navigate('Settings')}
      />

      <Button
        title="Go to Paywall"
        onPress={() => navigation.navigate('Paywall')}
      />
    </View>
  );
}
