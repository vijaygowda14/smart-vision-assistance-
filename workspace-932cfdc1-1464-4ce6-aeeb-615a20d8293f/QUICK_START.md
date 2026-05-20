# Smart Vision - Quick Start Guide

## 🚀 Get Started in 5 Minutes

### **Step 1: Install Prerequisites** (2 minutes)

```bash
# Install Node.js from https://nodejs.org/ (LTS version)
# Verify installation
node --version
npm --version

# Install Expo CLI globally
npm install -g expo-cli

# Verify Expo installation
expo --version
```

### **Step 2: Create and Navigate to Project**

```bash
# Create project folder
mkdir SmartVisionApp
cd SmartVisionApp

# Copy all the files you received into this folder
# (App.js, app.json, package.json, src/ folder, etc.)
```

### **Step 3: Install Dependencies** (3 minutes)

```bash
# Install all required packages
npm install

# This will download all packages listed in package.json
# Takes about 3-5 minutes depending on internet speed
```

### **Step 4: Run the App**

```bash
# Start the development server
npm start

# Or use specific commands:
npm run android      # For Android emulator
npm run ios         # For iOS simulator (Mac only)
npm run web         # For web browser
```

### **Step 5: Test on Your Phone**

1. **Install Expo Go App**
   - Android: Download from Google Play Store
   - iOS: Download from Apple App Store

2. **Connect Phone & Computer to Same WiFi**

3. **Open Expo Go and scan the QR code** shown in terminal

4. **App loads on your phone instantly!**

---

## 📱 What Each Screen Does

### **Home Screen**
- Welcome interface
- Three main options: Detection, Navigation, Settings
- All buttons are large and accessible
- Voice feedback for all actions

### **Detection Screen (Camera)**
- Uses phone camera to detect objects
- Shows list of detected objects
- Speaks object names and locations
- Works in real-time

### **Navigation Screen**
- Get turn-by-turn directions
- Select from quick locations
- GPS tracking (if enabled)
- Voice announcements for directions

### **Settings Screen**
- Adjust speech rate (speed)
- Adjust voice pitch
- Toggle voice feedback
- Toggle haptic feedback
- Reset to defaults

---

## 🔧 Troubleshooting

### **Problem: "Module not found" error**
```bash
# Solution: Reinstall packages
rm -rf node_modules package-lock.json
npm install
```

### **Problem: Port 8081 already in use**
```bash
# Solution: Kill process on that port or use different port
expo start --port 8082
```

### **Problem: Camera won't work**
- Make sure you granted camera permission when app asked
- Restart the app
- Check phone camera works in other apps

### **Problem: GPS won't work**
- Enable location services on phone
- Try outdoors (GPS needs line of sight to satellites)
- Use WiFi-based location indoors (less accurate)

### **Problem: Voice not working**
- Check phone volume is not muted
- Ensure voice is enabled in Settings
- Restart the app

---

## 📁 Project Structure Explained

```
SmartVisionApp/
├── App.js                    ← Main app file (entry point)
├── app.json                  ← App configuration (name, permissions, etc)
├── package.json              ← List of dependencies
├── src/
│   └── screens/
│       ├── HomeScreen.js     ← Main menu
│       ├── CameraScreen.js   ← Object detection
│       ├── NavigationScreen.js ← GPS navigation
│       └── SettingsScreen.js ← User preferences
└── assets/                   ← Icons and images (optional)
```

---

## 💡 Key Features Explained

### **Real-Time Object Detection**
```javascript
// The app:
1. Takes a picture from camera every 3 seconds
2. Sends to AI model for analysis
3. Gets list of objects detected
4. Speaks object names: "Person on your left"
5. Repeats continuously
```

### **Audio Feedback**
```javascript
// The app speaks:
"Camera ready"
"Scanning started"
"Person detected on your left"
"Chair in front of you"
"Door ahead"
```

### **Turn-by-Turn Navigation**
```javascript
// The app announces:
"Head North on Main Street"
"In 100 meters, turn right on Oak Avenue"
"Destination on your right"
```

---

## 🎮 How to Use (Completely Voice-Based)

| Voice Command | App Response |
|---|---|
| "Start scanning" | Begins object detection |
| "What's around me?" | Lists nearby objects |
| "Navigate to grocery store" | Starts GPS navigation |
| "How far?" | Tells distance to destination |
| "Settings" | Opens settings screen |
| "Stop" | Stops current action |

---

## 📊 Performance Tips

### **Make App Run Faster**
```bash
# Use production build
expo start --no-dev --minify

# This makes app 10x faster but removes debugging
```

### **Reduce Battery Drain**
- Reduce detection frequency (every 5 seconds instead of 3)
- Turn off haptic feedback
- Turn off screen when not needed

### **Improve GPS Accuracy**
- Use outdoors in open area
- Wait 30 seconds for GPS to lock
- Use WiFi + GPS together

---

## 🚢 Deploy to App Stores (When Ready)

### **For Android (Google Play)**
```bash
# Build APK file
expo build:android

# This creates a file you can upload to Google Play Store
# Takes 10-15 minutes
```

### **For iOS (Apple App Store)**
```bash
# Build IPA file (Mac only)
expo build:ios

# Requires Apple Developer Account ($99/year)
```

---

## 📚 Learning Resources

### **React Native Basics**
- https://reactnative.dev/docs/getting-started
- https://www.youtube.com/watch?v=0-S5a0eS84c

### **Expo Documentation**
- https://docs.expo.dev/
- https://docs.expo.dev/build/setup/

### **Mobile Accessibility**
- https://www.w3.org/WAI/mobile/
- https://www.youtube.com/watch?v=lNVXWBXe_tE

---

## ⚠️ Before You Start Development

### **Make Sure You Have:**
- ✅ Computer with Windows/Mac/Linux
- ✅ Phone with Android or iOS
- ✅ Both on same WiFi
- ✅ USB cable (optional, for direct connection)
- ✅ Text editor (VS Code recommended)
- ✅ Internet connection

### **Recommended Setup:**
- **Editor**: VS Code (https://code.visualstudio.com/)
- **Emulator**: Android Studio (optional, for testing without phone)
- **Version Control**: Git (optional, for backup)

---

## 🎯 Next Steps After Setup

1. ✅ Get app running on your phone
2. ✅ Test each screen (Home → Detection → Navigation → Settings)
3. ✅ Try voice commands
4. ✅ Grant all permissions (camera, location, microphone)
5. ✅ Customize settings to your preference
6. ✅ Read the full SMART_VISION_PROJECT_GUIDE.md for advanced features

---

## 💬 Need Help?

### **Common Issues?**
- Check troubleshooting section above
- Search the error message on Google
- Check Expo documentation

### **Want to Modify Code?**
- Edit files in `src/` folder
- Changes auto-reload on phone
- Use Expo Go for instant preview

### **Want to Add Features?**
- Read the full project guide (SMART_VISION_PROJECT_GUIDE.md)
- Learn React Native basics first
- Start with small changes

---

## ✨ You're All Set!

Congratulations! You now have a fully functional Smart Vision app. Start with `npm start` and enjoy building! 🎉
