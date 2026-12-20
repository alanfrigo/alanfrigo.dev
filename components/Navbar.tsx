import { useEffect, useRef, useState } from "react";
import { Arrow, Icon } from "@/components/Icon";
import { sections, type Language } from "@/lib/i18n";

type NavbarProps = {
  language: Language;
  toggleLanguage: () => void;
  paused: boolean;
  togglePause: () => void;
  failed: boolean;
};

export default function Navbar({
  language,
  toggleLanguage,
  paused,
  togglePause,
  failed,
}: NavbarProps) {
  const pt = language === "pt";
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function keydown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menu.current?.focus();
      }
    }
    function dismiss(event: MouseEvent) {
      if (
        event.target instanceof Element &&
        (!event.target.closest("header") || event.target.closest("a"))
      )
        setOpen(false);
    }
    document.addEventListener("keydown", keydown);
    document.addEventListener("click", dismiss);
    return () => {
      document.removeEventListener("keydown", keydown);
      document.removeEventListener("click", dismiss);
    };
  }, [open]);

  return (
    <header className={open ? "open" : undefined}>
      <div className="bar">
        <a href="#home" className="logo" aria-label="Alan Frigo">
          af<span>.</span>
        </a>
        <nav id="navigation">
          {sections.map((section, i) => (
            <a key={section.id} href={`#${section.id}`} className={`item${i}`}>
              {section[language]}
            </a>
          ))}
        </nav>
        <div className="actions">
          <button
            id="pause"
            hidden={failed}
            onClick={togglePause}
            aria-label={
              paused
                ? pt
                  ? "Reproduzir animação"
                  : "Play animation"
                : pt
                  ? "Pausar animação"
                  : "Pause animation"
            }
          >
            <Icon path={paused ? "M7 4L20 12L7 20Z" : "M8 5V19M16 5V19"} />
          </button>
          <button
            id="language"
            onClick={toggleLanguage}
            aria-label={pt ? "Switch to English" : "Mudar para português"}
          >
            {pt ? "PT " : "EN "}
            <span>{pt ? "/ EN" : "/ PT"}</span>
          </button>
          <a id="topcontact" href="#contact">
            {pt ? "Conversar" : "Let’s talk"}
            <Arrow />
          </a>
          <button
            id="menu"
            ref={menu}
            aria-label="Menu"
            aria-controls="navigation"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <Icon path={open ? "M5 5L19 19M19 5L5 19" : "M3 8H21M3 16H21"} />
          </button>
        </div>
      </div>
    </header>
  );
}
