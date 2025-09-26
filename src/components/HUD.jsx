import React from "react";
import { useGame } from "../contexts/GameContext";

export default function HUD() {
  const { game, setGame } = useGame();
  const { hp, name, inventory } = game;

  return (
    <div className="flex items-center justify-between bg-slate-900 p-3 rounded-lg mb-4 text-slate-100">
      <div>
        <div className="text-sm text-slate-300">Player</div>
        <div className="font-semibold">{name || "Hunter"}</div>
      </div>

      <div className="text-center">
        <div className="text-sm text-slate-300">HP</div>
        <div className="font-bold">{hp} / 100</div>
        <div className="w-40 h-2 bg-slate-700 rounded my-1 overflow-hidden">
          <div
            className="h-full bg-red-500"
            style={{ width: `${Math.max(0, Math.min(100, hp))}%` }}
          />
        </div>
      </div>

      <div className="text-right">
        <div className="text-sm text-slate-300">Inventory</div>
        <div className="text-sm">{inventory.length > 0 ? inventory.join(", ") : "Empty"}</div>
      </div>
    </div>
  );
}
