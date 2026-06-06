# 🌾 FarmAlert — Real-Time Weather Intelligence for Farmers

FarmAlert is a web application that helps farmers monitor live weather conditions across multiple farms and receive automatic alerts when rainfall is forecast to exceed safe thresholds for their crops.

Built with **React + Firebase + Open-Meteo API**.

![FarmAlert Dashboard](https://via.placeholder.com/900x500/eaf5ee/1a3a1a?text=FarmAlert+Dashboard)

---

## 🚀 Live Demo

> [https://farmalert.web.app](https://farmalert.web.app)

---

## ✨ Features

- 🔐 **Firebase Authentication** — Secure email/password login & registration
- 🌾 **Multi-Farm Management** — Register farms with crop type, area, GPS coordinates
- 🌦 **Live Weather Data** — Real-time conditions via Open-Meteo API (free, no key needed)
- 📅 **7-Day Forecast** — Daily high/low temps, rainfall probability per farm
- ⚠️ **Rain Threshold Alerts** — Automatic alerts when forecast exceeds your set mm threshold
- 🔔 **Browser Push Notifications** — Instant in-browser alerts
- 💾 **Firestore Database** — Farm data persists across sessions per user
- 📱 **Mobile Responsive** — Sidebar on desktop, bottom nav on mobile
- 🆓 **Free Weather API** — Powered by Open-Meteo, no API key required

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| Auth | Firebase Authentication |
| Database | Firebase Firestore |
| Weather API | Open-Meteo (free) |
| Hosting | Firebase Hosting |
| Styling | Inline CSS (zero dependencies) |

---

## 📦 Getting Started

### Prerequisites
- Node.js 18+
- A Firebase project ([console.firebase.google.com](https://console.firebase.google.com))

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/farmalert.git
cd farmalert
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up Firebase

Go to [Firebase Console](https://console.firebase.google.com) and:

1. Create a project named `farmalert`
2. Enable **Authentication → Email/Password**
3. Enable **Firestore Database** (start in test mode)
4. Register a **Web App** and copy the config

### 4. Configure environment variables

Create a `.env.local` file in the project root:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 5. Run locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## 🏗 Project Structure

---

## 🌍 Deployment (Firebase Hosting)

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialize hosting
firebase init hosting
# → Select your farmalert project
# → Public directory: dist
# → Single-page app: Yes

# Build & deploy
npm run build
firebase deploy
```

Your app will be live at `https://farmalert.web.app`

---

## 🔔 How Rain Alerts Work

1. Each farm has a **rain threshold in mm** set by the farmer
2. On every dashboard load, the app fetches a **7-day forecast** from Open-Meteo
3. If any day's expected rainfall **≥ threshold**, an alert is generated
4. Alerts are shown in the **Alerts screen** with severity levels:
   - 🚨 **High** — rainfall ≥ 2× threshold
   - ⚠️ **Medium** — rainfall ≥ 1.3× threshold
   - 🌧 **Low** — rainfall ≥ threshold
5. **Browser notifications** fire automatically when permission is granted

---

## 🗺 Sample Farms (Auto-seeded)

New users get 3 sample farms automatically:

| Farm | Location | Crop | Alert Threshold |
|------|----------|------|----------------|
| Kibera Maize Plot | Nairobi, Kenya | Maize | 20mm |


---

## 🤝 Contributing

Pull requests are welcome. For major changes, open an issue first.

1. Fork the repo
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m 'Add some feature'`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a Pull Request

---

## 📄 License

MIT License — feel free to use this project for learning or building on top of it.

---

## 👩‍🌾 Built by

Caroline Katumo — [@carolekatumo](https://github.com/carolekatumo)

> Built with ❤️ for farmers across Kenya and beyond.