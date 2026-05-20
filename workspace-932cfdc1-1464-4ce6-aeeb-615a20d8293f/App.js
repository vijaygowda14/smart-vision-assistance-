import React, { useState, useEffect } from 'react';
import { View, StyleSheet, SafeAreaView, Alert } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';

// Import screens
import HomeScreen from './src/screens/HomeScreen';
import CameraScreen from './src/screens/CameraScreen';
import NavigationScreen from './src/screens/NavigationScreen';
import SettingsScreen from './src/screens/SettingsScreen';

// Create navigator
const Tab = createBottomTabNavigator();

export default function App() {
  const [appReady, setAppReady] = useState(false);

  useEffect(() => {
    // Initialize app
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      // Add any initialization logic here
      setAppReady(true);
    } catch (error) {
      Alert.alert('Error', 'Failed to initialize app');
    }
  };

  if (!appReady) {
    return <View style={styles.container} />;
  }

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            let iconName;

            if (route.name === 'Home') {
              iconName = 'home';
            } else if (route.name === 'Detection') {
              iconName = 'camera';
            } else if (route.name === 'Navigation') {
              iconName = 'navigation';
            } else if (route.name === 'Settings') {
              iconName = 'cog';
            }

            return <MaterialCommunityIcons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#4CAF50',
          tabBarInactiveTintColor: '#999',
          tabBarLabelStyle: { fontSize: 12, fontWeight: 'bold' },
          tabBarStyle: { height: 70, paddingBottom: 10, paddingTop: 5 },
          headerShown: false,
        })}
      >
        <Tab.Screen 
          name="Home" 
          component={HomeScreen}
          options={{ tabBarLabel: 'Home' }}
        />
        <Tab.Screen 
          name="Detection" 
          component={CameraScreen}
          options={{ tabBarLabel: 'Detection' }}
        />
        <Tab.Screen 
          name="Navigation" 
          component={NavigationScreen}
          options={{ tabBarLabel: 'Navigate' }}
        />
        <Tab.Screen 
          name="Settings" 
          component={SettingsScreen}
          options={{ tabBarLabel: 'Settings' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
});
