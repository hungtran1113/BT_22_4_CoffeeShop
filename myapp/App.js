import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';

// Import Screens (Chúng ta sẽ tạo ở bước tiếp theo)
import OnboardingScreen from './screens/OnboardingScreen';
import HomeScreen from './screens/HomeScreen';
import DetailScreen from './screens/DetailScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Placeholder cho các Tab khác
const DummyScreen = () => <Text style={{marginTop: 50, textAlign: 'center'}}>Coming Soon</Text>;

// Bottom Tabs Navigator
function MainTabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false, tabBarShowLabel: false }}>
      <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarIcon: () => <Text>🏠</Text> }} />
      <Tab.Screen name="Favorites" component={DummyScreen} options={{ tabBarIcon: () => <Text>❤️</Text> }} />
      <Tab.Screen name="Cart" component={DummyScreen} options={{ tabBarIcon: () => <Text>🛍️</Text> }} />
      <Tab.Screen name="Notifications" component={DummyScreen} options={{ tabBarIcon: () => <Text>🔔</Text> }} />
    </Tab.Navigator>
  );
}

// Stack Navigator (Gốc)
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen name="Detail" component={DetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}