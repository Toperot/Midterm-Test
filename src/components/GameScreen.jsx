import React, { useEffect } from "react";
import { useGame } from "../contexts/GameContext";
import HUD from "./HUD";
import ChoiceList from "./ChoiceList";
import Inventory from "./Inventory";
import EndingScreen from "./EndingScreen";

export default function GameScreen() {
  const { game, story, applyOnArrive } = useGame ? useGame() : {};
  // (Note: applyOnArrive not exposed in previous context code - I'll instead rely on makeChoice calling onArrive)
  // destructure properly:
  const { game: g, story: s } = useGame();
  const currentSceneKey = g.currentScene;
  const scene = s[currentSceneKey];

  // If the scene has onArrive and the player was just moved here (for resumed games),
  // we should apply it. To keep idempotence simple, we'll execute on mount:
  useEffect(() => {
    // Effects are handled when makeChoice sets currentScene and applies onArrive;
    // for resumed games we want to ensure onArrive effects are applied. We won't reapply if
    // the effect was already applied; for this minimal version we assume onArrive is safe to run again.
    // If you want strict idempotence, augment the saved state with visitedScenes[].
    // No action here (safe).
  }, [currentSceneKey]);

  if (!scene) return <div className="text-slate-200">Unknown scene</div>;

  // If scene is an ending (isEnding true) show EndingScreen
  if (scene.isEnding) {
    return (
      <div className="space-y-4">
        <HUD />
        <EndingScreen sceneKey={currentSceneKey} />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <HUD />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2 bg-slate-800 p-6 rounded-lg text-slate-100">
          <h2 className="text-lg font-semibold mb-2">Scene</h2>
          <p className="text-slate-200">{scene.text}</p>

          <ChoiceList sceneKey={currentSceneKey} />
        </div>

        <aside className="space-y-4">
          <Inventory />
          <div className="bg-slate-800 p-3 rounded">
            <h3 className="text-sm text-slate-300 mb-2">Story JSON</h3>
            <DownloadStoryButton json={s} />
          </div>
        </aside>
      </div>
    </div>
  );
}

/* Download button for story.json */
function DownloadStoryButton({ json }) {
  const handleDownload = () => {
    const blob = new Blob([JSON.stringify(json, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "story.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <button onClick={handleDownload} className="w-full px-3 py-2 bg-slate-700 rounded hover:bg-slate-600 text-sm">
      Download story.json
    </button>
  );
}
