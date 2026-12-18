import {
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
} from "react";
import { SiGithub } from "react-icons/si";
import { projects } from "../projectData.js";
import GlitchText from "./GlitchText.jsx";
import InfiniteSpiral from "./InfiniteSpiral";
import {
  freezeBuildTargetMotion,
  getBuildTargetBounds,
  isElementInViewport,
} from "./buildTargetHelpers.js";
import {
  projectBuildDimensionClasses,
  projectBuildFrameClasses,
  projectBuildHandlesClasses,
  projectBuildPointerClasses,
  projectBuildTextRevealClasses,
  sectionContentClasses,
  sectionHeadingClasses,
  sectionSurfaceClasses,
} from "./tailwindUtilities.js";
import useAfterPaintIdle from "../hooks/useAfterPaintIdle.js";

const projectsPerPage = 8;
const AeroShards = lazy(() => import("./AeroShards.jsx"));
const GhostFibers = lazy(() => import("./GhostFibers.jsx"));

const technologyImages = {
  React: "/technology-react.svg",
  "Tailwind CSS": "/technology-tailwind-css.svg",
  HTML: "/technology-html.svg",
  CSS: "/technology-css.svg",
  "Node.js": "/technology-nodejs.svg",
  "Express.js": "/technology-expressjs.svg",
  MongoDB: "/technology-mongodb.svg",
  Mongoose: "/technology-mongoose.svg",
};

const filters = [
  { value: "all", label: "All" },
  { value: "application", label: "Applications" },
  { value: "website", label: "Websites" },
  { value: "development", label: "In development" },
];

const projectCursorCrew = [
  { color: "#e5539b" },
  { color: "#1c9be6" },
  { color: "#10a37f" },
  { color: "#7c5cff" },
  { color: "#f2711c" },
  { color: "#4f46e5" },
  { color: "#f4b400" },
  { color: "#e5484d" },
  { color: "#19b6a4" },
  { color: "#65c8e8" },
  { color: "#f06292" },
  { color: "#38bdf8" },
  { color: "#34d399" },
  { color: "#c084fc" },
  { color: "#fb923c" },
  { color: "#2dd4bf" },
  { color: "#facc15" },
  { color: "#f87171" },
  { color: "#818cf8" },
  { color: "#a3e635" },
];

let activeProjectBuild;
const queuedProjectBuilds = [];

function processProjectBuildQueue() {
  if (activeProjectBuild) return;

  while (queuedProjectBuilds.length) {
    const request = queuedProjectBuilds.shift();
    activeProjectBuild = request;
    request.start(() => {
      if (activeProjectBuild !== request) return;
      activeProjectBuild = undefined;
      processProjectBuildQueue();
    });
    return;
  }
}

function enqueueProjectBuild(request) {
  queuedProjectBuilds.push(request);
  processProjectBuildQueue();
}

function cancelProjectBuild(request) {
  const queueIndex = queuedProjectBuilds.indexOf(request);
  if (queueIndex >= 0) queuedProjectBuilds.splice(queueIndex, 1);
  if (activeProjectBuild === request) activeProjectBuild = undefined;
  request.cancel();
  processProjectBuildQueue();
}

const featuredProjects = [
  {
    id: "shopbill",
    src: "/project-shopbill-preview.webp",
    alt: "ShopBill restaurant operations dashboard showing key figures and shortcuts",
    label: "ShopBill",
    imageFit: "cover",
    width: 1440,
    height: 1100,
  },
  {
    id: "nk-gupta",
    src: "/project-nk-gupta-preview.webp",
    alt: "NK Gupta Stores' Action Flame cookware set shown in the enlarged product view",
    label: "NK Gupta",
    href: "https://nk-gupta-stores.vercel.app/products",
    target: "_blank",
    imageFit: "cover",
    width: 1440,
    height: 956,
  },
  {
    id: "nawajiwan",
    src: "/nawajiwan-project-preview.webp",
    alt: "Nawajiwan Vet & Pet Clinic's current website",
    label: "Nawajiwan Vet & Pet Clinic",
    href: "https://nawajiwanvet.com.np/",
    target: "_blank",
    imageFit: "cover",
    width: 1440,
    height: 1100,
  },
  {
    id: "nawajiwan-first",
    src: "/nawajiwan-first-project-preview.webp",
    alt: "First Nawajiwan Vet website with clinic navigation and appointment booking",
    label: "Nawajiwan Vet · First Version",
    href: "https://nawajiwan-vet.vercel.app/",
    target: "_blank",
    imageFit: "cover",
    width: 1440,
    height: 1100,
  },
  {
    id: "zylex",
    src: "/project-zylex-preview.webp",
    alt: "Zylex Shop storefront with featured products",
    label: "Zylex Shop",
    href: "https://zylex-shop.vercel.app/",
    target: "_blank",
    imageFit: "cover",
    width: 1440,
    height: 1100,
  },
  {
    id: "web-smoke",
    src: "/project-websmoke-preview.webp",
    alt: "Web Smoke digital studio website",
    label: "Web Smoke",
    href: "https://websmoke.vercel.app/",
    target: "_blank",
    imageFit: "cover",
    width: 1440,
    height: 1100,
  },
  {
    id: "pokhara-adventure",
    src: "/project-pokhara-adventure-preview.webp",
    alt: "Pokhara Adventure website featuring Pokhara tourism and mountain destinations",
    label: "Pokhara Adventure",
    href: "https://pokhara-adventure.vercel.app/",
    target: "_blank",
    imageFit: "cover",
    width: 1440,
    height: 1100,
  },
];

