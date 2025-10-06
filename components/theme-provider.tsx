"use client";
import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"          // usa <html class="sober" | "neon">
      defaultTheme="sober"       // modo inicial claro
      value={{ sober: "sober", neon: "neon" }} // mapea tus temas
      enableSystem={false}       // no usa "dark" ni "light" del SO
      disableTransitionOnChange  // evita flash o animaciones de cambio
    >
      {children}
    </NextThemesProvider>
  );
}
