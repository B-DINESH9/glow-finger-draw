# ✨ Glow Finger Draw

**Draw glowing neon letters in the air using just your hand — no touch, no mouse, just gesture magic.**

> A real-time hand-tracking web app powered by **MediaPipe Hands AI** and built with **React + TypeScript + Vite**.

🔗 **Live Demo:** [https://b-dinesh9.github.io/glow-finger-draw/](https://b-dinesh9.github.io/glow-finger-draw/)

---

## 🎥 How It Works

The app uses your webcam to detect your hand in real time. Different hand gestures trigger different actions:

| Gesture | Action |
|---------|--------|
| ☝️ **Index finger up** (others down) | **Draw** — traces a glowing neon line at your fingertip |
| ✌️ **Index + middle up** | **Pause** — stops drawing without erasing |
| 🖐️ **All fingers open** | **Clear** — erases the entire canvas |
| 👆 **Pointer mode** | **Pointer** — shows a glowing cursor without drawing |

---

## ✨ Features

- 🎨 **Neon Glow Drawing** — Beautiful glowing strokes with customizable colors and glow intensity
- 🖐️ **Real-Time Hand Tracking** — MediaPipe Hands AI detects 21 hand landmarks at 30+ FPS
- 🎯 **Gesture Recognition** — Draw, erase, pause, and clear using natural hand gestures
- 🌈 **Color Picker** — Choose from a curated palette of vibrant neon colors
- 📏 **Adjustable Brush Size** — Slider to control stroke thickness
- 💡 **Glow Intensity Control** — Fine-tune the neon glow effect
- 🧹 **Eraser Mode** — Erase specific parts of your drawing
- 👆 **Pointer Mode** — Preview cursor position without drawing
- 🦴 **Hand Skeleton Overlay** — Cyan wireframe + purple nodes showing AI tracking in real time
- 💾 **Save to PNG** — Download your artwork as a transparent PNG image
- 📱 **Responsive Design** — Works on any screen size
- 🎭 **Smooth Drawing Engine** — Anti-jitter algorithm for silky smooth strokes

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| [React 19](https://react.dev/) | UI framework |
| [TypeScript](https://www.typescriptlang.org/) | Type-safe development |
| [Vite](https://vite.dev/) | Lightning-fast build tool |
| [MediaPipe Hands](https://mediapipe.dev/) | Real-time hand tracking AI |
| [Tailwind CSS 4](https://tailwindcss.com/) | Utility-first styling |
| [Framer Motion](https://www.framer.com/motion/) | Smooth UI animations |
| [Lucide React](https://lucide.dev/) | Beautiful icons |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v20 or higher)
- A webcam

### Installation

```bash
# Clone the repository
git clone https://github.com/B-DINESH9/glow-finger-draw.git
cd glow-finger-draw

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser, allow camera access, and start drawing!

### Build for Production

```bash
npm run build
```

### Deploy to GitHub Pages

```bash
npm run deploy
```

---

## 📁 Project Structure

```
glow-finger-draw/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── ColorPicker.tsx      # Neon color palette selector
│   │   ├── ControlsPanel.tsx    # Main floating control panel
│   │   └── ModeSelector.tsx     # Draw / Erase / Pointer mode toggle
│   ├── hooks/
│   │   ├── useHandTracking.ts   # MediaPipe hand detection hook
│   │   └── useSmoothDrawing.ts  # Canvas drawing engine with anti-jitter
│   ├── utils/
│   │   ├── canvasUtils.ts       # Canvas helper functions
│   │   └── gestureDetection.ts  # Hand gesture recognition logic
│   ├── App.tsx                  # Main application component
│   ├── main.tsx                 # Entry point
│   └── index.css                # Global styles
├── index.html
├── vite.config.ts
├── tsconfig.json
└── package.json
```

---

## 🎮 Usage Guide

1. **Click "Start Camera"** to activate your webcam
2. **Raise your index finger** (keep other fingers curled) to start drawing
3. Use the **control panel** (bottom-right) to:
   - Switch between **Draw**, **Erase**, and **Pointer** modes
   - Pick a **color** from the neon palette
   - Adjust **brush size** and **glow intensity**
   - Toggle the **hand skeleton** overlay on/off
4. **Open your palm** (all fingers up) to pause/clear
5. Click **Save** to download your creation as a PNG

---

## 🧠 How the AI Works

The app uses **Google's MediaPipe Hands** machine learning model to:

1. **Detect** your hand in the webcam feed in real time
2. **Track 21 landmarks** (finger joints, palm, wrist) per hand
3. **Recognize gestures** by analyzing the relative positions of fingertip and joint landmarks
4. **Map fingertip coordinates** to canvas pixels for smooth, accurate drawing

The gesture detection algorithm checks if each finger is "up" by comparing the Y-coordinate of the fingertip to its corresponding PIP joint — if the tip is above the joint, the finger is raised.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙌 Author

**Dinesh B** — [@B-DINESH9](https://github.com/B-DINESH9)

---

<p align="center">
  <i>Built with ❤️ and AI-powered hand tracking</i>
</p>