function ProjectsAmbient() {
  const ambientRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [useWebGLFallback, setUseWebGLFallback] = useState(false);
  const idleReady = useAfterPaintIdle();

  useEffect(() => {
    const ambient = ambientRef.current;
    if (!ambient) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShouldLoad(true);
        observer.disconnect();
      }
    }, { rootMargin: "200px" });

    observer.observe(ambient);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ambientRef} className="projects-ambient-content">
      {shouldLoad && idleReady && (
        <Suspense fallback={null}>
          {useWebGLFallback ? (
            <GhostFibers
              glowColor="#8b5cf6"
              lineColor="#e9ddff"
              secondaryColor="#423453"
              layers={2}
              waves={0.7}
              twist={0.8}
              threads={24}
              density={0.6}
              thickness={0.8}
              fiberStyle="lines"
              depthOfField={0.55}
              particles={0.05}
              sparkle={0.2}
              glow={0.25}
              brightness={0.8}
              vignette={0.45}
              grain={0.02}
              mouseInteraction
              hoverEffect="focus"
              mouseStrength={0.25}
              pulseOnClick={false}
              dpr={1}
            />
          ) : (
            <AeroShards
              shardColor="#a48bff"
              accentColor="#dda9c2"
              placement="full"
              material="glass"
              markers="none"
              count={220}
              spread={0.75}
              twist={0.85}
              billow={0.45}
              speed={0.35}
              scale={0.9}
              depthOfField={0.55}
              glow={0.22}
              grain={0.015}
              vignette={0.45}
              mouseInteraction
              mouseStrength={0.2}
              pulseOnClick={false}
              holdToGather={false}
              parallax={0.2}
              dpr={1}
              onError={(error) => {
                console.error(
                  "AeroShards could not initialize; switching to GhostFibers.",
                  error,
                );
                setUseWebGLFallback(true);
              }}
            />
          )}
        </Suspense>
      )}
    </div>
  );
}

