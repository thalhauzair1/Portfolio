import { useEffect, useState } from "react";
import { profile, sections } from "../data";
import {
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  DownloadIcon,
  PinIcon,
} from "./Icons";

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    // A thin band across the middle of the viewport: whichever section
    // crosses it is the active one, regardless of how tall the section is.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    // The last section may never reach the middle band on tall screens.
    const onScroll = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) setActive(ids[ids.length - 1]);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [ids]);

  return active;
}

const sectionIds = sections.map((s) => s.id);

export default function Sidebar() {
  const active = useActiveSection(sectionIds);

  return (
    <header className="sidebar">
      <div>
        <h1 className="sidebar__name">
          <a href="#top">{profile.name}</a>
        </h1>
        <p className="sidebar__role">{profile.role}</p>
        <p className="sidebar__tagline">{profile.tagline}</p>
        <p className="sidebar__location">
          <PinIcon width={16} height={16} />
          Based in {profile.location}
        </p>

        <nav className="nav" aria-label="Sections">
          <ul>
            {sections.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className={active === s.id ? "is-active" : undefined}
                  aria-current={active === s.id ? "true" : undefined}
                >
                  <span className="nav__index">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="nav__line" />
                  <span className="nav__label">{s.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="sidebar__footer">
        <a className="btn btn--primary" href={profile.resume} download>
          <DownloadIcon width={16} height={16} />
          Resume
        </a>
        <ul className="socials" aria-label="Social links">
          <li>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <GitHubIcon />
            </a>
          </li>
          <li>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <LinkedInIcon />
            </a>
          </li>
          <li>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              title="Email"
            >
              <MailIcon />
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
