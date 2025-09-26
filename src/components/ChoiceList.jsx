import React, { useCallback } from "react";
import { useGame } from "../contexts/GameContext";

/*
ChoiceList responsibilities:
- Show choices for current scene
- Evaluate `requires` (only show if player has the required item)
- Evaluate `hideIf` (hide if player has the item)
- Clicking a choice triggers makeChoice(to)
*/
export default function ChoiceList({ sceneKey }) {
  const { story, game, makeChoice } = useGame();
  const scene = story[sceneKey];

  const canSeeChoice = useCallback((choice) => {
    // if requires: must have item
    if (choice.requires) {
      if (!game.inventory.includes(choice.requires)) return false;
    }
    // hideIf: hide if player *has* the given item
    if (choice.hideIf) {
      if (game.inventory.includes(choice.hideIf)) return false;
    }
    return true;
  }, [game.inventory]);

  if (!scene || !scene.choices) return null;

  return (
    <div className="space-y-2 mt-4">
      {scene.choices.filter(canSeeChoice).map((choice, idx) => (
        <button
          key={idx}
          onClick={() => makeChoice(choice.to)}
          className="block text-left w-full p-3 rounded bg-slate-700 hover:bg-slate-600"
        >
          {choice.text}
        </button>
      ))}
    </div>
  );
}
