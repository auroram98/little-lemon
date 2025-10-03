import * as React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';

const WelcomeScreen = ({ navigation }) => {
  return (
    <View style={styles.screenContainer}>
      <Image
        source={require('../assets/little-lemon-logo.png')}
        style={styles.brandLogo}
        resizeMode="contain"
        accessible
        accessibilityLabel="Little Lemon logo"
      />
      <Text style={styles.heading}>Welcome to Little Lemon</Text>
      <Text style={styles.subheading}>Your neighborhood bistro</Text>
      <Pressable onPress={() => navigation.navigate('Subscribe')} style={styles.primaryButton}>
        <Text style={styles.primaryButtonText}>Newsletter</Text>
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
    width: 200,
    height: 200,
    marginBottom: 16
  },
  heading: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8
  },
  subheading: {
    fontSize: 16,
    color: '#666',
    marginBottom: 24
  },
  primaryButton: {
    backgroundColor: '#495E57',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600'
  }
});

export default WelcomeScreen;
