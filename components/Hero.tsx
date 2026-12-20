import Image from "next/image";
import { useEffect, useState } from "react";
import { Down, Icon } from "@/components/Icon";
import type { Language } from "@/lib/i18n";

const clock = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "America/Sao_Paulo",
  hour: "2-digit",
  minute: "2-digit",
});

function BrazilTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => setTime(clock.format());
    const first = requestAnimationFrame(update);
    const timer = setInterval(update, 10000);
    return () => {
      cancelAnimationFrame(first);
      clearInterval(timer);
    };
  }, []);
  return <time>{time} BRT</time>;
}

export default function Hero({
  language,
  failed,
}: {
  language: Language;
  failed: boolean;
}) {
  const pt = language === "pt";
  return (
    <div className="intro" id="home" tabIndex={-1}>
      <div className="hero">
        <div className="stage">
          <div className="copy">
            <div className="status">
              {pt
                ? "Disponível para novos projetos"
                : "Available for new projects"}
            </div>
            <h1>
              Alan{" "}
              <span>
                Frigo<em>.</em>
              </span>
            </h1>
            <div className="role">
              {pt ? "> Engenheiro de IA" : "> AI Engineer"}
            </div>
            <p>
              {pt
                ? "Sou engenheiro full stack e líder de IA. Crio sistemas multiagentes e aplicações em nuvem com Python e Next.js."
                : "Full Stack Engineer and AI Lead building multi-agent systems and cloud applications with Python and Next.js."}
            </p>
            <div id="ctas">
              <a className="primary" href="#projects">
                {pt ? "Ver projetos" : "View projects"}
                <Down />
              </a>
              <a
                className="secondary"
                href="https://github.com/alanfrigo"
                target="_blank"
                rel="noopener"
              >
                <Icon path="M9 22V18Q9 16 10 16C4 15 2 11 5 6Q4 4 5 2L9 4Q12 3 15 4L19 2Q20 4 19 6C22 11 20 15 14 16Q15 16 15 18V22M9 19C5 21 5 17 2 17" />
                GitHub
              </a>
            </div>
          </div>
          <div className="scene">
            <Image
              className="still-image od-media"
              src="/profile-pic.jpg"
              alt="Alan Frigo"
              width={1104}
              height={1105}
              unoptimized
              loading="eager"
            />
            <span className="figure" aria-hidden="true">
              FIG. 01 &nbsp; / &nbsp; AF
            </span>
            {[1, 2, 3].map((i) => (
              <i key={i} className={`cross c${i}`} aria-hidden="true">
                +
              </i>
            ))}
            <p id="fallback" hidden={!failed}>
              {pt
                ? "A visualização 3D requer WebGL 2."
                : "The 3D visualization requires WebGL 2."}
            </p>
          </div>
        </div>
        <div className="bottom">
          <a id="explore" href="#about">
            <Down />
            {pt ? "Role para explorar" : "Scroll to explore"}
          </a>
          <div className="rule" />
          <a id="spotlight" href="#pixel-studio">
            <span className="pixel-mark" aria-hidden="true" />
            <span>{pt ? "Destaque" : "Featured"}</span> Pixel Studio <Down />
          </a>
          <span id="phase" aria-hidden="true">
            000%
          </span>
          <div id="location">
            <Icon path="M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M3 12H21M12 3Q4 12 12 21Q20 12 12 3" />
            {pt ? "Brasil" : "Brazil"} <span>/</span> <BrazilTime />
          </div>
        </div>
      </div>
    </div>
  );
}
