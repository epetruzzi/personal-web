"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store";


export default function HomePage() {
  const router = useRouter();
  const { name, mode } = useAppStore();

  useEffect(() => {
    if (!name || !mode) router.replace("/");
  }, [name, mode, router]);

  if (!name || !mode) return null;

  return (
    <main className="relative min-h-dvh grid place-items-center px-6 overflow-hidden">
    
      <div className="relative text-center space-y-3">
        <h1 className="text-3xl font-semibold">
          {mode === "sober" ? "Bienvenido/a (Clásica)" : "Bienvenido/a (Moderna)"}
        </h1>
        <p className="opacity-80">Hola {name} 👋</p>
        <p className="text-sm opacity-70">Fondo reactivo aplicado según tu elección.</p>
      </div>
    </main>
  );
}
