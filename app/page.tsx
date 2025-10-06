"use client";

import { useState, useEffect, useMemo } from "react";
import { useTheme } from "next-themes";
import { useAppStore } from "@/lib/store";
import { Reveal, HoverLift } from "@/components/anim";
import { useRouter } from "next/navigation";

export default function WelcomePage() {
  const router = useRouter();
  const [input, setInput] = useState("");
  const [touchedName, setTouchedName] = useState(false);
  const [touchedMode, setTouchedMode] = useState(false);

  const { setTheme, theme } = useTheme();
  const { name, setName, mode, setMode } = useAppStore();

  useEffect(() => {
    if (name) setInput(name);
  }, [name]);

  const displayName = useMemo(() => input.trim(), [input]);
  const ready = Boolean(displayName && mode);

  const choosePath = (m: "sober" | "neon") => {
    setTouchedMode(true);
    setMode(m);
    setTheme(m);
  };

  const handleStart = () => {
    // Validación
    if (!displayName) setTouchedName(true);
    if (!mode) setTouchedMode(true);
    if (!displayName || !mode) return;

    setName(displayName);
    router.push("/home");
  };

  return (
    <main className="relative grid min-h-dvh place-items-center overflow-hidden">
      {/* Glow sutil de fondo (no reactivo por ahora) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40 -z-10"
        style={{
          background:
            theme === "neon"
              ? "radial-gradient(600px circle at 50% 30%, color-mix(in oklab, var(--accent) 15%, transparent), transparent 50%), radial-gradient(800px circle at 80% 70%, color-mix(in oklab, #00ffff 8%, transparent), transparent 50%)"
              : "radial-gradient(600px circle at 50% 30%, color-mix(in oklab, var(--accent) 8%, transparent), transparent 50%)",
          filter: "blur(10px)",
        }}
      />

      <div className="relative w-full max-w-3xl px-6 text-center">
        <Reveal>
          <p className="mx-auto min-h-[2rem] max-w-[min(85vw,38ch)] text-lg md:text-xl font-medium text-foreground/90">
            {displayName ? (
              <>
                Gracias&nbsp;
                <span className="font-semibold accent drop-shadow-sm">{displayName}</span>
                &nbsp;por visitar mi sitio web.
              </>
            ) : (
              "\u00A0"
            )}
          </p>
        </Reveal>

        <Reveal delay={0.06}>
          <h1 className="mt-1 text-4xl md:text-5xl font-semibold leading-[1.1] text-balance">
            Ingresá tu nombre y disfrutá una <span className="accent">experiencia personalizada</span>
          </h1>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="mt-4 text-sm md:text-base text-muted">
            Ingresá tu nombre y elegí cómo querés vivir el recorrido.
          </p>
        </Reveal>

        {/* INPUT NOMBRE */}
        <Reveal delay={0.16}>
          <div className="mt-8 mx-auto max-w-md text-left">
            <div className="relative">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onBlur={() => setTouchedName(true)}
                placeholder="Tu nombre"
                aria-invalid={touchedName && !displayName}
                aria-describedby="name-help"
                className="w-full rounded-2xl border border-black/10 bg-white/90 px-4 py-3 text-black outline-none focus:ring-2 ring-offset-0 focus:ring-accent"
              />
            </div>

            <p
              id="name-help"
              className={`mt-2 text-xs ${touchedName && !displayName ? "text-red-500" : "text-neutral-500"}`}
              aria-live="polite"
            >
              {touchedName && !displayName
                ? "Escribí tu nombre para continuar."
                : "Podés cambiarlo más adelante."}
            </p>
          </div>
        </Reveal>

        {/* ELECCIÓN DE MODO */}
        <Reveal delay={0.24}>
          <div className="mt-6 flex flex-col items-center gap-3">
            <div className="flex flex-row items-center justify-center gap-4">
              <HoverLift>
                <button
                  type="button"
                  className={`btn btn-white ${mode === "sober" ? "ring-2 ring-accent" : ""}`}
                  onClick={() => choosePath("sober")}
                  aria-pressed={mode === "sober"}
                  aria-label="Elegir estilo Clásica"
                >
                  Clásica
                </button>
              </HoverLift>

              <HoverLift>
                <button
                  type="button"
                  className={`btn btn-black ${mode === "neon" ? "ring-2 ring-accent" : ""}`}
                  onClick={() => choosePath("neon")}
                  aria-pressed={mode === "neon"}
                  aria-label="Elegir estilo Moderna"
                >
                  Moderna
                </button>
              </HoverLift>
            </div>

            <p
              className={`text-xs ${touchedMode && !mode ? "text-red-500" : "text-muted"}`}
              aria-live="polite"
            >
              {touchedMode && !mode ? "Elegí un estilo para continuar." : "Podés cambiar el estilo después."}
            </p>
          </div>
        </Reveal>

        {/* CTA: INICIAR VIAJE */}
        <Reveal delay={0.30}>
          <div className="mt-8">
            {ready ? (
              <HoverLift>
                <button
                  className="btn btn-primary px-6 py-3 rounded-2xl"
                  onClick={handleStart}
                  aria-label="Iniciar viaje"
                >
                  Iniciar viaje
                </button>
              </HoverLift>
            ) : (
              <button
                className="btn px-6 py-3 rounded-2xl opacity-60 cursor-not-allowed"
                onClick={() => {
                  if (!displayName) setTouchedName(true);
                  if (!mode) setTouchedMode(true);
                }}
                aria-disabled="true"
              >
                Iniciar viaje
              </button>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.36}>
          <p className="mt-6 text-xs text-neutral-500">
            *Las animaciones serán iguales en ambos. Luego podrás activar música con controles.
          </p>
        </Reveal>
      </div>
    </main>
  );
}
