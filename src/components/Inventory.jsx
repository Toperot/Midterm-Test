import React from "react";
import { useGame } from "../contexts/GameContext";

export default function Inventory() {
  const { game } = useGame();
  return (
    <div className="bg-slate-800 p-3 rounded">
      <div className="text-sm text-slate-300">Inventory</div>
      <div className="mt-2">
        {game.inventory.length === 0 ? (
          <div className="text-sm text-slate-400">You carry nothing.</div>
        ) : (
          <ul className="list-disc list-inside text-sm">
            {game.inventory.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
