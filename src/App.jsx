
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";
import Contact from "./components/Contact.jsx";
import GalaxyBackground from "./components/GalaxyBackground.jsx";

const TargetCursor = lazy(() => import("./components/TargetCursor.jsx"));

const revealBaseUtilities = [
  "[html.motion-ready_&]:pointer-events-none",
  "[html.motion-ready_&]:opacity-0",
  "[html.motion-ready_&]:[transform:perspective(1000px)_translate3d(0,34px,-42px)_scale(0.97)]",
  "[html.motion-ready_&]:[transition:opacity_780ms_cubic-bezier(0.16,1,0.3,1),transform_900ms_cubic-bezier(0.16,1,0.3,1)]",
  "[html.motion-ready_&]:[transition-delay:var(--reveal-delay,0ms)]",
  "[html.motion-ready_&]:will-change-[opacity,transform]",
  "[html.motion-ready_&.is-visible]:pointer-events-auto",
  "[html.motion-ready_&.is-visible]:opacity-100",
  "[html.motion-ready_&.is-visible.is-visible]:[transform:none]",
  "[html.motion-ready_&.is-visible]:will-change-auto",
  "max-[640px]:[html.motion-ready_&]:[transform:perspective(800px)_translate3d(0,28px,-20px)_scale(0.97)]",
  "max-[640px]:[html.motion-ready_&[data-reveal=left]]:[transform:perspective(800px)_translate3d(-28px,0,-20px)_scale(0.97)]",
  "max-[640px]:[html.motion-ready_&[data-reveal=right]]:[transform:perspective(800px)_translate3d(28px,0,-20px)_scale(0.97)]",
  "max-[640px]:[html.motion-ready_&[data-reveal=down]]:[transform:perspective(800px)_translate3d(0,-22px,-18px)_scale(0.97)]",
  "max-[640px]:[html.motion-ready_&[data-reveal=scale]]:[transform:perspective(800px)_translate3d(0,22px,-24px)_scale(0.95)]",
];
const revealDirectionUtilities = {
  left: "[html.motion-ready_&[data-reveal=left]]:[transform:perspective(1000px)_translate3d(-34px,0,-36px)_scale(0.97)]",
  right:
    "[html.motion-ready_&[data-reveal=right]]:[transform:perspective(1000px)_translate3d(34px,0,-36px)_scale(0.97)]",
  down: "[html.motion-ready_&[data-reveal=down]]:[transform:perspective(1000px)_translate3d(0,-26px,-34px)_scale(0.97)]",
  scale:
    "[html.motion-ready_&[data-reveal=scale]]:[transform:perspective(1000px)_translate3d(0,24px,-46px)_scale(0.94)]",
};
const linkFocusUtilities = [
  "focus-visible:rounded",
  "focus-visible:outline-2",
  "focus-visible:outline-[#dda9c2]",
  "focus-visible:outline-offset-4",
  "focus-visible:shadow-[0_0_18px_rgba(221,169,194,0.28)]",
].join(" ");

function applyRevealUtilities(node) {
  if (!(node instanceof Element)) return;
  const links = [
    ...(node.matches("a") ? [node] : []),
    ...node.querySelectorAll("a"),
  ];
  links.forEach((link) => link.classList.add(...linkFocusUtilities.split(" ")));
  const targets = [
    ...(node.matches("[data-reveal]") ? [node] : []),
    ...node.querySelectorAll("[data-reveal]"),
  ];

  targets.forEach((element) => {
    if (element.classList.contains("tailwind-reveal-ready")) return;
    if (element.closest(".section-build-area")) return;
    element.classList.add(
      "tailwind-reveal-ready",
      ...revealBaseUtilities,
      ...(revealDirectionUtilities[element.dataset.reveal]?.split(" ") ?? []),
    );
  });
}

