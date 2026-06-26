# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.


# 🌐 Super App – Responsive Dashboard

A modern **React-based Super App Dashboard** that combines multiple widgets like Weather, News, Timer, Notes, and Movie browsing into a single responsive interface.

This project is fully redesigned for **mobile, tablet, and desktop responsiveness** with clean UI and optimized layouts.

---

## 🚀 Live Demo

👉 https://your-netlify-link.netlify.app

---

## 📸 Preview

### Desktop View
![Desktop](screenshots/desktop.png)

### Mobile View
![Mobile](screenshots/mobile.png)

---

## ✨ Features

- 👤 User Profile Dashboard
- 🌤️ Live Weather Widget (OpenWeather API)
- 📰 Auto-updating News Widget
- ⏱️ Countdown Timer Widget
- 📝 Notes App (LocalStorage based)
- 🎬 Movie Browsing Navigation
- 📱 Fully Responsive Design (Mobile + Tablet + Desktop)
- ⚡ Fast and Lightweight UI

---

## 🛠️ Tech Stack

### Frontend
- React.js
- React Router DOM
- JavaScript (ES6+)
- HTML5
- CSS3 (Flexbox + Media Queries)

### APIs Used
- OpenWeather API
- News API (or alternative news provider)

---

## 📂 Project Structure

```
src/
│
├── components/
│   ├── WeatherWidget.jsx
│   ├── NewsWidget.jsx
│   ├── TimerWidget.jsx
│   ├── NotesWidget.jsx
│
├── pages/
│   ├── Dashboard.jsx
│
├── store/
│   ├── useStore.js
│
├── services/
│   ├── apiServices.js
│
├── App.jsx
└── main.jsx
```

---

## ⚙️ Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/your-username/super-app-responsive.git
```

### 2. Move into project

```bash
cd super-app-responsive
```

### 3. Install dependencies

```bash
npm install
```

### 4. Setup environment variables

Create a `.env` file:

```env
VITE_OPENWEATHER_API_KEY=your_openweather_api_key
VITE_NEWS_API_KEY=your_news_api_key
```

---

## ▶️ Run the project

```bash
npm run dev
```

---

## 🏗️ Build for production

```bash
npm run build
```

---

## 🌍 Deployment

### Netlify
- Build command: `npm run build`
- Publish directory: `dist` (Vite) or `build` (CRA)

---

## 📱 Responsiveness

This project is fully optimized for:

- 📱 Mobile devices
- 📟 Tablets
- 💻 Laptops
- 🖥️ Large screens

---

## 🚧 Future Improvements

- Authentication system (Login/Register)
- Backend API integration
- Database support for notes & user data
- Dark mode toggle
- Favorites / Watchlist feature
- Improved news filtering

---

## 👨‍💻 Author

**Sai Teja**

- GitHub: https://github.com/your-username
- LinkedIn: https://linkedin.com/in/your-profile

---

## ⭐ Show your support

If you like this project, give it a ⭐ on GitHub!
