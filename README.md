# Netfrix Prism: The Cinematic Content Engine

![Netfrix Prism Banner](https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=2070)

Netfrix Prism is a high-fidelity, database-driven content platform built with the **Prism Aura** design system. It features a cinematic theater-style player, holographic subscription controls, and a vibrant, vibrant UI powered by mesh gradients and glassmorphism.

## 💎 The "Prism Aura" Aesthetic

Prism Aura is a state-of-the-art design system focused on depth, light, and motion:
- **Obsidian Resonance**: Deep #000 backgrounds with radial cinematic glows.
- **Holographic Glass**: High-blur surfaces with 1px neon borders.
- **Mesh Gradients**: Vibrant Pink, Cyan, and Blue energy flows.
- **Cinematic Motion**: Fluid interactions powered by Framer Motion.

## 🚀 Tech Stack

### **Backend (FastAPI)**
- **Core**: FastAPI (Python 3.10+)
- **Database**: SQLAlchemy + SQLite
- **Security**: JWT-based Authentication with Bcrypt password hashing.
- **Architecture**: Clean Pydantic schemas and modular database models.

### **Frontend (Vite + React)**
- **Framework**: React 18
- **Styling**: Vanilla CSS (Custom Design System)
- **Animations**: Framer Motion
- **Navigation**: React Router DOM v6

## 📂 Project Structure

```bash
.
├── backend/            # FastAPI source code, models, and migrations
│   ├── auth.py         # Authentication logic
│   ├── models.py       # SQLAlchemy ORM models
│   ├── schemas.py      # Pydantic schemas
│   └── main.py         # API endpoints & server entry
├── frontend/           # React application (Vite template)
│   ├── src/
│   │   ├── pages/      # Dashboard, VideoPlayer, Login, Home
│   │   └── App.jsx     # Main routing & layout
│   └── public/         # Cinematic assets & AI thumbnails
└── scratch/            # Utility scripts for database seeding
```

## 🛠️ Getting Started

### **1. Prerequisites**
- Python 3.10+
- Node.js 18+
- npm or yarn

### **2. Backend Setup**
```bash
cd backend
python -m venv venv
source venv/Scripts/activate  # Windows
pip install -r requirements.txt
python main.py
```

### **3. Frontend Setup**
```bash
cd frontend
npm install
npm run dev
```

### **4. Seeding Content**
To populate the database with the initial 10 Spiderman and Bollywood cinematic archives:
```bash
python scratch/seed_db.py
```

## ✨ Key Features

- **Cinematic Vault**: YouTube-style content rails with dynamic category filtering.
- **Locked Archives**: 25px deep-blur thumbnail filters for premium content.
- **In-Player Checkout**: A holographic membership card interface that allows instant account upgrades within the player.
- **Theater Mode**: Edge-to-edge cinematic playback with custom glassmorphic controls and neon glow progress bars.
- **AI-Powered Assets**: Curated AI-generated thumbnails for a consistent premium look.

## 🛡️ License
Proprietary. All rights reserved.

---
*Built with ❤️ by the Netfrix Development Team.*
