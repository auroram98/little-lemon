import * as React from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
  onboarded: 'll_onboarded',
  profile: 'll_profile'
};

const ProfileScreen = ({ navigation }) => {
  const [firstName, setFirstName] = React.useState('');
  const [lastName, setLastName] = React.useState('');
  const [email, setEmail] = React.useState('');

  React.useEffect(() => {
    (async () => {
      const profileStr = await AsyncStorage.getItem(STORAGE_KEYS.profile);
      if (profileStr) {
        const profile = JSON.parse(profileStr);
        setFirstName(profile.firstName || '');
        setLastName(profile.lastName || '');
        setEmail(profile.email || '');
      }
    })();
  }, []);

  const save = async () => {
    const profile = { firstName: firstName.trim(), lastName: lastName.trim(), email: email.trim() };
    await AsyncStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
    Alert.alert('Profile', 'Saved successfully');
  };

  const logout = async () => {
    await AsyncStorage.multiRemove([STORAGE_KEYS.profile, STORAGE_KEYS.onboarded]);
    setFirstName('');
    setLastName('');
    setEmail('');
    navigation.reset({ index: 0, routes: [{ name: 'Onboarding' }] });
  };

  return (
    <View style={styles.screenContainer}>
      <Text style={styles.heading}>Your Profile</Text>
      <TextInput style={styles.textInput} placeholder="First name" value={firstName} onChangeText={setFirstName} />
      <TextInput style={styles.textInput} placeholder="Last name" value={lastName} onChangeText={setLastName} />
      <TextInput style={styles.textInput} placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" />
      <View style={styles.row}>
        <Pressable onPress={save} style={[styles.primaryButton, { flex: 1, marginRight: 8 }]}>
          <Text style={styles.primaryButtonText}>Save</Text>
        </Pressable>
        <Pressable onPress={logout} style={[styles.dangerButton, { flex: 1, marginLeft: 8 }]}>
          <Text style={styles.dangerButtonText}>Log out</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screenContainer: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 24, paddingTop: 24 },
  heading: { fontSize: 20, fontWeight: '700', marginBottom: 16 },
  textInput: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10, marginBottom: 12 },
  row: { flexDirection: 'row', marginTop: 8 },
  primaryButton: { backgroundColor: '#495E57', paddingVertical: 12, paddingHorizontal: 24, borderRadius: 8, alignItems: 'center' },
  primaryButtonText: { color: '#fff', fontWeight: '600' },
  dangerButton: { backgroundColor: '#B93C3C', paddingVertical: 12, paddingHorizontal: 24, borderRadius: 8, alignItems: 'center' },
  dangerButtonText: { color: '#fff', fontWeight: '600' }
});

export default ProfileScreen;


