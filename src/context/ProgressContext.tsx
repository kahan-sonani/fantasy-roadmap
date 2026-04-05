"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

export interface Progress {
  readBooks: string[];
  exploredGenres: string[];
  currentPath: string[];
  discoveredGenres: string[];
  journeyStarted: boolean;
  journeyCurrentNode: string;
}

const defaultProgress: Progress = {
  readBooks: [],
  exploredGenres: [],
  currentPath: [],
  discoveredGenres: [],
  journeyStarted: false,
  journeyCurrentNode: "hobbit",
};

interface ProgressContextType {
  progress: Progress;
  markBookRead: (bookId: string) => void;
  unmarkBookRead: (bookId: string) => void;
  discoverGenre: (genreId: string) => void;
  setJourneyNode: (nodeId: string) => void;
  startJourney: () => void;
  resetJourney: () => void;
  addToPath: (nodeId: string) => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextType | null>(null);

const STORAGE_KEY = "fantasy-roadmap-progress";

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<Progress>(defaultProgress);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setProgress({ ...defaultProgress, ...JSON.parse(saved) });
      }
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    }
  }, [progress, loaded]);

  const markBookRead = useCallback((bookId: string) => {
    setProgress((p) => ({
      ...p,
      readBooks: p.readBooks.includes(bookId) ? p.readBooks : [...p.readBooks, bookId],
    }));
  }, []);

  const unmarkBookRead = useCallback((bookId: string) => {
    setProgress((p) => ({
      ...p,
      readBooks: p.readBooks.filter((id) => id !== bookId),
    }));
  }, []);

  const discoverGenre = useCallback((genreId: string) => {
    setProgress((p) => ({
      ...p,
      discoveredGenres: p.discoveredGenres.includes(genreId)
        ? p.discoveredGenres
        : [...p.discoveredGenres, genreId],
    }));
  }, []);

  const setJourneyNode = useCallback((nodeId: string) => {
    setProgress((p) => ({ ...p, journeyCurrentNode: nodeId }));
  }, []);

  const startJourney = useCallback(() => {
    setProgress((p) => ({ ...p, journeyStarted: true, journeyCurrentNode: "hobbit", currentPath: ["hobbit"] }));
  }, []);

  const addToPath = useCallback((nodeId: string) => {
    setProgress((p) => ({
      ...p,
      currentPath: p.currentPath.includes(nodeId) ? p.currentPath : [...p.currentPath, nodeId],
    }));
  }, []);

  const resetJourney = useCallback(() => {
    setProgress((p) => ({
      ...p,
      journeyStarted: false,
      journeyCurrentNode: "hobbit",
      currentPath: [],
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(defaultProgress);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  if (!loaded) return null;

  return (
    <ProgressContext.Provider
      value={{
        progress,
        markBookRead,
        unmarkBookRead,
        discoverGenre,
        setJourneyNode,
        startJourney,
        resetJourney,
        addToPath,
        resetProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used within ProgressProvider");
  return ctx;
}
