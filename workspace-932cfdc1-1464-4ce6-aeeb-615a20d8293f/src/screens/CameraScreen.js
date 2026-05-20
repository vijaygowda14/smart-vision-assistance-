import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  Dimensions,
} from 'react-native';
import { Camera } from 'expo-camera';
import * as Speech from 'expo-speech';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

// Mock object detection data (in real app, this would use TensorFlow Lite)
const MOCK_OBJECTS = [
  { name: 'Person', confidence: 0.95, location: 'center' },
  { name: 'Chair', confidence: 0.87, location: 'left' },
  { name: 'Door', confidence: 0.92, location: 'right' },
  { name: 'Table', confidence: 0.85, location: 'center' },
  { name: 'Window', confidence: 0.80, location: 'right-top' },
  { name: 'Stairs', confidence: 0.90, location: 'ahead' },
  { name: 'Car', confidence: 0.93, location: 'left' },
  { name: 'Tree', confidence: 0.88, location: 'right' },
];

export default function CameraScreen() {
  const [cameraPermission, setCameraPermission] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [detectedObjects, setDetectedObjects] = useState([]);
  const [scanMessage, setScanMessage] = useState('Initializing camera...');
  const cameraRef = useRef(null);
  const scanIntervalRef = useRef(null);

  useEffect(() => {
    requestCameraPermission();
    return () => {
      if (scanIntervalRef.current) {
        clearInterval(scanIntervalRef.current);
      }
    };
  }, []);

  const requestCameraPermission = async () => {
    const { status } = await Camera.requestCameraPermissionsAsync();
    setCameraPermission(status === 'granted');
    if (status !== 'granted') {
      Alert.alert(
        'Camera Permission Required',
        'Please enable camera access to use object detection.'
      );
      setScanMessage('Camera permission denied');
    } else {
      setScanMessage('Camera ready. Tap Start Scanning to begin');
      speakText('Camera is ready. Tap start scanning to begin detecting objects.');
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

  const startScanning = async () => {
    setIsScanning(true);
    setScanMessage('Scanning started. Detecting objects...');
    speakText('Scanning started. Detecting objects around you.');

    // Simulate object detection every 2 seconds
    scanIntervalRef.current = setInterval(async () => {
      // Get random objects to simulate detection
      const randomObjects = MOCK_OBJECTS.sort(() => Math.random() - 0.5).slice(0, 3);
      setDetectedObjects(randomObjects);

      // Build announcement message
      let announcement = 'I detected: ';
      randomObjects.forEach((obj, index) => {
        if (index > 0) announcement += ', ';
        announcement += `${obj.name} on your ${obj.location}`;
      });

      // Speak the detection
      speakText(announcement);
    }, 3000); // Scan every 3 seconds
  };

  const stopScanning = () => {
    setIsScanning(false);
    if (scanIntervalRef.current) {
      clearInterval(scanIntervalRef.current);
    }
    setScanMessage('Scanning stopped');
    speakText('Scanning stopped');
    setDetectedObjects([]);
  };

  if (cameraPermission === null) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerContainer}>
          <Text style={styles.loadingText}>Requesting camera permission...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!cameraPermission) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerContainer}>
          <MaterialCommunityIcons name="camera-off" size={60} color="#FF5252" />
          <Text style={styles.errorText}>Camera access denied</Text>
          <Text style={styles.errorSubtext}>Please enable camera in settings</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Camera View */}
      <View style={styles.cameraContainer}>
        <Camera
          ref={cameraRef}
          style={styles.camera}
          type={Camera.Constants.Type.back}
          ratio="16:9"
        >
          {isScanning && (
            <View style={styles.scanOverlay}>
              <View style={styles.scanFrame} />
              <Text style={styles.scanIndicator}>● Scanning</Text>
            </View>
          )}
        </Camera>
      </View>

      {/* Status Display */}
      <View style={styles.statusContainer}>
        <Text style={styles.statusLabel}>Status</Text>
        <Text style={styles.statusText}>{scanMessage}</Text>
      </View>

      {/* Detected Objects List */}
      {detectedObjects.length > 0 && (
        <View style={styles.detectionsContainer}>
          <Text style={styles.detectionsTitle}>Detected Objects</Text>
          {detectedObjects.map((obj, index) => (
            <View key={index} style={styles.detectionItem}>
              <MaterialCommunityIcons
                name="check-circle"
                size={24}
                color="#4CAF50"
              />
              <View style={styles.detectionInfo}>
                <Text style={styles.detectionName}>{obj.name}</Text>
                <Text style={styles.detectionLocation}>
                  {obj.location} • {Math.round(obj.confidence * 100)}%
                </Text>
              </View>
            </View>
          ))}
        </View>
      )}

      {/* Control Buttons */}
      <View style={styles.controlsContainer}>
        {!isScanning ? (
          <TouchableOpacity
            style={[styles.controlButton, styles.startButton]}
            onPress={startScanning}
            accessible={true}
            accessibilityLabel="Start Scanning"
            accessibilityHint="Begins object detection"
          >
            <MaterialCommunityIcons name="play" size={40} color="#fff" />
            <Text style={styles.buttonLabel}>Start Scanning</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.controlButton, styles.stopButton]}
            onPress={stopScanning}
            accessible={true}
            accessibilityLabel="Stop Scanning"
            accessibilityHint="Stops object detection"
          >
            <MaterialCommunityIcons name="stop" size={40} color="#fff" />
            <Text style={styles.buttonLabel}>Stop Scanning</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Info Text */}
      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          {isScanning
            ? 'Listening for objects around you...'
            : 'Tap Start to begin object detection'}
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#fff',
    fontSize: 18,
    marginTop: 10,
  },
  errorText: {
    color: '#FF5252',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 10,
  },
  errorSubtext: {
    color: '#888',
    fontSize: 14,
    marginTop: 5,
  },
  cameraContainer: {
    height: height * 0.35,
    backgroundColor: '#000',
    borderBottomWidth: 2,
    borderBottomColor: '#333',
  },
  camera: {
    flex: 1,
  },
  scanOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  scanFrame: {
    width: 200,
    height: 200,
    borderWidth: 3,
    borderColor: '#4CAF50',
    borderRadius: 20,
  },
  scanIndicator: {
    color: '#4CAF50',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
  },
  statusContainer: {
    backgroundColor: '#1a1a1a',
    padding: 15,
    marginHorizontal: 15,
    marginVertical: 15,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  statusLabel: {
    color: '#888',
    fontSize: 12,
    marginBottom: 5,
  },
  statusText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
  detectionsContainer: {
    backgroundColor: '#1a1a1a',
    marginHorizontal: 15,
    marginBottom: 15,
    borderRadius: 10,
    padding: 15,
    maxHeight: height * 0.2,
  },
  detectionsTitle: {
    color: '#4CAF50',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  detectionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  detectionInfo: {
    marginLeft: 15,
    flex: 1,
  },
  detectionName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  detectionLocation: {
    color: '#888',
    fontSize: 12,
    marginTop: 3,
  },
  controlsContainer: {
    paddingHorizontal: 15,
    paddingBottom: 15,
  },
  controlButton: {
    height: 80,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    elevation: 5,
  },
  startButton: {
    backgroundColor: '#4CAF50',
  },
  stopButton: {
    backgroundColor: '#FF5252',
  },
  buttonLabel: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 15,
  },
  infoBox: {
    backgroundColor: '#1a1a1a',
    marginHorizontal: 15,
    marginBottom: 15,
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#FF9800',
  },
  infoText: {
    color: '#ccc',
    fontSize: 13,
    fontStyle: 'italic',
  },
});
