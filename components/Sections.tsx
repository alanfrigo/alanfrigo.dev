import Image from "next/image";
import { Icon, Arrow } from "@/components/Icon";
import {
  certifications,
  projects,
  skillsData,
  translations,
  type Language,
} from "@/lib/i18n";

const skillOrder = [
  "ai",
  "backend",
  "frontend",
  "infrastructure",
  "automation",
  "marketing",
] as const;

export default function Sections({ language }: { language: Language }) {
  const t = translations[language];
  const pt = language === "pt";
  const title = (number: number, label: string) => (
    <h2>
      <small>0{number} /</small>
      {label}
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
        {title(1, t.about.title)}
        <div className="about">
          {t.about.description.split("\n\n").map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <small>
            9+ {t.about.stats.yearsExperience} · 7 {t.about.stats.companies} ·
            20+ {t.about.stats.technologies} · 2 {t.about.stats.countries}
          </small>
        </div>
      </section>
      <section id="projects" tabIndex={-1}>
        {title(2, t.projects.title)}
        {projects.map(({ key, logo, url }, i) => {
          const project = t.projects.items[key];
          const featured = key === "pixelStudio";
          const action =
            key === "aicliff" ? t.projects.readBlog : t.projects.viewOnGithub;
          return (
            <a
              key={key}
              id={featured ? "pixel-studio" : undefined}
              className={`project p${i}`}
              href={url}
              target="_blank"
              rel="noopener"
            >
              <div className="art">
                <Image
                  className="od-media"
                  src={logo}
                  alt={
                    featured
                      ? t.projects.items.pixelStudio.imageAlt
                      : project.name
                  }
                  width={featured ? 864 : key === "supapanel" ? 829 : 400}
                  height={featured ? 576 : key === "supapanel" ? 157 : 400}
                  unoptimized
                />
              </div>
              <div className={featured ? "feature-copy" : undefined}>
                {featured ? (
                  <small>
                    <span className="pixel-mark" aria-hidden="true" />
                    {t.projects.featuredBadge}
                  </small>
                ) : (
                  <small>{project.features.join(" · ")}</small>
                )}
                <h3>
                  {featured ? (
                    <>
                      Pixel <span>Studio</span>
                    </>
                  ) : (
                    project.name
                  )}
                </h3>
                <p>{project.description}</p>
                {featured && (
                  <p>
                    <small>{project.features.join(" · ")}</small>
                  </p>
                )}
                {featured ? (
                  <span className="feature-link">
                    {action}
                    <Arrow />
                  </span>
                ) : (
                  <p>
                    <small>{action}</small>
                  </p>
                )}
              </div>
              {!featured && <Arrow />}
            </a>
          );
        })}
      </section>
      <section id="experience" tabIndex={-1}>
        {title(3, t.experience.title)}
        {Object.entries(t.experience.positions).map(([key, job]) => (
          <details key={key} open={key === "db"}>
            <summary>
              <small>{job.period}</small>
              <b>{job.company}</b>
              <span>{job.role}</span>
              <Icon path="M4 12H20M12 4V20" />
            </summary>
            <div>
              <small>{job.location}</small>
              <p>{job.description}</p>
              <p>
                <small>{job.technologies.join(" · ")}</small>
              </p>
            </div>
          </details>
        ))}
      </section>
      <section id="skills" tabIndex={-1}>
        {title(4, t.skills.title)}
        {skillOrder.map((category) => (
          <div className="row" key={category}>
            <b>{t.skills.categories[category]}</b>
            <p>{skillsData[category].join(", ")}</p>
          </div>
        ))}
      </section>
      <section id="certificates" tabIndex={-1}>
        {title(5, t.nav.certificates)}
        {certifications.map((cert) =>
          external(
            cert.credentialUrl,
            <>
              <small>
                {cert.issuer} · {cert.date}
                {cert.name.includes("Academy Accreditation") &&
                  (pt ? " · Acreditação" : " · Accreditation")}
              </small>
              <span>{cert.name}</span>
              <small>
                {t.nav.skills}: {cert.skills.join(" · ")}
              </small>
              <span>{pt ? "Ver Credencial" : "Show Credential"}</span>
            </>,
            "row",
          ),
        )}
      </section>
      <section id="education" tabIndex={-1}>
        {title(6, t.education.title)}
        {Object.values(t.education.degrees).map((edu) => (
          <div className="row" key={edu.school}>
            <b>{edu.school}</b>
            <span>
              {edu.degree} — {edu.field}
            </span>
            <small>{edu.period}</small>
          </div>
        ))}
      </section>
      <section id="contact" tabIndex={-1}>
        {title(7, t.contact.title)}
        <p>{t.contact.subtitle}</p>
        <a
          className="external email"
          href="mailto:alanfrigo@gmail.com"
          aria-label={`${t.contact.email}: alanfrigo@gmail.com`}
        >
          alanfrigo@gmail.com
          <Arrow />
        </a>
        <div className="od-cluster">
          {external("https://linkedin.com/in/alanfrigo", t.contact.linkedin)}
          {external("https://wa.me/5545991073901", t.contact.whatsapp)}
          {external("https://github.com/alanfrigo", "GitHub")}
          {external("https://theaicliff.substack.com", "Substack")}
        </div>
      </section>
    </>
  );
}
