import Image from "next/image";
import { Icon, Arrow } from "@/components/Icon";
import { type Language, sectionData, sections } from "@/lib/i18n";

export default function Sections({ language }: { language: Language }) {
  const pt = language === "pt";
  const title = (index: number) => (
    <h2>
      <small>0{index + 1} /</small>
      {sections[index][language]}
    </h2>
  );
  const external = (href: string, label: React.ReactNode, className = "") => (
    <a
      key={href}
      className={`external ${className}`}
      href={href}
      target="_blank"
      rel="noopener"
    >
      {label}
      <Arrow />
    </a>
  );

  return (
    <>
      <section id="about" tabIndex={-1}>
        {title(0)}
        <div className="about">
          <div>
            {sectionData.about[language].map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>
      <section id="projects" tabIndex={-1}>
        {title(1)}
        {sectionData.projects.map((project, i) => (
          <a
            key={project.name}
            id={i === 0 ? "pixel-studio" : undefined}
            className={`project p${i}`}
            href={project.href}
            target="_blank"
            rel="noopener"
          >
            <div className="art">
              <Image
                className="od-media"
                src={`/${project.image}`}
                alt={project.name}
                width={i === 0 ? 864 : i === 4 ? 829 : 400}
                height={i === 0 ? 576 : i === 4 ? 157 : 400}
                unoptimized
              />
            </div>
            {i === 0 ? (
              <div className="feature-copy">
                <small>
                  <span className="pixel-mark" aria-hidden="true" />
                  {pt ? "Projeto em destaque" : "Featured project"}
                </small>
                <h3>
                  Pixel <span>Studio</span>
                </h3>
                <p>{project[language]}</p>
                <span className="feature-link">
                  {pt ? "Ver no GitHub" : "View on GitHub"}
                  <Arrow />
                </span>
              </div>
            ) : (
              <>
                <div>
                  <small>{project.tags}</small>
                  <h3>{project.name}</h3>
                  <p>{project[language]}</p>
                </div>
                <Arrow />
              </>
            )}
          </a>
        ))}
      </section>
      <section id="experience" tabIndex={-1}>
        {title(2)}
        {sectionData.experience.map((job, i) => (
          <details key={job.company + job.date} open={i === 0}>
            <summary>
              <small>
                {job.date}
                {i === 0 && (pt ? "Atual" : "Present")}
              </small>
              <b>{job.company}</b>
              <span>{job.role}</span>
              <Icon path="M4 12H20M12 4V20" />
            </summary>
            <div>
              <small>
                {job.place === "Brazil" && pt ? "Brasil" : job.place}
              </small>
              <p>{job[language]}</p>
            </div>
          </details>
        ))}
      </section>
      <section id="skills" tabIndex={-1}>
        {title(3)}
        {sectionData.skills.map(([name, values]) => (
          <div className="row" key={name}>
            <b>{name === "Automation" && pt ? "Automação" : name}</b>
            <p>{values}</p>
          </div>
        ))}
      </section>
      <section id="certificates" tabIndex={-1}>
        {title(4)}
        {sectionData.certificates.map(([issuer, name, href]) =>
          external(
            href,
            <>
              <small>{issuer}</small>
              <span>{name}</span>
            </>,
            "row",
          ),
        )}
      </section>
      <section id="education" tabIndex={-1}>
        {title(5)}
        {sectionData.education.map(([name, date, en, br], i) => (
          <div className="row" key={name}>
            <b>{name}</b>
            <span>{pt ? br : en}</span>
            <small>
              {i < 2 && (pt ? "Previsão " : "Expected ")}
              {date}
            </small>
          </div>
        ))}
      </section>
      <section id="contact" tabIndex={-1}>
        {title(6)}
        {external("mailto:alanfrigo@gmail.com", "alanfrigo@gmail.com", "email")}
        <div className="od-cluster">
          {sectionData.contact.map(([name, href]) => external(href, name))}
        </div>
      </section>
    </>
  );
}