function handleCardPointerMove(event) {
  if (
    event.currentTarget.classList.contains("is-crew-building") ||
    event.pointerType !== "mouse" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const bounds = event.currentTarget.getBoundingClientRect();
  const pointerX = (event.clientX - bounds.left) / bounds.width;
  const pointerY = (event.clientY - bounds.top) / bounds.height;
  event.currentTarget.style.setProperty("--card-pointer-x", `${pointerX * 100}%`);
  event.currentTarget.style.setProperty("--card-pointer-y", `${pointerY * 100}%`);
}

function resetCardPointer(event) {
  event.currentTarget.style.setProperty("--card-pointer-x", "50%");
  event.currentTarget.style.setProperty("--card-pointer-y", "50%");
}

function playProjectAnimation(element, keyframes, duration, easing, animations) {
  return new Promise((resolve) => {
    const animation = element.animate(keyframes, {
      duration,
      easing,
      fill: "forwards",
    });
    animations.add(animation);

    const finish = () => {
      animations.delete(animation);
      resolve(animation);
    };

    animation.addEventListener("finish", finish, { once: true });
    animation.addEventListener("cancel", finish, { once: true });
  });
}

function runProjectCardBuild(
  card,
  crew,
  targets,
  onFinish,
) {
  const overlay = card.querySelector(".project-draw-outline");
  const outline = overlay?.querySelector(".project-card-outline");
  const frames = [...(overlay?.querySelectorAll(".project-build-frame") ?? [])];
  const handles = [...(overlay?.querySelectorAll(".project-build-handles") ?? [])];
  const pointers = [...card.querySelectorAll(".project-draw-pointer")];
  const dimensions = [...card.querySelectorAll(".project-build-dimension")];
  const allTargets = [...card.querySelectorAll("[data-project-build]")];
  const finishWithoutBuild = (error) => {
    console.error("Project card build animation failed.", error);
    card.classList.remove("is-crew-building");
    allTargets.forEach((target) => {
      target.classList.remove("is-building");
      target.classList.add("is-built", "is-visible");
      target.style.removeProperty("clip-path");
      target.style.removeProperty("opacity");
      target.querySelectorAll("[data-reveal]").forEach((element) => {
        element.classList.add("is-visible");
      });
    });
    onFinish();
  };
  const completedController = {
    cancel() {},
  };

  if (
    !overlay ||
    !outline ||
    !targets.length ||
    !pointers.length ||
    pointers.length !== crew.length ||
    frames.length !== crew.length ||
    handles.length !== crew.length ||
    dimensions.length !== crew.length
  ) {
    finishWithoutBuild(new Error("Project build crew could not find all card elements."));
    return completedController;
  }

  const overlayBounds = overlay.getBoundingClientRect();
  const width = overlayBounds.width;
  const height = overlayBounds.height;
  if (!width || !height) {
    finishWithoutBuild(new Error("Project build crew requires a measurable project card."));
    return completedController;
  }

  overlay.setAttribute("viewBox", `0 0 ${width} ${height}`);
  outline.setAttribute("x", "1");
  outline.setAttribute("y", "1");
  outline.setAttribute("width", `${width - 2}`);
  outline.setAttribute("height", `${height - 2}`);

  const tasksByPointer = pointers.map(() => []);
  targets.forEach((target, index) => {
    tasksByPointer[index % pointers.length].push(target);
  });

  const animations = new Set();
  const motionRestorers = new Map();
  let cancelled = false;
  const animate = (element, keyframes, duration, easing) =>
    playProjectAnimation(
      element,
      keyframes,
      duration,
      easing,
      animations,
    );

  const runPointer = async (pointerIndex) => {
    const pointer = pointers[pointerIndex];
    const frame = frames[pointerIndex];
    const corners = handles[pointerIndex];
    const dimension = dimensions[pointerIndex];
    const color = crew[pointerIndex].color;
    let pointerX = 0;
    let pointerY = 0;
    let hasVisitedTarget = false;

    pointer.style.setProperty("--cursor-color", color);
    pointer.classList.remove("is-on");

    for (const target of tasksByPointer[pointerIndex]) {
      if (cancelled) return;

      target.classList.add("is-building");
      const restoreMotion = freezeBuildTargetMotion(target);
      motionRestorers.set(target, restoreMotion);
      const targetBounds = getBuildTargetBounds(target);
      const framePadding =
        target.classList.contains("project-title-block") ||
        target.classList.contains("project-description")
          ? 14
          : 5;
      const x = Math.max(
        2,
        targetBounds.left - overlayBounds.left - framePadding,
      );
      const y = Math.max(
        2,
        targetBounds.top - overlayBounds.top - framePadding,
      );
      const frameWidth = Math.min(
        width - x - 2,
        targetBounds.width + framePadding * 2,
      );
      const frameHeight = Math.min(
        height - y - 2,
        targetBounds.height + framePadding * 2,
      );

      if (frameWidth < 2 || frameHeight < 2) {
        throw new Error("Project build target has no measurable area.");
      }

      const isTyping = target.dataset.projectBuild === "type";
      if (isTyping) {
        target.style.clipPath = "inset(0 100% 0 0)";
      } else {
        target.style.opacity = "0";
      }

      frame.setAttribute("x", `${x}`);
      frame.setAttribute("y", `${y}`);
      frame.setAttribute("width", `${frameWidth}`);
      frame.setAttribute("height", `${frameHeight}`);
      frame.setAttribute("rx", "4");
      frame.style.stroke = color;
      frame.style.strokeDashoffset = "100";
      frame.style.opacity = "0";

      const corner = Math.min(8, frameWidth / 4, frameHeight / 4);
      corners.setAttribute(
        "d",
        [
          `M ${x} ${y + corner} V ${y} H ${x + corner}`,
          `M ${x + frameWidth - corner} ${y} H ${x + frameWidth} V ${y + corner}`,
          `M ${x} ${y + frameHeight - corner} V ${y + frameHeight} H ${x + corner}`,
          `M ${x + frameWidth - corner} ${y + frameHeight} H ${x + frameWidth} V ${y + frameHeight - corner}`,
        ].join(" "),
      );
      corners.style.stroke = color;
      corners.style.strokeDashoffset = "100";
      corners.style.opacity = "0";

      const dimensionY =
        y + frameHeight + 4 + 16 <= height
          ? y + frameHeight + 4
          : Math.max(2, y - 18);
      dimension.textContent = `${Math.round(targetBounds.width)} x ${Math.round(targetBounds.height)}`;
      dimension.style.transform = `translate3d(${x}px, ${dimensionY}px, 0)`;
      dimension.style.setProperty("--cursor-color", color);
      dimension.style.opacity = "0";

      if (hasVisitedTarget) {
        pointer.classList.add("is-on");
        const travelAnimation = await animate(
          pointer,
          [
            { transform: `translate3d(${pointerX}px, ${pointerY}px, 0)` },
            { transform: `translate3d(${x}px, ${y}px, 0)` },
          ],
          160,
          "cubic-bezier(0.2, 0.7, 0.2, 1)",
        );
        if (cancelled) return;
        travelAnimation.cancel();
      } else {
        pointer.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        pointer.classList.add("is-on");
      }
      hasVisitedTarget = true;

      dimension.style.opacity = "1";
      pointer.classList.add("is-dragging");
      const frameAnimations = await Promise.all([
        animate(
          pointer,
          [
            { transform: `translate3d(${x}px, ${y}px, 0)` },
            { transform: `translate3d(${x + frameWidth}px, ${y}px, 0)` },
            {
              transform: `translate3d(${x + frameWidth}px, ${y + frameHeight}px, 0)`,
            },
            { transform: `translate3d(${x}px, ${y + frameHeight}px, 0)` },
            { transform: `translate3d(${x}px, ${y}px, 0)` },
          ],
          240,
          "linear",
        ),
        animate(
          frame,
          [
            { strokeDashoffset: 100, opacity: 1 },
            { strokeDashoffset: 0, opacity: 1 },
          ],
          240,
          "linear",
        ),
        animate(
          corners,
          [
            { strokeDashoffset: 100, opacity: 1 },
            { strokeDashoffset: 0, opacity: 1 },
          ],
          240,
          "linear",
        ),
      ]);
      if (cancelled) return;
      pointerX = x;
      pointerY = y;
      pointer.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0)`;
      frame.style.strokeDashoffset = "0";
      frame.style.opacity = "1";
      corners.style.strokeDashoffset = "0";
      corners.style.opacity = "1";
      frameAnimations.forEach((animation) => animation.cancel());
      pointer.classList.remove("is-dragging");

      let finishX;
      let finishY;
      let taskAnimations;

      if (isTyping) {
        const characterCount = target.textContent.trim().length;
        const steps = Math.max(12, Math.min(48, characterCount));
        const duration = Math.max(280, Math.min(600, 180 + characterCount * 4));
        const textY = y + frameHeight / 2;
        finishX = x + frameWidth;
        finishY = textY;
        pointer.classList.add("is-typing");
        taskAnimations = await Promise.all([
          animate(
            pointer,
            [
              { transform: `translate3d(${x}px, ${textY}px, 0)` },
              { transform: `translate3d(${finishX}px, ${finishY}px, 0)` },
            ],
            duration,
            "linear",
          ),
          animate(
            target,
            [
              { clipPath: "inset(0 100% 0 0)" },
              { clipPath: "inset(0)" },
            ],
            duration,
            `steps(${steps}, end)`,
          ),
        ]);
        pointer.classList.remove("is-typing");
      } else {
        finishX = x + frameWidth * 0.72;
        finishY = y + frameHeight * 0.72;
        pointer.classList.add("is-dragging");
        taskAnimations = await Promise.all([
          animate(
            pointer,
            [
              { transform: `translate3d(${x}px, ${y}px, 0)` },
              { transform: `translate3d(${finishX}px, ${finishY}px, 0)` },
            ],
            240,
            "cubic-bezier(0.2, 0.7, 0.2, 1)",
          ),
          animate(
            target,
            [
              { transform: "scale(0.92)", opacity: 0 },
              { transform: "scale(1)", opacity: 1 },
            ],
            240,
            "cubic-bezier(0.2, 0.7, 0.2, 1)",
          ),
        ]);
        pointer.classList.remove("is-dragging");
      }

      if (cancelled) return;
      pointerX = finishX;
      pointerY = finishY;
      pointer.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0)`;
      taskAnimations.forEach((animation) => animation.cancel());
      target.style.removeProperty("clip-path");
      target.style.removeProperty("opacity");
      motionRestorers.get(target)?.();
      motionRestorers.delete(target);
      target.classList.add("is-built");
      target.classList.remove("is-building");

      const fadeAnimations = await Promise.all([
        animate(frame, [{ opacity: 1 }, { opacity: 0 }], 90, "ease-out"),
        animate(corners, [{ opacity: 1 }, { opacity: 0 }], 90, "ease-out"),
        animate(dimension, [{ opacity: 1 }, { opacity: 0 }], 90, "ease-out"),
      ]);
      if (cancelled) return;
      frame.style.strokeDashoffset = "100";
      frame.style.opacity = "0";
      corners.style.strokeDashoffset = "100";
      corners.style.opacity = "0";
      dimension.style.opacity = "0";
      fadeAnimations.forEach((animation) => animation.cancel());
    }

    pointer.classList.remove("is-on");
  };

  const reset = (keepHidden = false) => {
    if (!keepHidden) card.classList.remove("is-crew-building");
    targets.forEach((target) => {
      target.classList.remove("is-built", "is-building");
      target.style.removeProperty("clip-path");
      target.style.removeProperty("opacity");
    });
    motionRestorers.forEach((restoreMotion) => restoreMotion());
    motionRestorers.clear();
    pointers.forEach((pointer) => {
      pointer.classList.remove("is-dragging", "is-on", "is-typing");
      pointer.style.removeProperty("transform");
    });
    [...frames, ...handles].forEach((frame) => {
      frame.style.strokeDashoffset = "100";
      frame.style.opacity = "0";
    });
    dimensions.forEach((dimension) => {
      dimension.style.opacity = "0";
      dimension.textContent = "";
      dimension.style.removeProperty("transform");
    });
  };

  card.classList.add("is-crew-building");
  card.style.setProperty("--card-pointer-x", "50%");
  card.style.setProperty("--card-pointer-y", "50%");
  Promise.all(pointers.map((_, index) => runPointer(index)))
    .then(() => {
      if (!cancelled) {
        onFinish();
      }
    })
    .catch((error) => {
      if (!cancelled) {
        animations.forEach((animation) => animation.cancel());
        reset();
        finishWithoutBuild(error);
      }
    });

  return {
    cancel: () => {
      cancelled = true;
      animations.forEach((animation) => animation.cancel());
      reset(true);
    },
  };
}

