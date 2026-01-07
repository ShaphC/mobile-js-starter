import Checkbox from 'expo-checkbox';
import React, { useContext, useState, useEffect } from 'react';
import { KeyboardAvoidingView, ScrollView, Platform, View, Button } from 'react-native';
import { Text, TextInput } from 'react-native-paper';
import { AuthContext } from '../context/AuthContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen({ navigation }) {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberEmail, setRememberEmail] = useState(false);

  const buttonTextBlue = '#007AFF';
  const EMAIL_KEY = '@last_email';
  const REMEMBER_KEY = '@remember_email';

  // Load last email and checkbox state on mount
  useEffect(() => {
    const loadData = async () => {
      const savedRemember = await AsyncStorage.getItem(REMEMBER_KEY);
      if (savedRemember === 'true') setRememberEmail(true);

      const savedEmail = await AsyncStorage.getItem(EMAIL_KEY);
      if (savedEmail) setEmail(savedEmail);
    };
    loadData();
  }, []);

  const handleLogin = async () => {
    if (rememberEmail) {
      await AsyncStorage.setItem(EMAIL_KEY, email);
      await AsyncStorage.setItem(REMEMBER_KEY, 'true');
    } else {
      await AsyncStorage.removeItem(EMAIL_KEY);
      await AsyncStorage.setItem(REMEMBER_KEY, 'false');
    }
    login(email, password);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 16 }}>
        <Text variant="headlineMedium" style={{ marginBottom: 16 }}>Login</Text>

        <TextInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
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

        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
          <Checkbox
            value={rememberEmail}
            onValueChange={setRememberEmail}
            color={buttonTextBlue}
            style={{
              width: 22,
              height: 22,
              borderRadius: 4,
              borderWidth: 2,
              borderColor: buttonTextBlue,
              marginRight: 8,
            }}
          />

          <Text>Remember my email</Text>
        </View>

        <Button title="Login" onPress={handleLogin} />
        <View style={{ marginVertical: 12 }} />
        <Button title="Go to Signup" onPress={() => navigation.navigate('Signup')} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
