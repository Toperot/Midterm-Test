import React from "react";
import { GameProvider, useGame } from "./contexts/GameContext";
import StartScreen from "./components/StartScreen";
import GameScreen from "./components/GameScreen";
import "./index.css"; // Tailwind

function InnerApp() {
  const { game } = useGame();
  // show StartScreen if not playing
  if (!game.isPlaying) {
    return <StartScreen />;
  }
  return <GameScreen />;
}

export default function App() {
  return (
    <GameProvider>
      <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 p-6">
        <div className="max-w-5xl mx-auto">
          <InnerApp />
        </div>
      </div>
    </GameProvider>
  );
}
