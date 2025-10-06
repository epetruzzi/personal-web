"use client";

import { useRef, useState } from "react";
import { useAppStore } from "@/lib/store";

export default function AudioControls() {
  const { mode } = useAppStore();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [status, setStatus] = useState<"idle"|"playing"|"paused">("idle");

  // Por ahora usamos un src vacío: luego lo reemplazamos por Spotify SDK
  // o por un preview/mp3 libre si querés mostrar algo ya mismo.
  const src = ""; // <- luego será manejado por Spotify

  const ensureEl = () => {
    if (!audioRef.current) {
      const el = new Audio(src);
      audioRef.current = el;
    }
  };

  const play = async () => {
    ensureEl();
    if (!audioRef.current) return;
    await audioRef.current.play().catch(() => {});
    setStatus("playing");
  };

  const pause = () => {
    audioRef.current?.pause();
    setStatus("paused");
  };

  const stop = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setStatus("idle");
  };

  return (
    <div className="mt-4 flex items-center gap-3">
      <span className="text-xs text-muted">
        Modo: <b>{mode}</b> — Música {mode === "sober" ? "clásica" : "house"}
      </span>
      <button className="btn-white" onClick={play}>Play</button>
      <button className="btn-white" onClick={pause}>Pause</button>
      <button className="btn-white" onClick={stop}>Stop</button>
    </div>
  );
}
