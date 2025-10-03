import * as React from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert, Image } from 'react-native';
import { validateEmail } from '../utils';

const SubscribeScreen = () => {
  const [email, setEmail] = React.useState('');

  const handleSubscribe = () => {
    if (!email.trim()) {
      Alert.alert('Subscription', 'Please enter an email address.');
      return;
    }
    if (!validateEmail(email)) {
      Alert.alert('Subscription', 'Please enter a valid email address.');
      return;
    }
    Alert.alert('Subscription', `Thanks for subscribing, ${email}!`);
  };

  return (
    <View style={styles.screenContainer}>
      <Image
        source={require('../assets/little-lemon-logo.png')}
        style={styles.brandLogo}
        resizeMode="contain"
        accessible
        accessibilityLabel="Little Lemon logo"
      />
      <Text style={styles.heading}>Subscribe to our newsletter</Text>
      <TextInput
        style={styles.textInput}
        placeholder="Enter your email"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        value={email}
        onChangeText={setEmail}
      />
      <Pressable
        onPress={handleSubscribe}
        disabled={!email.trim()}
        style={({ pressed }) => [
          styles.primaryButton,
          (!email.trim()) && styles.primaryButtonDisabled,
          pressed && !!email.trim() && { opacity: 0.9 }
        ]}
      >
        <Text style={styles.primaryButtonText}>Subscribe</Text>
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
  brandLogo: {
    width: 160,
    height: 160,
    marginBottom: 12
  },
  heading: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16
  },
  textInput: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 16
  },
  primaryButton: {
    backgroundColor: '#495E57',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8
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

export default SubscribeScreen;
