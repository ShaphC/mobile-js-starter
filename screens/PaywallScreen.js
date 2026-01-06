import React from 'react';
import { View, Text, Button } from 'react-native';

export default function PaywallScreen({ navigation }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 16 }}>
      <Text style={{ fontSize: 28, marginBottom: 16 }}>
        Upgrade Required
      </Text>

      <Text style={{ fontSize: 16, marginBottom: 24 }}>
        This feature requires a paid plan.
      </Text>

      <Button title="Subscribe (Coming Soon)" onPress={() => {}} />

      <View style={{ marginVertical: 12 }} />

      <Button
        title="Back"
        onPress={() => navigation.goBack()}
      />
    </View>
  );
}
