import * as Speech from 'expo-speech';
import * as Vibration from 'expo-haptics';

/**
 * Audio Engine for Smart Vision
 * Handles all text-to-speech and audio alerts
 */

class AudioEngine {
  constructor(options = {}) {
    this.voiceEnabled = options.voiceEnabled !== false;
    this.speechRate = options.speechRate || 0.9;
    this.speechPitch = options.speechPitch || 1;
    this.hapticEnabled = options.hapticEnabled !== false;
    this.isCurrentlySpeaking = false;
  }

  /**
   * Speak text with current settings
   */
  async speak(text, options = {}) {
    if (!this.voiceEnabled) return;

    try {
      // Stop any currently speaking audio
      if (this.isCurrentlySpeaking) {
        await this.stop();
      }

      this.isCurrentlySpeaking = true;

      await Speech.speak(text, {
        language: options.language || 'en-US',
        pitch: options.pitch || this.speechPitch,
        rate: options.rate || this.speechRate,
        onDone: () => {
          this.isCurrentlySpeaking = false;
        },
        onError: (error) => {
          console.error('Speech error:', error);
          this.isCurrentlySpeaking = false;
        },
      });
    } catch (error) {
      console.error('Speak error:', error);
      this.isCurrentlySpeaking = false;
    }
  }

  /**
   * Stop speaking
   */
  async stop() {
    try {
      await Speech.stop();
      this.isCurrentlySpeaking = false;
    } catch (error) {
      console.error('Stop speaking error:', error);
    }
  }

  /**
   * Speak object detection result
   */
  async announceObject(objectName, location, confidence) {
    const text = `${objectName} detected on your ${location}`;
    await this.speak(text);
    
    if (this.hapticEnabled) {
      this.triggerHaptic('detection');
    }
  }

  /**
   * Announce navigation direction
   */
  async announceDirection(direction, distance = null) {
    let text = direction;
    if (distance) {
      text = `In ${distance} meters, ${direction}`;
    }
    
    await this.speak(text);
    
    if (this.hapticEnabled) {
      this.triggerHaptic('navigation');
    }
  }

  /**
   * Announce alert (critical information)
   */
  async announceAlert(message) {
    await this.speak(message);
    
    if (this.hapticEnabled) {
      this.triggerHaptic('alert');
    }
  }

  /**
   * Trigger haptic feedback
   */
  triggerHaptic(type = 'light') {
    if (!this.hapticEnabled) return;

    try {
      switch (type) {
        case 'light':
          Vibration.notificationAsync(Vibration.NotificationFeedbackType.Light);
          break;
        case 'medium':
          Vibration.notificationAsync(Vibration.NotificationFeedbackType.Medium);
          break;
        case 'heavy':
          Vibration.notificationAsync(Vibration.NotificationFeedbackType.Heavy);
          break;
        case 'detection':
          Vibration.impactAsync(Vibration.ImpactFeedbackStyle.Light);
          break;
        case 'navigation':
          Vibration.impactAsync(Vibration.ImpactFeedbackStyle.Medium);
          break;
        case 'alert':
          Vibration.impactAsync(Vibration.ImpactFeedbackStyle.Heavy);
          break;
        default:
          Vibration.notificationAsync(Vibration.NotificationFeedbackType.Light);
      }
    } catch (error) {
      console.error('Haptic error:', error);
    }
  }

  /**
   * Update settings
   */
  updateSettings(options) {
    if (options.voiceEnabled !== undefined) this.voiceEnabled = options.voiceEnabled;
    if (options.speechRate !== undefined) this.speechRate = options.speechRate;
    if (options.speechPitch !== undefined) this.speechPitch = options.speechPitch;
    if (options.hapticEnabled !== undefined) this.hapticEnabled = options.hapticEnabled;
  }

  /**
   * Get settings
   */
  getSettings() {
    return {
      voiceEnabled: this.voiceEnabled,
      speechRate: this.speechRate,
      speechPitch: this.speechPitch,
      hapticEnabled: this.hapticEnabled,
    };
  }
}

export default AudioEngine;
