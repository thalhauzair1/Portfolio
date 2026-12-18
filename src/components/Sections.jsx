import { experience, projects, skillGroups, profile } from "../data";
import { ArrowUpRight, MailIcon } from "./Icons";

function Section({ id, index, title, children }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="section__title">
        <span className="section__index">
          {String(index).padStart(2, "0")}
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

const Tags = ({ items }) => (
  <ul className="tags" aria-label="Technologies">
    {items.map((t) => (
      <li key={t} className="tag">
        {t}
      </li>
    ))}
  </ul>
);

export function About() {
  return (
    <Section id="about" index={1} title="About">
      <div className="prose reveal">
        <p>
          I’m a software developer with a diverse skill set across{" "}
          <strong>API integration</strong>, <strong>web development</strong>,
          and <strong>UI/UX design</strong>. My journey started in backend API
          development and cloud integrations, and I’ve since broadened into
          front-end and full-stack work.
        </p>
        <p>
          I’ve built projects like <strong>FAVIO</strong>, a same-day
          sustainable delivery app, and <strong>CleanOps</strong>, a mobile app
          that streamlines hotel housekeeping. I enjoy building scalable, modern
          applications and refining user experiences through intuitive design.
        </p>
        <p>
          Right now I’m sharpening my skills in React, Redux, and Node.js, while
          going deeper into MuleSoft for advanced API integrations and
          enterprise solutions.
        </p>
        <p>
          Outside of work you’ll find me solving problems, keeping up with
          emerging tech, or unwinding with a game of Dota, a good hike, music,
          or cooking.
        </p>
      </div>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" index={2} title="Experience">
      <ol className="list">
        {experience.map((job) => (
          <li key={`${job.company}-${job.title}`} className="card reveal">
            <p className="card__meta">{job.date}</p>
            <div>
              <h3 className="card__title">
                {job.title}
                <span className="card__company"> · {job.company}</span>
              </h3>
              <p className="card__sub">{job.location}</p>
              <p className="card__desc">{job.description}</p>
              <Tags items={job.skills} />
            </div>
          </li>
        ))}
      </ol>
      <a className="text-link reveal" href={profile.resume} download>
        View full résumé <ArrowUpRight width={16} height={16} />
      </a>
    </Section>
  );
}

export function Projects() {
  return (
    <Section id="projects" index={3} title="Projects">
      <ul className="list">
        {projects.map((p) => (
          <li key={p.title} className="card card--project reveal">
            <img
              className="card__thumb"
              src={p.image}
              alt={`Screenshot of ${p.title}`}
              loading="lazy"
              decoding="async"
              width="320"
              height="180"
            />
            <div>
              <h3 className="card__title">
                {p.link ? (
                  <a
                    className="card__link"
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {p.title}
                    <ArrowUpRight className="card__arrow" width={16} height={16} />
                  </a>
                ) : (
                  p.title
                )}
              </h3>
              <p className="card__desc">{p.description}</p>
              <Tags items={p.stack} />
            </div>
          </li>
        ))}
      </ul>
      <a
        className="text-link reveal"
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
      >
        More on GitHub <ArrowUpRight width={16} height={16} />
      </a>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" index={4} title="Skills">
      <div className="skills">
        {skillGroups.map((group) => (
          <div key={group.label} className="skills__group reveal">
            <h3 className="skills__label">{group.label}</h3>
            <ul className="skills__grid">
              {group.items.map((s) => (
                <li key={s.name} className="skill">
                  <span
                    className="skill__icon"
                    style={{ "--icon": `url("${s.icon}")` }}
                    aria-hidden="true"
                  />
                  {s.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Contact() {
  return (
    <Section id="contact" index={5} title="Contact">
      <div className="contact reveal">
        <p className="contact__lead">Let’s build something together.</p>
        <p className="contact__text">
          Whether you have a role, a project, or just want to say hi, my inbox
          is open. I’ll get back to you as soon as I can.
        </p>
        <a className="btn btn--primary btn--lg" href={`mailto:${profile.email}`}>
          <MailIcon width={18} height={18} />
          Say hello
        </a>
      </div>
    </Section>
  );
}
