import React, { useContext, useState } from 'react';
import { View, Button } from 'react-native';
import { Text, TextInput } from 'react-native-paper';
import { AuthContext } from '../context/AuthContext';

export default function LoginScreen({ navigation }) {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const buttonTextBlue = '#007AFF';

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 16 }}>
      <Text variant="headlineMedium" style={{ justifyContent: 'center', marginBottom: 16 }}>Login</Text>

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

      <Button title="Login" onPress={() => login(email, password)} />
      <View style={{ marginVertical: 12 }} />
      <Button title="Go to Signup" onPress={() => navigation.navigate('Signup')} />
    </View>
  );
}
