# New Year 2026 Celebration App 🎉

A beautiful, interactive New Year celebration website with stunning animations and effects.

## Features
- 🎆 Animated fireworks display
- ⏱️ Countdown timer to New Year 2026
- 🎊 Interactive confetti effects (click anywhere!)
- ✨ Virtual sparklers
- 🎨 3D animated text with Three.js
- 📜 Smooth scrolling sections with Framer Motion
- 🎵 Music player component
- 📱 Fully responsive design

## Tech Stack
- **Frontend**: React 18
- **Animations**: Framer Motion
- **3D Graphics**: Three.js (@react-three/fiber, @react-three/drei)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

## Running the App

### Install Dependencies
```bash
cd frontend
yarn install
```

### Start Development Server
```bash
sudo supervisorctl start frontend
```

### Stop Server
```bash
sudo supervisorctl stop frontend
```

### Check Status
```bash
sudo supervisorctl status
```

## Access
- Local: http://localhost:3000
- The app runs on port 3000

## Project Structure
```
/app/
├── frontend/           # React application
│   ├── src/
│   │   ├── components/ # Reusable components
│   │   ├── pages/      # Page components
│   │   ├── styles/     # CSS files
│   │   └── App.js      # Main app component
│   └── package.json
└── README.md
```

## Note
This is a frontend-only application. No backend or database required!
