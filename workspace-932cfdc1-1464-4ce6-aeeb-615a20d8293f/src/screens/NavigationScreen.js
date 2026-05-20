import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  TextInput,
  ScrollView,
  Dimensions,
} from 'react-native';
import * as Location from 'expo-location';
import * as Speech from 'expo-speech';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

// Mock GPS data
const MOCK_LOCATIONS = [
  { name: 'Home', distance: 2.5, time: '8 min' },
  { name: 'Grocery Store', distance: 0.8, time: '3 min' },
  { name: 'Hospital', distance: 1.2, time: '5 min' },
  { name: 'Park', distance: 3.1, time: '12 min' },
  { name: 'Library', distance: 1.8, time: '7 min' },
];

// Mock navigation directions
const MOCK_DIRECTIONS = [
  'Head North on Main Street',
  'In 100 meters, turn right on Oak Avenue',
  'In 200 meters, turn left on Elm Street',
  'Destination on your right',
];

export default function NavigationScreen() {
  const [currentLocation, setCurrentLocation] = useState(null);
  const [destination, setDestination] = useState('');
  const [isNavigating, setIsNavigating] = useState(false);
  const [currentDirection, setCurrentDirection] = useState(0);
  const [distance, setDistance] = useState('--');
  const [time, setTime] = useState('--');
  const [locationPermission, setLocationPermission] = useState(null);
  const [navigationMessage, setNavigationMessage] = useState('Ready to navigate');

  useEffect(() => {
    requestLocationPermission();
  }, []);

  const requestLocationPermission = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    setLocationPermission(status === 'granted');

    if (status === 'granted') {
      try {
        const location = await Location.getCurrentPositionAsync({});
        setCurrentLocation({
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        });
        speakText('Location found. Ready for navigation.');
      } catch (error) {
        console.error('Location error:', error);
        speakText('Could not find your location. Using mock location.');
      }
    } else {
      Alert.alert(
        'Location Permission Required',
        'Please enable location access to use navigation.'
      );
    }
  };

  const speakText = async (text) => {
    try {
      await Speech.stop();
      await Speech.speak(text, {
        language: 'en-US',
        pitch: 1,
        rate: 0.9,
      });
    } catch (error) {
      console.error('Speech error:', error);
    }
  };

  const startNavigation = async () => {
    if (!destination.trim()) {
      Alert.alert('Destination Required', 'Please enter a destination');
      speakText('Please enter a destination');
      return;
    }

    setIsNavigating(true);
    setCurrentDirection(0);
    setNavigationMessage(`Starting navigation to ${destination}`);
    speakText(`Starting navigation to ${destination}`);

    // Simulate navigation steps
    simulateNavigation();
  };

  const simulateNavigation = () => {
    let step = 0;
    const navigationInterval = setInterval(() => {
      if (step < MOCK_DIRECTIONS.length) {
        const direction = MOCK_DIRECTIONS[step];
        setCurrentDirection(step);
        setNavigationMessage(direction);
        speakText(direction);
        step++;
      } else {
        clearInterval(navigationInterval);
        setIsNavigating(false);
        setNavigationMessage('You have arrived at your destination');
        speakText('You have arrived at your destination');
      }
    }, 5000); // Change direction every 5 seconds
  };

  const stopNavigation = () => {
    setIsNavigating(false);
    setNavigationMessage('Navigation stopped');
    setCurrentDirection(0);
    speakText('Navigation stopped');
  };

  const selectLocation = (location) => {
    setDestination(location.name);
    speakText(`Selected destination: ${location.name}. Distance: ${location.distance} kilometers. Time: ${location.time}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <MaterialCommunityIcons name="navigation" size={50} color="#2196F3" />
          <Text style={styles.title}>Navigation</Text>
        </View>

        {/* Destination Input */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Destination</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter destination"
            placeholderTextColor="#666"
            value={destination}
            onChangeText={setDestination}
            editable={!isNavigating}
          />
        </View>

        {/* Quick Locations */}
        <View style={styles.quickLocationsContainer}>
          <Text style={styles.sectionTitle}>Quick Locations</Text>
          {MOCK_LOCATIONS.map((location, index) => (
            <TouchableOpacity
              key={index}
              style={styles.locationButton}
              onPress={() => selectLocation(location)}
              disabled={isNavigating}
              accessible={true}
              accessibilityLabel={location.name}
              accessibilityHint={`${location.distance}km away, ${location.time}`}
            >
              <View style={styles.locationInfo}>
                <Text style={styles.locationName}>{location.name}</Text>
                <Text style={styles.locationDistance}>
                  {location.distance} km • {location.time}
                </Text>
              </View>
              <MaterialCommunityIcons
                name="chevron-right"
                size={24}
                color="#2196F3"
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* Navigation Status */}
        {isNavigating && (
          <View style={styles.navigationStatusContainer}>
            <View style={styles.statusHeader}>
              <MaterialCommunityIcons
                name="navigation-variant"
                size={30}
                color="#2196F3"
              />
              <Text style={styles.navigationTo}>Navigating to {destination}</Text>
            </View>

            {/* Current Direction */}
            <View style={styles.directionBox}>
              <Text style={styles.directionText}>
                {MOCK_DIRECTIONS[currentDirection] || 'Destination reached'}
              </Text>
            </View>

            {/* Distance & Time Info */}
            <View style={styles.infoRow}>
              <View style={styles.infoItem}>
                <MaterialCommunityIcons
                  name="map-marker-distance"
                  size={24}
                  color="#4CAF50"
                />
                <Text style={styles.infoValue}>2.4 km</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.infoItem}>
                <MaterialCommunityIcons
                  name="clock-outline"
                  size={24}
                  color="#FF9800"
                />
                <Text style={styles.infoValue}>9 min</Text>
              </View>
            </View>

            {/* Stop Button */}
            <TouchableOpacity
              style={styles.stopButton}
              onPress={stopNavigation}
              accessible={true}
              accessibilityLabel="Stop Navigation"
            >
              <MaterialCommunityIcons name="stop" size={24} color="#fff" />
              <Text style={styles.stopButtonText}>Stop Navigation</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Navigation Controls */}
        {!isNavigating && destination.trim() && (
          <TouchableOpacity
            style={styles.startButton}
            onPress={startNavigation}
            accessible={true}
            accessibilityLabel="Start Navigation"
            accessibilityHint={`Start navigation to ${destination}`}
          >
            <MaterialCommunityIcons name="play" size={30} color="#fff" />
            <Text style={styles.startButtonText}>Start Navigation</Text>
          </TouchableOpacity>
        )}

        {/* Current Status */}
        <View style={styles.statusBox}>
          <Text style={styles.statusLabel}>Status</Text>
          <Text style={styles.statusMessage}>{navigationMessage}</Text>
        </View>

        {/* Tips */}
        <View style={styles.tipsBox}>
          <Text style={styles.tipsTitle}>Navigation Tips</Text>
          <Text style={styles.tipsText}>
            • Listen carefully to directions{'\n'}
            • Keep your phone at ear level{'\n'}
            • Allow time for GPS to stabilize{'\n'}
            • Use WiFi for faster location lock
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
    color: '#2196F3',
    marginLeft: 15,
  },
  inputContainer: {
    marginBottom: 25,
  },
  label: {
    color: '#888',
    fontSize: 14,
    marginBottom: 8,
    fontWeight: '500',
  },
  input: {
    backgroundColor: '#1a1a1a',
    borderWidth: 2,
    borderColor: '#333',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    color: '#fff',
    height: 55,
  },
  quickLocationsContainer: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15,
  },
  locationButton: {
    backgroundColor: '#1a1a1a',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  locationInfo: {
    flex: 1,
  },
  locationName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  locationDistance: {
    color: '#888',
    fontSize: 13,
    marginTop: 5,
  },
  navigationStatusContainer: {
    backgroundColor: '#1a1a1a',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#2196F3',
  },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  navigationTo: {
    color: '#2196F3',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
    flex: 1,
  },
  directionBox: {
    backgroundColor: '#0a0a0a',
    padding: 15,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
    marginBottom: 20,
  },
  directionText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    lineHeight: 26,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: 20,
    paddingVertical: 15,
    backgroundColor: '#0a0a0a',
    borderRadius: 8,
  },
  infoItem: {
    alignItems: 'center',
    flex: 1,
  },
  infoValue: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 8,
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: '#333',
  },
  stopButton: {
    backgroundColor: '#FF5252',
    padding: 15,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stopButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  startButton: {
    backgroundColor: '#2196F3',
    padding: 18,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    elevation: 5,
  },
  startButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 15,
  },
  statusBox: {
    backgroundColor: '#1a1a1a',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
  },
  statusLabel: {
    color: '#888',
    fontSize: 12,
    marginBottom: 8,
  },
  statusMessage: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
  tipsBox: {
    backgroundColor: '#1a1a1a',
    padding: 15,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  tipsTitle: {
    color: '#4CAF50',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  tipsText: {
    color: '#ccc',
    fontSize: 13,
    lineHeight: 22,
  },
});
