# WeatherApp

A beautiful, sleek mobile weather application built with _React Native (Expo)_ and a custom _Node.js/Express_ backend.

---

## Project Structure

```text
WeatherApp/
├── backend/          # Node.js + Express API server (proxies OpenWeatherMap calls)
│   ├── server.js     # Main server logic and routes
│   ├── package.json
│   └── .env          # API keys and Configuration
│
└── mobile/           # React Native App (Expo)
    ├── App.js        # App entry point
    ├── app.json      # Expo configuration (App Name, Icons, Splash Screen)
    ├── src/          # Source code (components, screens, services, utils)
    └── assets/       # App icons and splash screens
```

---

## Setup Instructions

### 1. Get an API Key

Sign up for free at [OpenWeatherMap](https://openweathermap.org/api) and copy your API key.

### 2. Start the Backend

Open a terminal and run the following:

```bash
cd backend
npm install
```

Create or edit the `.env` file in the `backend/` folder and add your API key:

```env
OPENWEATHERMAP_API_KEY=your_api_key_here
PORT=3001
```

Start the backend server:

```bash
npm start
# Server runs on http://localhost:3001
```

### 3. Connect the Mobile App

Because physical mobile devices and simulators run on different network interfaces, you must configure the mobile app to hit your computer's **Local Network IP Address** (e.g., `192.168.x.x` or `172.20.x.x`).

1. **Find your computer's local Wi-Fi IP address.**
   - **Method 1 (Easiest):** Run `npx expo start` in the `mobile` terminal. Look for a line like `› Metro waiting on exp://192.168.x.x:8081`. The `192.168.x.x` is your IP address.
   - **Method 2 (Mac Terminal):** Open a terminal and run `ipconfig getifaddr en0`.
   - **Method 3 (Mac Settings):** Go to **System Settings > Wi-Fi > Details** to find your IP Address.

   _(Note: Every time you connect to a new Wi-Fi network or a Mobile Hotspot, your IP address will change. You must update the config below to match the new one!)_

2. Open `mobile/src/config.js` and update `BACKEND_URL`:
   ```javascript
   export const BACKEND_URL = "http://YOUR.LOCAL.IP.ADDRESS:3001";
   ```
   _(Ensure both your computer and your phone are connected to the exact same Wi-Fi network!)_

### 4. Start the Mobile App

Open a new terminal and run:

```bash
cd mobile
npm install
npx expo start -c
```

- Download the **Expo Go** app on your iOS or Android device.
- Scan the QR code in the terminal to open the app on your phone.

---

## Features

- **Auto-Detection:** Automatically fetches local weather based on your device GPS.
- **City Search:** Search globally for any city with autocomplete networking.
- **Comprehensive Stats:** Current temperature, feels-like, humidity, wind speed, visibility, and pressure.
- **Hourly Forecast:** Beautiful scrollable forecast for the upcoming 24 hours.
- **5-Day Forecast:** Detailed daily forecast with visual minimum/maximum temperature range bars.
- **Sunrise/Sunset Tracking:** Accurately calculated sunrise and sunset times specific to the searched city's timezone.
- **Dynamic UI:** Smooth linear gradients and icons that change dynamically based on the target city's current weather conditions (e.g., sunny, rainy, night).
- **Custom Icons:** Clean, minimalist app icon and splash screens.

---

## Tech Stack

- **Frontend:** React Native, Expo, React Native Safe Area Context
- **Icons & Styling:** Expo Vector Icons (`Ionicons`, `MaterialCommunityIcons`), Expo Linear Gradient
- **Backend:** Node.js, Express, node-fetch, CORS
- **APIs:** OpenWeatherMap API (Current Weather, 5-Day Forecast, Geo Search)
