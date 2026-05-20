import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  Dimensions,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Speech from 'expo-speech';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  const [lastSpoken, setLastSpoken] = useState('');

  useEffect(() => {
    // Welcome message on first load
    const welcomeMessage = 'Welcome to Smart Vision. Choose an option to get started.';
    speakText(welcomeMessage);
  }, []);

  const speakText = async (text) => {
    try {
      await Speech.stop();
      await Speech.speak(text, {
        language: 'en-US',
        pitch: 1,
        rate: 0.9,
      });
      setLastSpoken(text);
    } catch (error) {
      console.error('Speech error:', error);
    }
  };

  const handleDetectionPress = () => {
    const message = 'Opening object detection. Camera is starting.';
    speakText(message);
    setTimeout(() => navigation.navigate('Detection'), 500);
  };

  const handleNavigationPress = () => {
    const message = 'Opening navigation. Tell me where you want to go.';
    speakText(message);
    setTimeout(() => navigation.navigate('Navigation'), 500);
  };

  const handleSettingsPress = () => {
    const message = 'Opening settings.';
    speakText(message);
    setTimeout(() => navigation.navigate('Settings'), 500);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <MaterialCommunityIcons
            name="eye-off"
            size={60}
            color="#4CAF50"
            style={styles.headerIcon}
          />
          <Text style={styles.title}>Smart Vision</Text>
          <Text style={styles.subtitle}>Vision for the Blind</Text>
        </View>

        {/* Main Menu Buttons */}
        <View style={styles.menuContainer}>
          {/* Detection Button */}
          <TouchableOpacity
            style={[styles.menuButton, styles.detectionButton]}
            onPress={handleDetectionPress}
            accessible={true}
            accessibilityLabel="Object Detection. Double tap to start"
            accessibilityHint="Detects objects around you and tells you what they are"
          >
            <MaterialCommunityIcons name="camera" size={50} color="#fff" />
            <Text style={styles.buttonText}>Object Detection</Text>
            <Text style={styles.buttonSubtext}>See what's around you</Text>
          </TouchableOpacity>

          {/* Navigation Button */}
          <TouchableOpacity
            style={[styles.menuButton, styles.navigationButton]}
            onPress={handleNavigationPress}
            accessible={true}
            accessibilityLabel="Navigation. Double tap to start"
            accessibilityHint="Gets turn-by-turn directions to your destination"
          >
            <MaterialCommunityIcons name="navigation" size={50} color="#fff" />
            <Text style={styles.buttonText}>Navigation</Text>
            <Text style={styles.buttonSubtext}>Get directions</Text>
          </TouchableOpacity>

          {/* Settings Button */}
          <TouchableOpacity
            style={[styles.menuButton, styles.settingsButton]}
            onPress={handleSettingsPress}
            accessible={true}
            accessibilityLabel="Settings. Double tap to open"
            accessibilityHint="Adjust app preferences and speech settings"
          >
            <MaterialCommunityIcons name="cog" size={50} color="#fff" />
            <Text style={styles.buttonText}>Settings</Text>
            <Text style={styles.buttonSubtext}>Customize app</Text>
          </TouchableOpacity>
        </View>

        {/* Info Section */}
        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>How to Use</Text>
          <Text style={styles.infoText}>
            1. Tap a button or use voice commands{'\n'}
            2. Object Detection scans your surroundings{'\n'}
            3. Navigation provides turn-by-turn directions{'\n'}
            4. Settings let you customize speech and other options
          </Text>
        </View>

        {/* Status Section */}
        <View style={styles.statusSection}>
          <Text style={styles.statusLabel}>Last Action</Text>
          <Text style={styles.statusText}>{lastSpoken || 'Ready to start'}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
    marginTop: 20,
  },
  headerIcon: {
    marginBottom: 15,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#888',
    fontStyle: 'italic',
  },
  menuContainer: {
    marginBottom: 40,
  },
  menuButton: {
    height: 140,
    borderRadius: 15,
    marginBottom: 15,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  detectionButton: {
    backgroundColor: '#FF9800',
  },
  navigationButton: {
    backgroundColor: '#2196F3',
  },
  settingsButton: {
    backgroundColor: '#9C27B0',
  },
  buttonText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 10,
  },
  buttonSubtext: {
    fontSize: 14,
    color: '#fff',
    marginTop: 5,
    opacity: 0.9,
  },
  infoSection: {
    backgroundColor: '#1a1a1a',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 14,
    color: '#ccc',
    lineHeight: 24,
  },
  statusSection: {
    backgroundColor: '#1a1a1a',
    padding: 20,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  statusLabel: {
    fontSize: 14,
    color: '#888',
    marginBottom: 8,
  },
  statusText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '500',
  },
});
