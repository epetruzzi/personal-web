import { create } from "zustand";
import { persist } from "zustand/middleware";

type ThemeMode = "sober" | "neon";

interface AppState {
  name: string;
  mode: ThemeMode;
  setName: (v: string) => void;
  setMode: (m: ThemeMode) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      name: "",
      mode: "sober",
      setName: (v) => set({ name: v }),
      setMode: (m) => set({ mode: m }),
    }),
    { name: "portfolio-sensory" }
  )
);
