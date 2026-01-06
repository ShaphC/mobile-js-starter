import React from 'react';
import { View, Button } from 'react-native';
import { Text } from 'react-native-paper';

export default function PaywallScreen({ navigation }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 }}>
      <Text variant="headlineLarge" style={{ marginBottom: 16 }}>
        Upgrade Required
      </Text>

      <Text variant="bodyMedium" style={{ marginBottom: 24 }}>
        This feature requires a paid plan.
      </Text>

      <Button title="Subscribe (Coming Soon)" onPress={() => {}} />
      <View style={{ marginVertical: 8 }} />
      <Button title="Back" onPress={() => navigation.goBack()} />
    </View>
  );
}
