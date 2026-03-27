# AI Market Video Engine 🚀



*Transforming real-time market data into viral, visually rich videos for India's 14+ crore retail investors.*

---

## 📖 Overview

The **AI Market Video Engine** is a modern, high-performance web application designed to bridge the gap between complex financial data and digestible, engaging content. Built with Vite, React, and striking Vanilla CSS, it automatically synthesizes live stock market movements into auto-generated short-form videos (30–90 seconds) with **zero human editing required**.

This project serves as a pitch-ready MVP, demonstrating the core UX/UI flow and the simulated video generation pipeline.

## ✨ Features

- **Dark Mode & Glassmorphism UI:** A sleek, premium dashboard featuring tailored HSL gradients and modern typography.
- **Dynamic Data Visualization:** Animated market trend cards that provide instant insights into indexes like NIFTY 50 and top stocks like RELIANCE.
- **AI Processing Pipeline Simulation:** An engaging stepper UI that visually communicates the heavy lifting (Data Fetching ➔ Scripting ➔ Voice Synthesis ➔ Video Rendering).
- **Simulated Reel Player:** A responsive, TikTok/Reels-style vertical video player built entirely in CSS/JS. It features scrolling financial charts, an animated AI voice waveform, and interactive social metrics.

## 🛠 Tech Stack

- **Framework:** [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling:** Vanilla CSS (CSS Variables, Flexbox/Grid, custom Keyframe animations)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Niharika335/ai-market-video-engine.git
   cd ai-market-video-engine
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173` (or the port specified in your terminal).

## 📂 Project Structure

```text
ai-market-video-engine/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable React components
│   │   ├── Dashboard.jsx   # Main market overview
│   │   ├── GenerationProgress.jsx # AI processing animation
│   │   ├── Header.jsx      # Global navigation
│   │   └── ReelPlayer.jsx  # Vertical video simulation
│   ├── index.css           # Global styles and CSS variables
│   ├── App.jsx             # Main application layout and state logic
│   └── main.jsx            # React entry point
├── index.html
├── vite.config.js          # Vite configuration
└── package.json            # Project metadata and dependencies
```

## 🎯 The Vision

Retail investors often lack actionable insights and rely on reactive decisions. Reading through dense charts and lengthy articles is time-consuming. 

The **AI Market Video Engine** immediately contextualizes what's happening in the market into the format modern internet users consume best: vertical short-form video. 

---
*Built for the future of fintech in India.*
