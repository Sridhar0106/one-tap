# SafeGuard Pro - SOS & Geo-Fencing Safety App

A production-ready real-time emergency safety web application designed for women and elderly users. Features live tracking, geo-fencing, and a 3-stage escalation SOS system.

## 🚀 Features

- **Escalation-Based Emergency System**:
  - **Stage 1**: Family Alert (Immediate)
  - **Stage 2**: Doctor Alert (If no response in 60s)
  - **Stage 3**: Ambulance (Auto-dial 108 after another 60s)
- **Live Location Tracking**: Real-time GPS tracking synced with Firebase.
- **Geo-Fencing**: Define safe zones and get notified upon exit.
- **Guardian Dashboard**: Dedicated view for family members to monitor wards.
- **Premium UI**: Modern, glassmorphism-inspired interface with responsive design.

## 🛠️ Tech Stack

- **Frontend**: React (Vite), Tailwind CSS
- **Routing**: React Router DOM
- **Maps**: Leaflet / React-Leaflet (OpenStreetMap)
- **Backend/BaaS**: Firebase (Auth, Realtime Database)
- **Icons**: Lucide React

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd one-tap
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Firebase**
   - Create a project in [Firebase Console](https://console.firebase.google.com/).
   - Enable **Authentication** (Phone Provider).
   - Enable **Realtime Database**.
   - Copy your firebase config keys.
   - Update `src/firebase.js` with your keys.

4. **Run Locally**
   ```bash
   npm run dev
   ```

## 📱 Usage

1. **Login**: Use a phone number to log in (Test numbers can be set up in Firebase Auth).
2. **Dashboard**: 
   - View your location.
   - Click **SOS** to trigger the emergency sequence.
   - Monitor the countdown and escalation stages.
3. **Guardian View**:
   - Navigate to `/guardian` (or login as a guardian account).
   - View the live location and status of the user.

## 🔒 Security

- Firebase Security Rules should be configured to allow `write` access to location only for the authenticated user and `read` access only for authorized guardians.

## 📄 License

MIT
