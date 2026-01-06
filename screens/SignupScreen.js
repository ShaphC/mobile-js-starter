import React, { useContext, useState } from 'react';
import { View, Button, Alert } from 'react-native';
import { Text, TextInput } from 'react-native-paper';
import { AuthContext } from '../context/AuthContext';

export default function SignupScreen({ navigation }) {
  const { signup } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const buttonTextBlue = '#007AFF';

  const handleSignup = async () => {
    try {
      await signup(email, password);
    } catch (err) {
      Alert.alert('Signup error', err.message);
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 16 }}>
      <Text variant="headlineMedium" style={{ marginBottom: 16 }}>
        Create Account
      </Text>

      <TextInput
        label="Email"
        value={email}
        onChangeText={setEmail}
        mode="outlined"
        style={{ marginBottom: 12 }}
        outlineColor={buttonTextBlue}
        activeOutlineColor={buttonTextBlue}
        textColor={buttonTextBlue}
      />

      <TextInput
        label="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        mode="outlined"
        style={{ marginBottom: 12 }}
        outlineColor={buttonTextBlue}
        activeOutlineColor={buttonTextBlue}
        textColor={buttonTextBlue}
      />

      <Button title="Sign Up" onPress={handleSignup} />

      <View style={{ marginVertical: 12 }} />

      <Button title="Back to Login" onPress={() => navigation.goBack()} />
    </View>
  );
}
 