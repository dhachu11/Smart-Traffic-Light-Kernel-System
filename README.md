# 🚦 Smart Traffic Simulation Dashboard

A visual, interactive traffic intersection simulator built with **React**, **Vite**, and **Tailwind CSS**.
This project demonstrates system thinking, state management, and algorithmic logic in a frontend application.

![Traffic Simulation Demo](https://via.placeholder.com/800x400?text=Traffic+Simulation+Preview)

## 🌟 Features

### 1️⃣ Realistic Traffic Simulation
- **4-Way Intersection**: Visual representation of North, South, East, and West roads.
- **Traffic Lights**: Fully functional Red/Yellow/Green signal cycles.
- **Moving Vehicles**: Cars animate across the intersection based on signal rules.

### 2️⃣ Multiple Control Modes
- **Normal Mode (Fixed)**: Traditional traffic signals with fixed timing cycles.
- **Smart Mode (AI)**: (Demo) Dynamic timing that adjusts based on traffic density.
- **Emergency Override**: specialized handling for Ambulances.

### 3️⃣ Ambulance Priority System 🚑
- **Instant Detection**: When an ambulance is spawned, the system detects it immediately.
- **Signal Override**: All other signals turn RED. The ambulance lane turns GREEN.
- **Auto-Recovery**: Once the ambulance passes, normal operation resumes.

## 🛠️ Tech Stack

- **Frontend**: React.js (Vite)
- **Styling**: Tailwind CSS
- **State Management**: React Hooks (useSimulation)
- **Animation**: CSS Transitions + RequestAnimationFrame

## 🚀 How to Run

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Start Development Server**
    ```bash
    npm run dev
    ```

3.  **Open in Browser**
    Visit `http://localhost:5173`

## 🧪 How to Test

- **Add Cars**: Use the control panel to add cars to specific lanes.
- **Trigger Ambulance**: Click the "🚑 EMERGENCY" button to test the priority logic.
- **Check Analytics**: Watch the car count and mode indicator update in real-time.

## 📁 Project Structure

```
src/
├── components/      # UI Components (TrafficLight, Road, Car)
├── hooks/           # Simulation Logic (useSimulation)
├── logic/           # Rules & Constants
├── pages/           # Main Page Layout
└── App.jsx          # Entry Point
```

---
*Built for Portfolio Showcase*
