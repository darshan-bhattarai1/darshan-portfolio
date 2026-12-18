import { useEffect, useState } from "react";
import { SiGithub } from "react-icons/si";
import SectionBuildAnimation from "./SectionBuildAnimation.jsx";
import { interactiveButtonClasses } from "./tailwindUtilities.js";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    let frame = 0;
    const updateActiveSection = () => {
      frame = 0;
      const activeLine = window.innerHeight * 0.38;
      const sections = links
        .map(({ href }) => document.querySelector(href))
        .filter(Boolean);
      let activeId = sections[0]?.id;

      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= activeLine) {
          activeId = section.id;
        }
      });

      if (activeId) setActiveSection(activeId);
    };
    const scheduleActiveSectionUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateActiveSection);
    };

    window.addEventListener("scroll", scheduleActiveSectionUpdate, {
      passive: true,
    });
    window.addEventListener("resize", scheduleActiveSectionUpdate);
    scheduleActiveSectionUpdate();

    return () => {
      window.removeEventListener("scroll", scheduleActiveSectionUpdate);
      window.removeEventListener("resize", scheduleActiveSectionUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className="section-build-header fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-5 motion-safe:[&:not(.section-build-active):not(.section-build-finished)>nav]:invisible">
      <SectionBuildAnimation rootSelector="header" />
      <nav
        className="mx-auto max-w-6xl rounded-[1.4rem] border border-white/10 bg-[#0b0b0e]/75 px-3 py-2.5 shadow-[0_12px_42px_rgba(0,0,0,.42)] backdrop-blur-2xl md:flex md:items-center md:justify-between md:gap-4 md:rounded-full md:px-5 2xl:max-w-[1600px] 2xl:gap-8"
        aria-label="Main navigation"
      >
        <div className="flex items-center justify-between gap-3 md:flex-1 md:gap-6">
          <a
            href="#home"
            aria-label="Darshan home"
            className="inline-flex h-11 shrink-0 items-center text-[22px] leading-none tracking-[-0.04em] text-white md:h-10"
            data-section-build="type"
          >
            <span>
              Darshan<span className="text-[#dda9c2]">{"</>"}</span>
            </span>
          </a>

          <div className="hidden items-center justify-evenly gap-1 rounded-full border border-white/6 bg-white/2.5 p-1 md:flex md:flex-1 xl:gap-2 2xl:gap-3">
            {links.map(({ label, href }) => (
              <a
                key={label}
                className={`rounded-full px-3 py-2 text-[13px] font-medium transition-colors duration-200 hover:bg-white/6 hover:text-white xl:px-4 2xl:px-5 ${
                  activeSection === href.slice(1)
                    ? "bg-white/10 text-white"
                    : "text-white/65"
                }`}
                aria-current={
                  activeSection === href.slice(1) ? "location" : undefined
                }
                href={href}
                data-section-build="type"
              >
                {label}
              </a>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-1.5 max-sm:gap-2">
            <a
              href="#contact"
              className={`interactive-button ${interactiveButtonClasses} group inline-flex h-11 items-center gap-2 rounded-full bg-white px-3.5 text-xs font-semibold text-black transition-colors hover:bg-[#f5d8e4] sm:px-4 md:h-10`}
              data-section-build="type"
            >
              Let&apos;s talk <span className="inline-block transition-transform duration-[220ms] group-active:translate-x-0.5" aria-hidden="true">→</span>
            </a>
            <a
              href="https://github.com/darshan-bhattarai1"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              title="GitHub profile"
              className={`interactive-button ${interactiveButtonClasses} grid size-11 shrink-0 place-items-center rounded-full border border-white/12 bg-white/[0.035] text-white/75 transition-colors hover:border-white/25 hover:bg-white/8 hover:text-white md:size-10`}
              data-section-build="drag"
            >
              <SiGithub className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-2 grid grid-cols-5 gap-2 border-t border-white/8 pt-2 md:hidden">
          {links.map(({ label, href }) => (
            <a
              key={label}
              className={`flex min-h-11 min-w-0 items-center justify-center whitespace-nowrap rounded-full px-1 text-[11px] font-medium transition-colors duration-200 ${
                activeSection === href.slice(1)
                  ? "bg-white/10 text-white"
                  : "text-white/60 hover:bg-white/6 hover:text-white"
              }`}
              aria-current={
                activeSection === href.slice(1) ? "location" : undefined
              }
              href={href}
              data-section-build="type"
            >
              {label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
