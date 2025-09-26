import React from "react";
import { useGame } from "../contexts/GameContext";

export default function EndingScreen({ sceneKey }) {
  const { story, resetGame, game } = useGame();
  const scene = story[sceneKey];

  return (
    <div className="p-6 bg-slate-800 rounded-lg text-slate-100">
      <h2 className="text-2xl font-bold mb-4">The End</h2>
      <p className="mb-4">{scene?.text}</p>

      <div className="flex gap-3">
        <button
          className="px-4 py-2 rounded bg-emerald-500 hover:bg-emerald-600"
          onClick={() => resetGame()}
        >
          Play Again
        </button>

        <div className="ml-auto text-sm text-slate-300">
          <div>Saved: {game.lastSavedAt ? new Date(game.lastSavedAt).toLocaleString() : "—"}</div>
        </div>
      </div>
    </div>
  );
}
