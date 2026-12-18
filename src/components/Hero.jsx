import { FaFacebookF, FaInstagram, FaLinkedin } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { SiGithub } from "react-icons/si";
import GlitchText from "./GlitchText.jsx";
import SectionBuildAnimation from "./SectionBuildAnimation.jsx";
import {
  iconLinkClasses,
  interactiveButtonClasses,
  sectionSurfaceClasses,
} from "./tailwindUtilities.js";
import { siteIdentity } from "../siteIdentity.js";

export default function Hero() {
  const handlePointerMove = (event) => {
    if (
      event.pointerType !== "mouse" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    event.currentTarget.classList.remove("hero-pointer-reset");
    const bounds = event.currentTarget.getBoundingClientRect();
    const pointerX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const pointerY = (event.clientY - bounds.top) / bounds.height - 0.5;

    event.currentTarget.style.setProperty(
      "--hero-pointer-x",
      `${pointerX * 12}px`,
    );
    event.currentTarget.style.setProperty(
      "--hero-pointer-y",
      `${pointerY * 10}px`,
    );
  };

  const resetPointer = (event) => {
    event.currentTarget.classList.add("hero-pointer-reset");
    event.currentTarget.style.setProperty("--hero-pointer-x", "0px");
    event.currentTarget.style.setProperty("--hero-pointer-y", "0px");
  };

  return (
    <section
      id="home"
      className={`${sectionSurfaceClasses} flex min-h-svh flex-col overflow-x-clip text-white [--hero-pointer-x:0px] [--hero-pointer-y:0px] [clip-path:inset(0)] [transition:--hero-pointer-x_260ms_cubic-bezier(0.2,0.7,0.2,1),--hero-pointer-y_260ms_cubic-bezier(0.2,0.7,0.2,1)] [&.hero-pointer-reset]:duration-850 motion-reduce:transition-none`}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <SectionBuildAnimation />
      <div className="pointer-events-none sticky top-0 z-0 h-[80svh] basis-[80svh] shrink-0 mb-[-80svh]">
        <img
          src="/hero-flowers.webp"
          srcSet="/hero-flowers-360.webp 360w, /hero-flowers-600.webp 600w, /hero-flowers-900.webp 900w, /hero-flowers-1200.webp 1200w, /hero-flowers.webp 1500w"
          sizes="(max-width: 767px) 100vw, 76vw"
          alt="Purple flowers against softly blurred city lights"
          draggable={false}
          fetchPriority="high"
          width={1500}
          height={2000}
          className="hero-image absolute right-0 bottom-0 h-[78%] w-full origin-[64%_52%] select-none object-cover object-[center_60%] will-change-transform [-webkit-user-drag:none] animate-[hero-drift_20s_cubic-bezier(0.45,0,0.55,1)_infinite_alternate] md:h-[86%] md:w-[76%] max-sm:[animation-duration:26s] motion-reduce:animate-none motion-reduce:will-change-auto"
        />
      </div>
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#050505_0%,rgba(5,5,5,.88)_20%,rgba(5,5,5,.15)_56%,#050505_100%)] md:bg-[linear-gradient(90deg,#050505_0%,#050505_26%,rgba(5,5,5,.91)_42%,rgba(5,5,5,.2)_70%,rgba(5,5,5,.04)_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#050505_0%,#050505_20%,rgba(5,5,5,.04)_48%,transparent_72%,#050505_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#050505_0%,rgba(5,5,5,.7)_56%,rgba(5,5,5,.08)_100%)] md:hidden"
        aria-hidden="true"
      />
      <div
        className="relative z-10 mx-auto flex w-full max-w-260 flex-1 items-center px-6 pb-12 pt-32 lg:px-0"
      >
        <div className="max-w-137.5">
          <p
            className="hero-eyebrow mb-4.25 flex items-center gap-2.25 font-mono text-[9px] tracking-[0.16em] text-white/90 uppercase before:size-1.75 before:shrink-0 before:rounded-full before:bg-[#dda9c2] before:shadow-[0_0_11px_rgb(164_139_255/75%)] before:content-[''] before:animate-[eyebrow-glow_3.2s_ease-in-out_infinite] max-[380px]:gap-1.75 max-[380px]:text-[8px] max-[380px]:tracking-widest motion-reduce:before:animate-none"
            data-reveal="down"
            data-section-build="type"
            style={{ "--reveal-delay": "40ms" }}
          >
            {siteIdentity.jobTitle} <span className="text-[#dda9c2]">·</span>{" "}
            {siteIdentity.location}
          </p>
          <h1
            aria-label="Darshan Bhattarai"
            className="text-[clamp(2.5rem,12.5vw,3rem)] leading-[1.13] font-normal tracking-[-0.045em] sm:text-[clamp(3rem,4.5vw,4.25rem)]"
            data-reveal="left"
            data-section-build="type"
          >
            <GlitchText text="Darshan">Darshan</GlitchText>{" "}
            <span className="hero-highlight group/hero-highlight inline-flex items-stretch border border-white/20 bg-[linear-gradient(135deg,rgba(255,255,255,.12),rgba(255,255,255,.03))] align-middle shadow-[0_0_28px_rgba(132,105,200,.2)] backdrop-blur-xl perspective-[700px] transform-3d animate-[highlight-breathe_3.8s_ease-in-out_infinite] motion-reduce:animate-none">
              <GlitchText
                text="Bhattarai"
                className="hero-depth-word py-0.5 pr-1.5 pl-2 font-sans font-extrabold tracking-[-0.055em] text-white uppercase [-webkit-text-stroke:0.75px_rgba(22,10,18,0.85)] [text-shadow:1px_1px_0_#ff91bb,2px_2px_0_#ff6aa4,3px_3px_0_#ff4d91,4px_4px_0_#ed347b,5px_5px_0_#cf2466,6px_6px_0_#a91b52,7px_7px_0_#7c153e,8px_8px_12px_rgba(0,0,0,0.55),-2px_0_rgba(241,91,104,0.85),2px_0_rgba(73,235,255,0.85)] group-hover/hero-highlight:transform-[translate3d(0,-1px,18px)_rotateX(-7deg)] group-hover/hero-highlight:before:animate-[hero-glitch-burst_420ms_steps(1,end)] group-hover/hero-highlight:after:animate-[hero-glitch-burst_420ms_steps(1,end)_40ms]"
              >
                Bhattarai
              </GlitchText>
              <span
                className="w-0.75 bg-[linear-gradient(180deg,#f15b68_0%,#efa05e_52%,#8066f4_100%)]"
                aria-hidden="true"
              />
            </span>
          </h1>

          <p
            className="mt-5 font-mono text-[13px] leading-6 text-white/65 sm:text-sm"
            data-reveal
            data-section-build="type"
            style={{ "--reveal-delay": "140ms" }}
          >
            I build full-stack web projects with React, Node.js, Express.js, and MongoDB.
          </p>

          <div
            className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-3 sm:gap-x-8 sm:gap-y-4"
          >
            <a
              href="#projects"
              className={`interactive-button ${interactiveButtonClasses} group inline-flex h-12 items-center rounded-full bg-[linear-gradient(110deg,#f15b68_0%,#efa05e_58%,#8066f4_100%)] p-px text-sm font-medium text-white`}
              data-reveal
              data-section-build="type"
              style={{ "--reveal-delay": "240ms" }}
            >
              <span className="inline-flex h-full items-center gap-2 rounded-full bg-[#08070a] px-4 sm:gap-4 sm:px-5 **:aria-hidden:inline-block **:aria-hidden:transition-transform **:aria-hidden:duration-220 group-active:**:aria-hidden:translate-x-0.5">
                View my projects <span aria-hidden="true">→</span>
              </span>
            </a>
            <a
              href="#about"
              className={`interactive-button ${interactiveButtonClasses} inline-flex h-12 items-center gap-2 rounded-full border border-white/35 bg-white/4 px-4 text-sm text-white/90 backdrop-blur-md transition-colors hover:border-white/70 hover:bg-white/10 sm:gap-3 sm:px-5`}
              data-reveal
              data-section-build="type"
              style={{ "--reveal-delay": "320ms" }}
            >
              <span className="text-[10px]" aria-hidden="true">
                ▶
              </span>
              About me
            </a>
          </div>
        </div>
      </div>

      <div
        className="relative z-10 mx-auto flex w-full max-w-260 flex-wrap items-center justify-end gap-x-6 gap-y-4 px-6 pb-7 lg:px-0"
      >
        <div className="flex shrink-0 items-center gap-5 text-white/80 max-sm:gap-1">
          <a
            href="https://www.instagram.com/darshanbhattarai850/?hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className={`${iconLinkClasses} max-sm:min-h-[44px] max-sm:min-w-[44px] max-sm:justify-center`}
            data-reveal
            data-section-build="drag"
            style={{ "--reveal-delay": "80ms" }}
            aria-label="Instagram"
          >
            <FaInstagram className="size-4" aria-hidden="true" />
          </a>
          <a
            href="https://www.facebook.com/darshan.bhattarai.892827"
            target="_blank"
            rel="noopener noreferrer"
            className={`${iconLinkClasses} max-sm:min-h-[44px] max-sm:min-w-[44px] max-sm:justify-center`}
            data-reveal
            data-section-build="drag"
            style={{ "--reveal-delay": "120ms" }}
            aria-label="Facebook"
          >
            <FaFacebookF className="size-4" aria-hidden="true" />
          </a>
          <a
            href="https://github.com/darshan-bhattarai1"
            target="_blank"
            rel="noopener noreferrer"
            className={`${iconLinkClasses} max-sm:min-h-[44px] max-sm:min-w-[44px] max-sm:justify-center`}
            data-reveal
            data-section-build="drag"
            style={{ "--reveal-delay": "160ms" }}
            aria-label="GitHub"
          >
            <SiGithub className="size-4" aria-hidden="true" />
          </a>
          <a
            href="https://www.linkedin.com/in/darshan-bhattarai-193016411/"
            target="_blank"
            rel="noopener noreferrer"
            className={`${iconLinkClasses} max-sm:min-h-[44px] max-sm:min-w-[44px] max-sm:justify-center`}
            data-reveal
            data-section-build="drag"
            style={{ "--reveal-delay": "200ms" }}
            aria-label="LinkedIn"
          >
            <FaLinkedin className="size-4" aria-hidden="true" />
          </a>
          <a
            href="mailto:darshanbhattarai2007@icloud.com"
            className={`${iconLinkClasses} max-sm:min-h-[44px] max-sm:min-w-[44px] max-sm:justify-center`}
            data-reveal
            data-section-build="drag"
            style={{ "--reveal-delay": "240ms" }}
            aria-label="Email"
          >
            <HiOutlineMail className="size-5" aria-hidden="true" />
          </a>
        </div>
      </div>
      <a
        className="absolute bottom-8.5 left-1/2 z-3 flex -translate-x-1/2 items-center gap-2.75 font-mono text-[9px] tracking-[0.18em] text-white/70 no-underline max-sm:hidden"
        href="#about"
        aria-label="Scroll to about"
        data-section-build="type"
      >
        <span>SCROLL TO EXPLORE</span>
        <i className="relative block h-px w-7.5 overflow-hidden bg-white/20 after:absolute after:inset-0 after:bg-[linear-gradient(90deg,#f15b68,#a48bff)] after:content-[''] after:animate-[scroll-cue-line_1.5s_ease-in-out_infinite] motion-reduce:after:animate-none" aria-hidden="true" />
      </a>
    </section>
  );
}
