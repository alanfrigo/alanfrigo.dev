"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Sections from "@/components/Sections";
import { startFlight } from "@/lib/flight";
import { translations, type Language } from "@/lib/i18n";

function subscribeMotion(update: () => void) {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  motion.addEventListener("change", update);
  return () => motion.removeEventListener("change", update);
}

function subscribeLanguage(update: () => void) {
  window.addEventListener("storage", update);
  return () => window.removeEventListener("storage", update);
}

function preferredLanguage(): Language {
  try {
    const saved = localStorage.getItem("preferred-language");
    if (saved === "pt" || saved === "en") return saved;
  } catch {
    // Storage can be disabled in private browsing.
  }
  return navigator.language.startsWith("pt") ? "pt" : "en";
}

export default function Home() {
  const initialLanguage = useSyncExternalStore(
    subscribeLanguage,
    preferredLanguage,
    () => "en" as const,
  );
  const [selection, setSelection] = useState<Language>();
  const language = selection ?? initialLanguage;
  const pt = language === "pt";
  const canvas = useRef<HTMLCanvasElement>(null);
  const reduced = useSyncExternalStore(
    subscribeMotion,
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => true,
  );
  const [override, setOverride] = useState<boolean>();
  const paused = override ?? reduced;
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    document.documentElement.lang = pt ? "pt-BR" : "en";
    if (selection) {
      try {
        localStorage.setItem("preferred-language", selection);
      } catch {
        // Keep the selection in memory when storage is unavailable.
      }
    }
  }, [pt, selection]);

  useEffect(() => {
    if (!paused) return startFlight(canvas.current!, setFailed);
  }, [paused]);

  return (
    <>
      <canvas id="flight" ref={canvas} aria-hidden="true" />
      <Navbar
        language={language}
        toggleLanguage={() => setSelection(pt ? "en" : "pt")}
        paused={paused}
        togglePause={() => setOverride(!paused)}
        failed={failed}
      />
      <main>
        <Hero language={language} failed={failed} />
        <Sections language={language} />
      </main>
      <footer>
        <span>© 2026 Alan Frigo — {translations[language].footer.rights}</span>
        <a href="#home">{pt ? "Voltar ao topo ↑" : "Back to top ↑"}</a>
      </footer>
    </>
  );
}
