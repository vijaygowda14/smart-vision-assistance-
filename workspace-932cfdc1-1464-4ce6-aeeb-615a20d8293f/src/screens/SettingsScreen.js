import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
  Dimensions,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Speech from 'expo-speech';

const { width } = Dimensions.get('window');

export default function SettingsScreen() {
  const [settings, setSettings] = useState({
    voiceEnabled: true,
    speechRate: 0.9,
    speechPitch: 1,
    hapticFeedback: true,
    darkMode: true,
    vibrationIntensity: 'medium',
  });

  const [availableVoices, setAvailableVoices] = useState([]);
  const [selectedVoice, setSelectedVoice] = useState(0);

  useEffect(() => {
    loadVoices();
    testSpeech('Settings loaded');
  }, []);

  const loadVoices = async () => {
    try {
      const voices = await Speech.getAvailableVoicesAsync();
      setAvailableVoices(voices);
    } catch (error) {
      console.error('Error loading voices:', error);
    }
  };

  const testSpeech = async (text) => {
    if (settings.voiceEnabled) {
      try {
        await Speech.speak(text, {
          language: 'en-US',
          pitch: settings.speechPitch,
          rate: settings.speechRate,
        });
      } catch (error) {
        console.error('Speech error:', error);
      }
    }
  };

  const toggleVoice = () => {
    setSettings({ ...settings, voiceEnabled: !settings.voiceEnabled });
    testSpeech(!settings.voiceEnabled ? 'Voice enabled' : 'Voice disabled');
  };

  const toggleHaptic = () => {
    setSettings({ ...settings, hapticFeedback: !settings.hapticFeedback });
    testSpeech(settings.hapticFeedback ? 'Haptic feedback disabled' : 'Haptic feedback enabled');
  };

  const increaseSpeechRate = () => {
    const newRate = Math.min(settings.speechRate + 0.1, 1.5);
    setSettings({ ...settings, speechRate: newRate });
    testSpeech(`Speech rate adjusted to ${Math.round(newRate * 100)}%`);
  };

  const decreaseSpeechRate = () => {
    const newRate = Math.max(settings.speechRate - 0.1, 0.5);
    setSettings({ ...settings, speechRate: newRate });
    testSpeech(`Speech rate adjusted to ${Math.round(newRate * 100)}%`);
  };

  const increasePitch = () => {
    const newPitch = Math.min(settings.speechPitch + 0.1, 2);
    setSettings({ ...settings, speechPitch: newPitch });
    testSpeech('Pitch increased');
  };

  const decreasePitch = () => {
    const newPitch = Math.max(settings.speechPitch - 0.1, 0.5);
    setSettings({ ...settings, speechPitch: newPitch });
    testSpeech('Pitch decreased');
  };

  const handleResetSettings = () => {
    Alert.alert('Reset Settings', 'Are you sure you want to reset to defaults?', [
      { text: 'Cancel', onPress: () => {}, style: 'cancel' },
      {
        text: 'Reset',
        onPress: () => {
          setSettings({
            voiceEnabled: true,
            speechRate: 0.9,
            speechPitch: 1,
            hapticFeedback: true,
            darkMode: true,
            vibrationIntensity: 'medium',
          });
          testSpeech('Settings reset to default');
        },
        style: 'destructive',
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <MaterialCommunityIcons name="cog" size={50} color="#9C27B0" />
          <Text style={styles.title}>Settings</Text>
        </View>

        {/* Voice Settings */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="volume-high" size={24} color="#9C27B0" />
            <Text style={styles.sectionTitle}>Voice Settings</Text>
          </View>

          {/* Voice Enable/Disable */}
          <View style={styles.settingItem}>
            <View style={styles.settingLabel}>
              <Text style={styles.settingName}>Voice Feedback</Text>
              <Text style={styles.settingDescription}>Audio announcements</Text>
            </View>
            <Switch
              value={settings.voiceEnabled}
              onValueChange={toggleVoice}
              trackColor={{ false: '#333', true: '#4CAF50' }}
              thumbColor={settings.voiceEnabled ? '#fff' : '#ccc'}
              style={styles.switch}
            />
          </View>

          {/* Speech Rate */}
          <View style={styles.settingItem}>
            <View style={styles.settingLabel}>
              <Text style={styles.settingName}>Speech Rate</Text>
              <Text style={styles.settingDescription}>
                {Math.round(settings.speechRate * 100)}% speed
              </Text>
            </View>
            <View style={styles.controlButtons}>
              <TouchableOpacity
                style={styles.minusButton}
                onPress={decreaseSpeechRate}
              >
                <Text style={styles.buttonText}>−</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.plusButton}
                onPress={increaseSpeechRate}
              >
                <Text style={styles.buttonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Pitch */}
          <View style={styles.settingItem}>
            <View style={styles.settingLabel}>
              <Text style={styles.settingName}>Voice Pitch</Text>
              <Text style={styles.settingDescription}>
                {Math.round(settings.speechPitch * 100)}%
              </Text>
            </View>
            <View style={styles.controlButtons}>
              <TouchableOpacity
                style={styles.minusButton}
                onPress={decreasePitch}
              >
                <Text style={styles.buttonText}>−</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.plusButton}
                onPress={increasePitch}
              >
                <Text style={styles.buttonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Haptic Settings */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="vibrate" size={24} color="#FF9800" />
            <Text style={styles.sectionTitle}>Haptic Feedback</Text>
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingLabel}>
              <Text style={styles.settingName}>Vibration</Text>
              <Text style={styles.settingDescription}>Physical feedback on alerts</Text>
            </View>
            <Switch
              value={settings.hapticFeedback}
              onValueChange={toggleHaptic}
              trackColor={{ false: '#333', true: '#FF9800' }}
              thumbColor={settings.hapticFeedback ? '#fff' : '#ccc'}
              style={styles.switch}
            />
          </View>
        </View>

        {/* Detection Settings */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="camera" size={24} color="#2196F3" />
            <Text style={styles.sectionTitle}>Detection Settings</Text>
          </View>

          <TouchableOpacity style={styles.settingOption}>
            <View>
              <Text style={styles.optionName}>Detection Frequency</Text>
              <Text style={styles.optionValue}>Every 3 seconds</Text>
            </View>
            <MaterialCommunityIcons name="chevron-right" size={24} color="#666" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingOption}>
            <View>
              <Text style={styles.optionName}>Confidence Threshold</Text>
              <Text style={styles.optionValue}>70%</Text>
            </View>
            <MaterialCommunityIcons name="chevron-right" size={24} color="#666" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingOption}>
            <View>
              <Text style={styles.optionName}>Object Priority</Text>
              <Text style={styles.optionValue}>Safety-first</Text>
            </View>
            <MaterialCommunityIcons name="chevron-right" size={24} color="#666" />
          </TouchableOpacity>
        </View>

        {/* Accessibility */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="accessibility" size={24} color="#4CAF50" />
            <Text style={styles.sectionTitle}>Accessibility</Text>
          </View>

          <TouchableOpacity style={styles.settingOption}>
            <View>
              <Text style={styles.optionName}>Text Size</Text>
              <Text style={styles.optionValue}>Extra Large</Text>
            </View>
            <MaterialCommunityIcons name="chevron-right" size={24} color="#666" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingOption}>
            <View>
              <Text style={styles.optionName}>Screen Reader Support</Text>
              <Text style={styles.optionValue}>Enabled</Text>
            </View>
            <MaterialCommunityIcons name="check-circle" size={24} color="#4CAF50" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingOption}>
            <View>
              <Text style={styles.optionName}>High Contrast Mode</Text>
              <Text style={styles.optionValue}>Enabled</Text>
            </View>
            <MaterialCommunityIcons name="check-circle" size={24} color="#4CAF50" />
          </TouchableOpacity>
        </View>

        {/* About & Help */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="information" size={24} color="#2196F3" />
            <Text style={styles.sectionTitle}>About</Text>
          </View>

          <View style={styles.aboutItem}>
            <Text style={styles.aboutLabel}>App Version</Text>
            <Text style={styles.aboutValue}>1.0.0</Text>
          </View>

          <View style={styles.aboutItem}>
            <Text style={styles.aboutLabel}>Build Number</Text>
            <Text style={styles.aboutValue}>2026.5.20</Text>
          </View>

          <TouchableOpacity style={styles.settingOption}>
            <Text style={styles.optionName}>Help & Documentation</Text>
            <MaterialCommunityIcons name="chevron-right" size={24} color="#666" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingOption}>
            <Text style={styles.optionName}>Report Issue</Text>
            <MaterialCommunityIcons name="chevron-right" size={24} color="#666" />
          </TouchableOpacity>
        </View>

        {/* Reset Button */}
        <TouchableOpacity
          style={styles.resetButton}
          onPress={handleResetSettings}
        >
          <MaterialCommunityIcons name="refresh" size={20} color="#fff" />
          <Text style={styles.resetButtonText}>Reset to Default Settings</Text>
        </TouchableOpacity>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Smart Vision helps blind and visually impaired people navigate and understand their surroundings.
          </Text>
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
    padding: 15,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#9C27B0',
    marginLeft: 15,
  },
  section: {
    marginBottom: 25,
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    overflow: 'hidden',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingTop: 15,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginLeft: 15,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#262626',
  },
  settingLabel: {
    flex: 1,
  },
  settingName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
  settingDescription: {
    color: '#888',
    fontSize: 13,
    marginTop: 5,
  },
  switch: {
    marginLeft: 15,
  },
  controlButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  minusButton: {
    width: 50,
    height: 50,
    borderRadius: 8,
    backgroundColor: '#FF5252',
    justifyContent: 'center',
    alignItems: 'center',
  },
  plusButton: {
    width: 50,
    height: 50,
    borderRadius: 8,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  settingOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#262626',
  },
  optionName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
  optionValue: {
    color: '#888',
    fontSize: 13,
    marginTop: 5,
  },
  aboutItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#262626',
  },
  aboutLabel: {
    color: '#888',
    fontSize: 14,
  },
  aboutValue: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  resetButton: {
    backgroundColor: '#FF5252',
    paddingVertical: 18,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    elevation: 3,
  },
  resetButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  footer: {
    backgroundColor: '#1a1a1a',
    padding: 15,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#4CAF50',
  },
  footerText: {
    color: '#888',
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
  },
});
