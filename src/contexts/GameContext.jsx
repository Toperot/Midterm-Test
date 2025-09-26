import React, { createContext, useContext, useCallback, useEffect } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import storyData from "../data/story.json"; // your uploaded story.json

const GameContext = createContext();

export function useGame() {
  return useContext(GameContext);
}

const DEFAULT_PLAYER = {
  name: "",
  hp: 100,
  inventory: [],
  currentScene: "start",
  isPlaying: false,
  lastSavedAt: null,
  // you can add more fields (score, flags, etc.)
};

export function GameProvider({ children }) {
  const [game, setGame] = useLocalStorage("aswang-game", {
    ...DEFAULT_PLAYER,
  });

  // helper: reset
  const resetGame = useCallback(() => {
    setGame({ ...DEFAULT_PLAYER, lastSavedAt: Date.now() });
  }, [setGame]);

  // Start a new game with name
  const startGame = useCallback((name) => {
    setGame((g) => ({
      ...DEFAULT_PLAYER,
      name: name || "Hunter",
      isPlaying: true,
      currentScene: "start",
      lastSavedAt: Date.now(),
    }));
  }, [setGame]);

  // apply scene's onArrive effects (addItem, takeDamage)
  const applyOnArrive = useCallback((sceneKey) => {
    const scene = storyData[sceneKey];
    if (!scene || !scene.onArrive) return;

    setGame((prev) => {
      let next = { ...prev };
      const { addItem, takeDamage } = scene.onArrive;

      if (addItem) {
        if (!next.inventory.includes(addItem)) {
          next.inventory = [...next.inventory, addItem];
        }
      }
      if (takeDamage) {
        next.hp = Math.max(0, next.hp - takeDamage);
      }
      next.lastSavedAt = Date.now();
      return next;
    });
  }, [setGame]);

  // choose a choice: handle effects, move to next scene
  const makeChoice = useCallback((toScene) => {
    if (!toScene) return;
    // move to scene and run onArrive
    setGame((prev) => {
      const next = { ...prev, currentScene: toScene, lastSavedAt: Date.now() };
      return next;
    });
    // apply effects after state update
    // applyOnArrive will update the store again if needed
    setTimeout(() => applyOnArrive(toScene), 0);
  }, [setGame, applyOnArrive]);

  // Utility: add item directly
  const addItem = useCallback((item) => {
    setGame((prev) => {
      if (prev.inventory.includes(item)) return prev;
      return { ...prev, inventory: [...prev.inventory, item], lastSavedAt: Date.now() };
    });
  }, [setGame]);

  // Utility: take damage directly
  const takeDamage = useCallback((amount) => {
    setGame((prev) => {
      const hp = Math.max(0, prev.hp - amount);
      return { ...prev, hp, lastSavedAt: Date.now() };
    });
  }, [setGame]);

  // If HP ever drops to 0 -> force gameOver_hp
  useEffect(() => {
    if (!game.isPlaying) return;
    if (game.hp <= 0) {
      // move to hp game over scene (from story JSON)
      setGame((prev) => ({ ...prev, currentScene: "gameOver_hp", isPlaying: false, lastSavedAt: Date.now() }));
    }
  }, [game.hp, game.isPlaying, setGame]);

  // load scene effects when first landing on scene (for resumed games)
  useEffect(() => {
    // when resuming, apply any onArrive for currentScene if there's any not already applied.
    // Note: We rely on story onArrive being idempotent for inventory/damage checks.
    // To avoid double-applying effects on reload, you may maintain a visited[] list; for simplicity it's omitted here.
    // If you want idempotence, add visitedScenes to saved state and append when applying.
  }, []); // intentionally empty

  const contextValue = {
    game,
    setGame,
    startGame,
    resetGame,
    makeChoice,
    addItem,
    takeDamage,
    story: storyData,
  };

  return <GameContext.Provider value={contextValue}>{children}</GameContext.Provider>;
}
