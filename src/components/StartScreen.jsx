import React, { useState } from "react";
import { useGame } from "../contexts/GameContext";

export default function StartScreen() {
  const { startGame, game, resetGame } = useGame();
  const [name, setName] = useState(game.name || "");

  return (
    <div className="max-w-2xl mx-auto p-6 bg-slate-800 text-slate-100 rounded-2xl shadow-lg">
      <h1 className="text-3xl font-bold mb-4">Aswang Hunter</h1>
      <p className="mb-4 text-slate-300">A text-based RPG inspired by Filipino folklore. Enter your name to begin.</p>

      <label className="block mb-2 text-sm">Player name</label>
      <input
        className="w-full mb-4 p-2 rounded bg-slate-700 border border-slate-600"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your name..."
      />

      <div className="flex gap-3">
        <button
          className="px-4 py-2 rounded bg-emerald-500 hover:bg-emerald-600"
          onClick={() => startGame(name || "Hunter")}
        >
          Start Game
        </button>

        <button
          className="px-4 py-2 rounded bg-slate-600 hover:bg-slate-500"
          onClick={() => resetGame()}
        >
          Reset Save
        </button>
      </div>

    </div>
  );
}
