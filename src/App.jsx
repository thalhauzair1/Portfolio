import { useEffect } from "react";
import { Analytics } from "@vercel/analytics/react";
import Sidebar from "./components/Sidebar";
import {
  About,
  Experience,
  Projects,
  Skills,
  Contact,
} from "./components/Sections";
import { profile } from "./data";

function useSpotlight() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const root = document.documentElement;
    let frame = 0;
    const onMove = (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        root.style.setProperty("--mx", `${e.clientX}px`);
        root.style.setProperty("--my", `${e.clientY}px`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export default function App() {
  useSpotlight();
  useReveal();

  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <div className="spotlight" aria-hidden="true" />
      <div className="layout" id="top">
        <Sidebar />
        <main id="content" className="content">
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Contact />
          <footer className="footer">
            <p>
              Designed &amp; built by {profile.name}. Made with React and Vite.
            </p>
            <p>© {new Date().getFullYear()}</p>
          </footer>
        </main>
      </div>
      <Analytics />
    </>
  );
}