function ProjectCard({ project, index, animateBuild = false }) {
  const cardRef = useRef(null);
  const crew = projectCursorCrew;
  const [decorationsMounted, setDecorationsMounted] = useState(false);

  useEffect(() => {
    if (!animateBuild) return undefined;
    const frame = window.requestAnimationFrame(() =>
      setDecorationsMounted(true),
    );
    return () => window.cancelAnimationFrame(frame);
  }, [animateBuild]);

  useEffect(() => {
    const card = cardRef.current;
    if (
      !animateBuild ||
      !card ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    const textTargets = [
      ...card.querySelectorAll('[data-project-build="type"]'),
    ];
    textTargets
      .filter((target) => !target.classList.contains("project-description"))
      .forEach((target) => {
        target.classList.add(...projectBuildTextRevealClasses.split(" "));
      });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          target.classList.toggle("project-target-in-view", isIntersecting);
        });
      },
      { rootMargin: "-10% 0px -10% 0px", threshold: 0 },
    );
    textTargets.forEach((target) => observer.observe(target));

    return () => {
      observer.disconnect();
      textTargets.forEach((target) =>
        target.classList.remove("project-target-in-view"),
      );
    };
  }, [animateBuild]);

  useEffect(() => {
    const card = cardRef.current;
    if (
      !animateBuild ||
      !decorationsMounted ||
      !card ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    let isBuilding = false;
    let isBuilt = false;
    let buildController;
    let releaseBuild;
    let request;
    let targetScanFrame = 0;
    const eligibleTargets = new Set();
    const enqueueBuild = () => {
      if (isBuilding || isBuilt || request) return;
      const buildTargets = [...eligibleTargets].filter(
        (target) => !target.classList.contains("is-built"),
      );
      if (!buildTargets.length) return;

      card.classList.add("is-visible", "is-crew-building");
      const buildRequest = {
        start: (release) => {
          isBuilding = true;
          releaseBuild = release;
          buildController = runProjectCardBuild(
            card,
            crew,
            buildTargets,
            () => {
              isBuilding = false;
              buildController = undefined;
              request = undefined;
              buildTargets.forEach((target) => {
                eligibleTargets.delete(target);
                observer.unobserve(target);
              });
              isBuilt = !card.querySelector("[data-project-build]:not(.is-built)");
              if (isBuilt) {
                card.classList.remove("is-crew-building");
                observer.disconnect();
              }
              const finishBuild = releaseBuild;
              releaseBuild = undefined;
              finishBuild?.();
              if (!isBuilt) enqueueBuild();
            },
          );
        },
        cancel: () => {
          if (isBuilding) buildController?.cancel();
          isBuilding = false;
          request = undefined;
          releaseBuild = undefined;
          if (!card.querySelector("[data-project-build].is-built")) {
            card.classList.remove("is-crew-building");
          }
        },
      };
      request = buildRequest;
      enqueueProjectBuild(buildRequest);
    };
    const scanVisibleTargets = () => {
      if (targetScanFrame) return;
      targetScanFrame = window.requestAnimationFrame(() => {
        targetScanFrame = 0;
        if (isBuilt || !isElementInViewport(card)) return;
        card.querySelectorAll("[data-project-build]:not(.is-built)").forEach(
          (target) => {
            if (isElementInViewport(target)) eligibleTargets.add(target);
          },
        );
        enqueueBuild();
      });
    };
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting, intersectionRatio }) => {
          if (
            isIntersecting &&
            intersectionRatio > 0 &&
            !target.classList.contains("is-built")
          ) {
            eligibleTargets.add(target);
          }
        });
        enqueueBuild();
      },
      { threshold: 0 },
    );
    card.querySelectorAll("[data-project-build]").forEach((target) => {
      observer.observe(target);
    });
    window.addEventListener("scroll", scanVisibleTargets, { passive: true });
    scanVisibleTargets();
    const restartBuildOnResize = () => {
      if (isBuilt) return;
      if (request) cancelProjectBuild(request);
      buildController = undefined;
      isBuilding = false;
      releaseBuild = undefined;
      if (!card.querySelector("[data-project-build].is-built")) {
        card.classList.remove("is-crew-building");
      }
      scanVisibleTargets();
    };
    window.addEventListener("resize", restartBuildOnResize);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", restartBuildOnResize);
      window.removeEventListener("scroll", scanVisibleTargets);
      if (targetScanFrame) window.cancelAnimationFrame(targetScanFrame);
      if (request) cancelProjectBuild(request);
      buildController?.cancel();
      card.classList.remove("is-crew-building");
      card.querySelectorAll("[data-project-build]").forEach((target) => {
        target.classList.remove("is-built", "is-building");
        target.style.removeProperty("clip-path");
        target.style.removeProperty("opacity");
      });
    };
  }, [animateBuild, crew, decorationsMounted]);

  return (
    <article
      ref={cardRef}
      className="project-card group"
      data-reveal="scale"
      style={{
        "--project-accent": project.accent,
        "--reveal-delay": `${index * 100}ms`,
        "--project-entry-y": index % 2 === 0 ? "-14deg" : "14deg",
      }}
      onPointerMove={handleCardPointerMove}
      onPointerLeave={resetCardPointer}
    >
      {animateBuild && decorationsMounted && (
        <>
          <svg
            className="project-draw-outline pointer-events-none absolute inset-0 z-3 h-full w-full overflow-visible"
            viewBox="0 0 1000 600"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <rect
              className="project-card-outline fill-none stroke-[color-mix(in_srgb,var(--project-accent)_76%,white)] [stroke-dasharray:100] [stroke-dashoffset:100] stroke-[1.5px] [vector-effect:non-scaling-stroke] motion-safe:in-[.is-visible]:animate-[project-outline-write_4200ms_cubic-bezier(0.2,0.7,0.2,1)_both] [animation-delay:var(--reveal-delay,0ms)]"
              x="1"
              y="1"
              width="998"
              height="598"
              rx="22"
              ry="22"
              pathLength="100"
            />
            {crew.map((cursor) => (
              <g key={cursor.color} style={{ "--cursor-color": cursor.color }}>
                <rect
                  className={`project-build-frame ${projectBuildFrameClasses}`}
                  width="1"
                  height="1"
                  pathLength="100"
                />
                <path
                  className={`project-build-handles ${projectBuildHandlesClasses}`}
                  pathLength="100"
                />
              </g>
            ))}
          </svg>
          {crew.map((cursor) => (
            <span
              key={cursor.color}
              className={`project-draw-pointer ${projectBuildPointerClasses}`}
              aria-hidden="true"
              style={{ "--cursor-color": cursor.color }}
            >
              <svg
                className="project-cursor-crosshair"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path
                  d="M10 1.5v5M10 13.5v5M1.5 10h5M13.5 10h5"
                  fill="none"
                  stroke={cursor.color}
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <circle
                  cx="10"
                  cy="10"
                  r="3"
                  fill={cursor.color}
                  stroke="white"
                  strokeWidth="1.2"
                />
              </svg>
              <svg
                className="project-cursor-ibeam"
                viewBox="0 0 16 21"
                aria-hidden="true"
              >
                <path
                  d="M4 3h8M8 3v15M4 18h8"
                  fill="none"
                  stroke={cursor.color}
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          ))}
          {crew.map((cursor) => (
            <span
              key={cursor.color}
              className={`project-build-dimension ${projectBuildDimensionClasses}`}
              aria-hidden="true"
              style={{ "--cursor-color": cursor.color }}
            />
          ))}
        </>
      )}
      <div       className="project-card-content relative z-1 p-6.5 transform-[translateZ(14px)] transform-3d [transition:transform_420ms_cubic-bezier(0.16,1,0.3,1)] max-[700px]:p-5 [.project-card.is-crew-building:hover_&]:transform-[translateZ(14px)]">
        <div className="project-card-heading flex items-center justify-between gap-3">
          <p
            className="font-mono text-[10px] uppercase tracking-widest text-white/55"
            data-project-build="type"
          >
            {project.category}
          </p>
          <span
            className="project-status inline-flex shrink-0 items-center gap-1.75 font-mono text-[10px] uppercase tracking-widest text-[color-mix(in_srgb,var(--project-accent)_75%,white)]"
            data-project-build="type"
          >
            <i
              className="size-1.5 rounded-full bg-(--project-accent) motion-safe:animate-[status-glow_2.8s_ease-in-out_infinite]"
              aria-hidden="true"
            />
            {project.status}
          </span>
        </div>
        <h3
          className="project-title-block relative mt-5 font-['Press_Start_2P',ui-monospace,monospace] text-[clamp(1.5rem,3vw,2.6rem)] font-normal uppercase leading-[1.4] tracking-[-0.07em]"
          data-project-build="type"
        >
          <span
            className="project-title-face relative z-1 bg-clip-text text-transparent [-webkit-text-stroke:0.75px_#543b26] bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.11)_0_1px,transparent_1px_6px),repeating-linear-gradient(90deg,rgba(67,47,29,0.18)_0_1px,transparent_1px_6px),linear-gradient(180deg,#e6d09f,#ad8350)] bg-size-[8px_8px,8px_8px,100%_100%] [text-shadow:1px_1px_0_#f0d7a0,2px_2px_0_#d9b677,3px_3px_0_#c69b5e,4px_4px_0_#a97a47,5px_5px_0_#8a6038,6px_6px_0_#6c492e,7px_7px_0_#503a29,8px_8px_0_#3c3023,9px_9px_0_#2a251d,10px_10px_0_#1b1916]"
          >
            {project.name}
          </span>
          <span
            className="project-title-grass pointer-events-none absolute inset-0 z-2 block [clip-path:inset(0_0_65%)] text-[#a7e849] [-webkit-text-stroke:0.75px_#4f7027] [text-shadow:0_-1px_0_#d5ff78,0_1px_0_#5a822b]"
            aria-hidden="true"
          >
            {project.name}
          </span>
        </h3>
        <p
          className="project-description mt-3 bg-clip-text font-['Bubblegum_Sans',ui-rounded,'Avenir_Next',system-ui,sans-serif] text-[18px] leading-[1.35] tracking-[0.01em] text-transparent uppercase [-webkit-text-stroke:0.6px_#38216d] bg-[linear-gradient(125deg,#36e9ff_0%,#6957f5_18%,#d76bff_36%,#35cfff_54%,#7849ef_72%,#ed78ed_88%,#4ce6ff_100%)] bg-size-[240px_100%] bg-repeat filter-[url(#liquid-text)] [text-shadow:0_-1px_0_rgba(255,255,255,0.78),0_1px_0_#b6f7ff,0_2px_0_#39d9ff,0_3px_0_#754ce8,0_4px_0_#351765,0_5px_5px_rgba(0,0,0,0.82)] [&.is-built.project-target-in-view:not(.is-building)]:animate-[project-description-enter_650ms_cubic-bezier(0.16,1,0.3,1)_backwards] [animation-delay:var(--reveal-delay,0ms)]"
          data-project-build="type"
        >
          {project.description}
        </p>
        <div className="project-focus mt-4.5 flex flex-wrap gap-1.75">
          {project.focus.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/12 px-2.25 py-1.5 text-[10px] text-white/65 [transition:border-color_300ms_ease,color_300ms_ease,transform_300ms_ease] group-hover:border-[color-mix(in_srgb,var(--project-accent)_35%,transparent)] group-hover:text-white"
              data-project-build="type"
            >
              {technologyImages[item] && (
                <img
                  src={technologyImages[item]}
                  alt=""
                  width="16"
                  height="16"
                  className="size-4 shrink-0"
                  loading="lazy"
                />
              )}
              {item}
            </span>
          ))}
        </div>
        <div className="project-actions mt-5.25 flex flex-wrap gap-4.5">
          <a
            href={`/projects/${project.slug}/`}
            className="project-action inline-flex min-h-6 items-center gap-2 py-1 text-xs text-white/75 no-underline [transition:color_250ms_ease] hover:text-(--project-accent)"
          >
            Read the {project.name} case study <span aria-hidden="true">→</span>
          </a>
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="project-action inline-flex min-h-6 items-center gap-2 py-1 text-xs text-white no-underline [transition:color_250ms_ease] hover:text-(--project-accent)"
            >
              {project.linkLabel} <span aria-hidden="true">→</span>
            </a>
          )}
          {project.sourceUrl && (
            <a
              href={project.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-action project-source inline-flex min-h-6 items-center gap-2 py-1 text-xs text-white/75 no-underline [transition:color_250ms_ease] hover:text-(--project-accent)"
            >
              <SiGithub className="size-4" aria-hidden="true" />
              View QR Details System source on GitHub
            </a>
          )}
          {!project.url && !project.sourceUrl && (
            <span
              className="project-action project-in-progress inline-flex items-center gap-2 text-xs text-white/58 no-underline"
              data-project-build="type"
            >
              In development
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const normalizedQuery = query.trim().toLowerCase();
  const filteredProjects = projects.filter((project) => {
    const matchesFilter =
      activeFilter === "all" ||
      (activeFilter === "development"
        ? project.status === "IN DEVELOPMENT"
        : project.type === activeFilter);
    const searchableText = [
      project.name,
      project.category,
      project.description,
      ...project.focus,
    ]
      .join(" ")
      .toLowerCase();

    return matchesFilter && searchableText.includes(normalizedQuery);
  });
  const pageCount = Math.ceil(filteredProjects.length / projectsPerPage);
  const currentPage = Math.min(page, Math.max(pageCount, 1));
  const visibleProjects = filteredProjects.slice(
    (currentPage - 1) * projectsPerPage,
    currentPage * projectsPerPage,
  );
  const firstResult = filteredProjects.length
    ? (currentPage - 1) * projectsPerPage + 1
    : 0;
  const lastResult = Math.min(
    currentPage * projectsPerPage,
    filteredProjects.length,
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className={`${sectionSurfaceClasses} section-build-finished scroll-mt-28 border-t border-white/10 text-white perspective-[1500px] [&>*:not(.section-build-layer)]:relative [&>*:not(.section-build-layer)]:z-1 [&>*:not(.section-build-layer)]:transform-3d motion-reduce:[&>div:not(.section-build-layer)_h2]:animate-none`}
    >
      <div className={`${sectionContentClasses} mx-auto max-w-300 px-6 pt-16 pb-20 sm:pt-20 sm:pb-28 lg:px-0`}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2
              id="projects-title"
              aria-label="Selected work."
              className={`${sectionHeadingClasses} text-[clamp(3rem,6vw,5.5rem)] leading-none font-semibold tracking-[-0.06em]`}
              data-section-build="type"
            >
              <GlitchText text="Selected work.">Selected work.</GlitchText>
            </h2>
          </div>
          <a
            href="https://github.com/darshan-bhattarai1"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link inline-flex min-h-7 items-center py-1 text-sm text-white/65 transition-colors hover:text-[#dda9c2]"
            data-reveal="right"
            data-section-build="type"
            style={{ "--reveal-delay": "160ms" }}
          >
            More on GitHub →
          </a>
        </div>

        <div
          className="projects-showcase relative isolate grid grid-cols-[minmax(0,1.4fr)_minmax(220px,0.6fr)] items-center gap-[clamp(24px,5vw,72px)] mx-0 mt-[clamp(30px,4.5vw,58px)] mb-8 border-y border-white/10 py-4.5 pb-8 max-sm:grid-cols-1 max-sm:gap-3.5 max-sm:mt-7.5 max-sm:mb-6 max-sm:py-2.5 max-sm:pb-6"
        >
          <div
            className="projects-showcase-ambient pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-[0.24] max-sm:opacity-[0.18] *:size-full [&_.aero-shards]:size-full [&_.ghost-fibers-container]:size-full"
            aria-hidden="true"
          >
            <ProjectsAmbient />
          </div>
          <div
            className="projects-showcase-gallery relative z-1 min-w-0"
            data-section-build="drag"
          >
            <InfiniteSpiral
              items={featuredProjects}
              speed={0.28}
              radius={175}
              cardWidth={172}
              cardHeight={126}
              verticalSpacing={74}
              cardsPerTurn={4}
              centerScale={1.06}
              animationMode="all"
              className="h-[clamp(340px,35vw,430px)]! max-sm:h-85! max-sm:min-h-80"
            />
          </div>
          <div className="projects-showcase-note relative z-1 max-w-85 max-sm:max-w-110 max-sm:px-2">
            <h3 className="m-0 text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.045em]" data-section-build="type">A clinic site, a shop, and more.</h3>
            <p className="mt-4 text-sm leading-[1.7] text-white/55 max-sm:mt-2.5" data-section-build="type">
              Drag a card to open its project. Search or filter the index below
              to find a specific one.
            </p>
            <a
              href="#project-index"
              className="mt-5.5 inline-flex min-h-7 items-center gap-2.5 py-1 text-[13px] text-white/78 no-underline [transition:color_180ms_ease,gap_180ms_ease] hover:gap-3.5 hover:text-[#dda9c2] max-sm:mt-3.5"
              data-section-build="type"
            >
              Browse the project index <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div
          id="project-index"
          className="project-toolbar scroll-mt-25 flex flex-wrap items-center justify-between gap-4.5"
        >
          <div
            className="project-filters flex flex-wrap gap-1.75"
            role="group"
            aria-label="Filter projects"
          >
            {filters.map(({ value, label }) => (
              <button
                key={value}
                type="button"
                className={`project-filter cursor-pointer rounded-full border border-transparent bg-transparent px-3 py-2 font-[inherit] text-xs text-white/55 [transition:border-color_220ms_ease,color_220ms_ease,background-color_220ms_ease] hover:border-white/18 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#dda9c2] ${activeFilter === value ? "border-white/18 bg-white/[0.07] text-white" : ""}`}
                aria-pressed={activeFilter === value}
                data-section-build="type"
                onClick={() => {
                  setActiveFilter(value);
                  setPage(1);
                }}
              >
                {label}
              </button>
            ))}
          </div>
          <label className="project-search flex min-h-9.5 w-full max-w-55 items-center rounded-full border border-white/13 bg-white/2 px-3 [transition:border-color_220ms_ease] focus-within:border-white/38 max-sm:max-w-full" data-section-build="type">
            <span className="sr-only">Search projects</span>
            <input
              type="search"
              id="project-search"
              name="project-search"
              autoComplete="off"
              className="min-h-11 w-full min-w-0 border-0 bg-transparent font-[inherit] text-xs text-white outline-none placeholder:text-white/60"
              placeholder="Search projects"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
            />
          </label>
        </div>

        <p
          className="my-5 mb-3 font-mono text-[10px] text-white/65"
          aria-live="polite"
          data-section-build="type"
        >
          {filteredProjects.length
            ? `Showing ${firstResult}–${lastResult} of ${filteredProjects.length} projects`
            : "No projects match that search."}
        </p>

        <div className="project-grid grid gap-5.5 perspective-[1800px] min-[641px]:grid-cols-2 xl:gap-6.5">
          {visibleProjects.map((project, index) => (
            <ProjectCard
              key={project.name}
              project={project}
              index={index}
            />
          ))}
        </div>
        {pageCount > 1 && (
          <nav className="project-pagination mt-7.5 flex items-center justify-center gap-4.5 font-mono text-[11px] text-white/55" aria-label="Project pages">
            <button
              type="button"
              className="min-h-9 rounded-full border border-white/15 bg-transparent px-3.25 text-white [font:inherit] [transition:border-color_200ms_ease,background-color_200ms_ease] hover:not-disabled:border-white/38 hover:not-disabled:bg-white/5 disabled:cursor-not-allowed disabled:opacity-[0.38] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#dda9c2]"
              onClick={() => setPage(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Previous
            </button>
            <span className="flex items-center justify-center gap-4.5 font-mono text-[11px] text-white/55">
              Page {currentPage} of {pageCount}
            </span>
            <button
              type="button"
              className="min-h-9 rounded-full border border-white/15 bg-transparent px-3.25 text-white [font:inherit] [transition:border-color_200ms_ease,background-color_200ms_ease] hover:not-disabled:border-white/38 hover:not-disabled:bg-white/5 disabled:cursor-not-allowed disabled:opacity-[0.38] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#dda9c2]"
              onClick={() => setPage(currentPage + 1)}
              disabled={currentPage === pageCount}
            >
              Next
            </button>
          </nav>
        )}
        <p
          className="other-projects mt-8.5 flex flex-wrap items-center gap-2.5 font-mono text-[9px] tracking-[0.14em] text-white/65"
        >
          <span
            className="other-projects-label p-0 text-inherit [font:inherit] tracking-[inherit]"
            data-reveal
            data-section-build="type"
          >
            ALSO EXPLORING
          </span>
          <span className="rounded-full border border-white/9 px-2.75 py-2 font-sans text-[11px] tracking-normal text-white/72" data-reveal data-section-build="type">
            Nepal Tourism Website
          </span>
          <span className="rounded-full border border-white/9 px-2.75 py-2 font-sans text-[11px] tracking-normal text-white/72" data-reveal data-section-build="type">
            Alibaba.com Clone
          </span>
        </p>
      </div>
    </section>
  );
}
