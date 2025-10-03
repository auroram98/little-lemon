import * as React from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { validateEmail } from '../utils';

const STORAGE_KEYS = {
  onboarded: 'll_onboarded',
  profile: 'll_profile'
};

const OnboardingScreen = ({ navigation }) => {
  const [firstName, setFirstName] = React.useState('');
  const [lastName, setLastName] = React.useState('');
  const [email, setEmail] = React.useState('');

  const isFormValid = firstName.trim() && lastName.trim() && validateEmail(email || '');

  const handleNext = async () => {
    if (!isFormValid) {
      Alert.alert('Onboarding', 'Please complete all fields with a valid email.');
      return;
    }
    const profile = { firstName: firstName.trim(), lastName: lastName.trim(), email: email.trim() };
    await AsyncStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
    await AsyncStorage.setItem(STORAGE_KEYS.onboarded, 'true');
    navigation.reset({ index: 0, routes: [{ name: 'Home' }] });
  };

  return (
    <View style={styles.screenContainer}>
      <Text style={styles.heading}>Welcome to Little Lemon</Text>
      <Text style={styles.subheading}>Let’s get to know you</Text>
      <TextInput
        style={styles.textInput}
        placeholder="First name"
        value={firstName}
        onChangeText={setFirstName}
      />
      <TextInput
        style={styles.textInput}
        placeholder="Last name"
        value={lastName}
        onChangeText={setLastName}
      />
      <TextInput
        style={styles.textInput}
        placeholder="Email"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        value={email}
        onChangeText={setEmail}
      />
      <Pressable
        onPress={handleNext}
        disabled={!isFormValid}
        style={({ pressed }) => [
          styles.primaryButton,
          !isFormValid && styles.primaryButtonDisabled,
          pressed && isFormValid && { opacity: 0.9 }
        ]}
      >
        <Text style={styles.primaryButtonText}>Next</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    backgroundColor: '#fff'
  },
  heading: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8
  },
  subheading: {
    fontSize: 16,
    color: '#666',
    marginBottom: 16
  },
  textInput: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12
  },
  primaryButton: {
    backgroundColor: '#495E57',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignSelf: 'stretch',
    alignItems: 'center',
    marginTop: 4
  },
  primaryButtonDisabled: {
    backgroundColor: '#A3ADA8'
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600'
  }
});

export default OnboardingScreen;


