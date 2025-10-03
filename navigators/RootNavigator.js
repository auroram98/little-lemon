import * as React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import WelcomeScreen from "../screens/WelcomeScreen";
import SubscribeScreen from "../screens/SubscribeScreen";
import OnboardingScreen from "../screens/OnboardingScreen";
import HomeScreen from "../screens/HomeScreen";
import ProfileScreen from "../screens/ProfileScreen";
import AsyncStorage from '@react-native-async-storage/async-storage';

const Stack = createNativeStackNavigator();

const STORAGE_KEYS = { onboarded: 'll_onboarded' };

const RootNavigator = () => {
  const [initialRoute, setInitialRoute] = React.useState('Onboarding');

  React.useEffect(() => {
    (async () => {
      try {
        const onboarded = await AsyncStorage.getItem(STORAGE_KEYS.onboarded);
        setInitialRoute(onboarded ? 'Home' : 'Onboarding');
      } catch (e) {
        setInitialRoute('Onboarding');
      }
    })();
  }, []);

  return (
    <Stack.Navigator initialRouteName={initialRoute}>
      <Stack.Screen name="Onboarding" component={OnboardingScreen} options={{ title: "Onboarding" }} />
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: "Home" }} />
      <Stack.Screen name="Profile" component={ProfileScreen} options={{ title: "Profile" }} />
      <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Subscribe" component={SubscribeScreen} options={{ title: "Subscribe" }} />
    </Stack.Navigator>
  );
};

export default RootNavigator;