function App() {
  const progressRef = useRef(null);
  const [introEligible] = useState(
    () =>
      typeof window !== "undefined" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      (!window.location.hash || window.location.hash === "#home"),
  );
  const [IntroOverlay, setIntroOverlay] = useState(null);
  const [scrollReady, setScrollReady] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [hasFinePointer, setHasFinePointer] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const syncFinePointer = () => setHasFinePointer(finePointer.matches);

    syncFinePointer();
    finePointer.addEventListener("change", syncFinePointer);
    return () => finePointer.removeEventListener("change", syncFinePointer);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const finishIntro = () => root.classList.remove("intro-pending");
    window.addEventListener("portfolio:intro-finished", finishIntro);

    if (!introEligible) {
      finishIntro();
      return () =>
        window.removeEventListener("portfolio:intro-finished", finishIntro);
    }

    let cancelled = false;
    import("./components/IntroOverlay.jsx")
      .then(({ default: IntroOverlayComponent }) => {
        if (!cancelled) setIntroOverlay(() => IntroOverlayComponent);
      })
      .catch((error) => {
        if (!cancelled) {
          console.error(
            "The intro could not load; showing the portfolio instead.",
            error,
          );
          finishIntro();
        }
      });

    return () => {
      cancelled = true;
      window.removeEventListener("portfolio:intro-finished", finishIntro);
    };
  }, [introEligible]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    let cancelled = false;
    let cleanup;

    Promise.all([
      import("lenis"),
      import("gsap"),
      import("gsap/ScrollTrigger"),
    ])
      .then(([lenisModule, gsapModule, scrollTriggerModule]) => {
        if (cancelled) return;

        const Lenis = lenisModule.default;
        const { gsap } = gsapModule;
        const { ScrollTrigger } = scrollTriggerModule;
        gsap.registerPlugin(ScrollTrigger);

        const prefersReducedMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        const isLargeScreen = window.matchMedia("(min-width: 1024px)").matches;
        const lenis = new Lenis({
          autoRaf: false,
          anchors: true,
          lerp: prefersReducedMotion ? 1 : isLargeScreen ? 0.15 : 0.17,
          smoothWheel: false,
        });
        const updateScrollTrigger = () => ScrollTrigger.update();
        const updateLenis = (time) => lenis.raf(time * 1000);

        lenis.on("scroll", updateScrollTrigger);
        gsap.ticker.add(updateLenis);
        gsap.ticker.lagSmoothing(0);
        cleanup = () => {
          gsap.ticker.remove(updateLenis);
          gsap.ticker.lagSmoothing(500, 33);
          lenis.off("scroll", updateScrollTrigger);
          lenis.destroy();
        };
        setScrollReady(true);
      })
      .catch((error) => {
        if (!cancelled) {
          console.error(
            "Smooth scrolling could not initialize; native scrolling will remain active.",
            error,
          );
          setScrollReady(true);
        }
      });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const syncMotionPreference = () => {
      root.classList.toggle("motion-ready", !motionPreference.matches);
    };
    applyRevealUtilities(document.body);
    const mutationObserver = new MutationObserver((records) => {
      records.forEach(({ addedNodes }) => {
        addedNodes.forEach(applyRevealUtilities);
      });
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });
    motionPreference.addEventListener("change", syncMotionPreference);
    syncMotionPreference();

    let frame = 0;
    const revealVisibleTargets = () => {
      frame = 0;
      const revealThreshold = window.innerHeight * 0.9;

      document
        .querySelectorAll("[data-reveal]:not(.is-visible)")
        .forEach((element) => {
          if (element.closest(".section-build-area")) return;

          const bounds = element.getBoundingClientRect();
          if (
            element.closest("header") ||
            (bounds.top <= revealThreshold && bounds.bottom > 0)
          ) {
            element.classList.add("is-visible");
          }
        });
    };
    const scheduleRevealCheck = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(revealVisibleTargets);
    };

    window.addEventListener("scroll", scheduleRevealCheck, { passive: true });
    window.addEventListener("resize", scheduleRevealCheck);
    scheduleRevealCheck();

    return () => {
      mutationObserver.disconnect();
      motionPreference.removeEventListener("change", syncMotionPreference);
      window.removeEventListener("scroll", scheduleRevealCheck);
      window.removeEventListener("resize", scheduleRevealCheck);
      if (frame) window.cancelAnimationFrame(frame);
      root.classList.remove("motion-ready");
    };
  }, []);

  useEffect(() => {
    const progress = progressRef.current;
    if (!progress) return undefined;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let frame = 0;
    const updateProgress = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const scrollableHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const percentage = Math.min(
          1,
          Math.max(0, scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0),
        );
        progress.style.transform = `scaleX(${percentage})`;
        const heroImage = document.querySelector(".hero-image");
        if (heroImage && !reducedMotionQuery.matches) {
          const parallaxOffset = Math.min(
            Math.max(window.scrollY, 0) * 0.12,
            window.innerHeight * 0.1,
          );
          heroImage.style.setProperty(
            "--hero-scroll-y",
            `${parallaxOffset}px`,
          );
        }
        frame = 0;
      });
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="relative min-h-svh bg-[#09090d] text-white antialiased">
      <div
        ref={progressRef}
        className="page-scroll-progress pointer-events-none fixed inset-x-0 top-0 z-60 h-0.75 origin-left bg-[linear-gradient(90deg,#f15b68,#efa05e_55%,#9a7cff)] shadow-[0_0_14px_rgba(241,91,104,0.45)] transform-[scaleX(0)] will-change-transform [transition:box-shadow_300ms_ease] after:absolute after:inset-y-0 after:right-0 after:w-13.75 after:bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.7))] after:blur-[3px] after:content-['']"
        aria-hidden="true"
      />
      {introEligible && IntroOverlay && (
        <IntroOverlay canDismiss={scrollReady} />
      )}
      <div className="portfolio-content">
        <GalaxyBackground />
        <Navbar />
        {hasFinePointer && (
          <Suspense fallback={null}>
            <TargetCursor
              targetSelector="a, button, [role='button']"
              cursorColorOnTarget="#dda9c2"
              spinDuration={2.4}
              hideDefaultCursor
              parallaxOn
            />
          </Suspense>
        )}

        <main className="relative z-10 overflow-x-clip">
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Contact />
        </main>
      </div>
    </div>
  );
}

export default App;
