/**
 * Navigation Engine for GPS and Turn-by-Turn Directions
 * Handles location tracking and route planning
 */

class NavigationEngine {
  constructor(options = {}) {
    this.currentLocation = null;
    this.destination = null;
    this.route = [];
    this.currentWaypoint = 0;
    this.isNavigating = false;
    this.updateInterval = options.updateInterval || 5000; // Update every 5 seconds
    this.proximityThreshold = options.proximityThreshold || 50; // meters
  }

  /**
   * Set destination coordinates
   */
  setDestination(lat, lon) {
    this.destination = { latitude: lat, longitude: lon };
    console.log('Destination set to:', this.destination);
  }

  /**
   * Set destination by name (would use Google Maps API)
   */
  async setDestinationByName(locationName) {
    try {
      // In real implementation:
      // const results = await fetch(`https://maps.googleapis.com/maps/api/geocode/json?address=${locationName}&key=YOUR_API_KEY`);
      // const data = await results.json();
      // this.destination = {
      //   latitude: data.results[0].geometry.location.lat,
      //   longitude: data.results[0].geometry.location.lng
      // };

      // Mock implementation
      const mockLocations = {
        'home': { latitude: 40.7128, longitude: -74.0060 },
        'grocery store': { latitude: 40.7138, longitude: -74.0070 },
        'hospital': { latitude: 40.7150, longitude: -74.0080 },
        'park': { latitude: 40.7180, longitude: -74.0100 },
        'library': { latitude: 40.7160, longitude: -74.0090 },
      };

      this.destination = mockLocations[locationName.toLowerCase()] || mockLocations['home'];
      return true;
    } catch (error) {
      console.error('Error setting destination:', error);
      return false;
    }
  }

  /**
   * Update current location
   */
  updateLocation(lat, lon) {
    this.currentLocation = {
      latitude: lat,
      longitude: lon,
      timestamp: new Date(),
    };
  }

  /**
   * Calculate distance between two coordinates (Haversine formula)
   */
  calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371000; // Earth's radius in meters
    const dLat = this.toRad(lat2 - lat1);
    const dLon = this.toRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRad(lat1)) *
        Math.cos(this.toRad(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // Distance in meters
  }

  toRad(deg) {
    return (deg * Math.PI) / 180;
  }

  /**
   * Calculate bearing between two points
   */
  calculateBearing(lat1, lon1, lat2, lon2) {
    const dLon = this.toRad(lon2 - lon1);
    const y = Math.sin(dLon) * Math.cos(this.toRad(lat2));
    const x =
      Math.cos(this.toRad(lat1)) * Math.sin(this.toRad(lat2)) -
      Math.sin(this.toRad(lat1)) * Math.cos(this.toRad(lat2)) * Math.cos(dLon);
    let bearing = Math.atan2(y, x);
    bearing = this.toDeg(bearing);
    return (bearing + 360) % 360; // Normalize to 0-360
  }

  toDeg(rad) {
    return (rad * 180) / Math.PI;
  }

  /**
   * Get bearing direction as text
   */
  getBearingDirection(bearing) {
    const directions = [
      'North',
      'North-Northeast',
      'Northeast',
      'East-Northeast',
      'East',
      'East-Southeast',
      'Southeast',
      'South-Southeast',
      'South',
      'South-Southwest',
      'Southwest',
      'West-Southwest',
      'West',
      'West-Northwest',
      'Northwest',
      'North-Northwest',
    ];
    const index = Math.round(bearing / 22.5) % 16;
    return directions[index];
  }

  /**
   * Start navigation
   */
  startNavigation() {
    if (!this.currentLocation || !this.destination) {
      console.error('Current location or destination not set');
      return false;
    }

    this.isNavigating = true;
    this.currentWaypoint = 0;
    
    // Mock route generation
    this.generateMockRoute();
    return true;
  }

  /**
   * Generate mock route (in real app, use Google Maps API)
   */
  generateMockRoute() {
    this.route = [
      { instruction: 'Head North on Main Street', distance: 100 },
      { instruction: 'In 100 meters, turn right on Oak Avenue', distance: 200 },
      { instruction: 'Continue for 200 meters on Oak Avenue', distance: 200 },
      { instruction: 'Turn left on Elm Street', distance: 150 },
      { instruction: 'Destination on your right', distance: 0 },
    ];
  }

  /**
   * Get next direction
   */
  getNextDirection() {
    if (this.currentWaypoint < this.route.length) {
      return this.route[this.currentWaypoint];
    }
    return null;
  }

  /**
   * Move to next waypoint
   */
  advanceWaypoint() {
    if (this.currentWaypoint < this.route.length - 1) {
      this.currentWaypoint++;
      return true;
    }
    this.isNavigating = false;
    return false;
  }

  /**
   * Get distance to destination
   */
  getDistanceToDestination() {
    if (!this.currentLocation || !this.destination) {
      return null;
    }

    const distance = this.calculateDistance(
      this.currentLocation.latitude,
      this.currentLocation.longitude,
      this.destination.latitude,
      this.destination.longitude
    );

    return Math.round(distance); // in meters
  }

  /**
   * Format distance for announcement
   */
  formatDistance(meters) {
    if (meters < 1000) {
      return `${meters} meters`;
    }
    return `${(meters / 1000).toFixed(1)} kilometers`;
  }

  /**
   * Get navigation status
   */
  getStatus() {
    return {
      isNavigating: this.isNavigating,
      currentWaypoint: this.currentWaypoint,
      totalWaypoints: this.route.length,
      distanceToDestination: this.getDistanceToDestination(),
      nextDirection: this.getNextDirection(),
    };
  }

  /**
   * Stop navigation
   */
  stopNavigation() {
    this.isNavigating = false;
    this.currentWaypoint = 0;
    this.route = [];
  }
}

export default NavigationEngine;
