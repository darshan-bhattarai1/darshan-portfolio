import { useEffect, useRef, useState } from "react";
import {
  projectBuildDimensionClasses,
  projectBuildFrameClasses,
  projectBuildHandlesClasses,
  projectBuildPointerClasses,
  sectionBuildTextRevealClasses,
} from "./tailwindUtilities.js";
import {
  freezeBuildTargetMotion,
  getBuildTargetBounds,
} from "./buildTargetHelpers.js";

const cursorCrew = [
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

function playAnimation(
  element,
  keyframes,
  duration,
  easing,
  animations,
  taskAnimations,
) {
  return new Promise((resolve) => {
    const animation = element.animate(keyframes, {
      duration,
      easing,
      fill: "forwards",
    });
    animations.add(animation);
    taskAnimations?.add(animation);

    const finish = () => {
      animations.delete(animation);
      taskAnimations?.delete(animation);
      resolve(animation);
    };

    animation.addEventListener("finish", finish, { once: true });
    animation.addEventListener("cancel", finish, { once: true });
  });
}

function runSectionBuild(
  section,
  layer,
  cursors,
  targets,
  isInViewport,
  cursorOffset,
  onComplete,
  onError,
) {
  const overlay = layer.querySelector(".section-build-outline");
  const frames = [...layer.querySelectorAll(".project-build-frame")];
  const handles = [...layer.querySelectorAll(".project-build-handles")];
  const pointers = [...layer.querySelectorAll(".project-draw-pointer")];
  const dimensions = [...layer.querySelectorAll(".project-build-dimension")];
  const overlayBounds = overlay?.getBoundingClientRect();
  const width = overlayBounds?.width ?? 0;
  const height = overlayBounds?.height ?? 0;
  const pace =
    section.id === "projects"
      ? {
          travel: 150,
          frame: 220,
          drag: 220,
          fade: 85,
          typeMin: 220,
          typeBase: 150,
          typePerCharacter: 3,
          typeMax: 450,
        }
      : {
          travel: 180,
          frame: 250,
          drag: 240,
          fade: 90,
          typeMin: 250,
          typeBase: 170,
          typePerCharacter: 3,
          typeMax: 500,
        };

  if (
    !overlay ||
    !targets.length ||
    pointers.length !== cursors.length ||
    frames.length !== cursors.length ||
    handles.length !== cursors.length ||
    dimensions.length !== cursors.length ||
    !width ||
    !height
  ) {
    onError(new Error("Section build animation could not measure its elements."));
    return () => {};
  }

  overlay.setAttribute("viewBox", `0 0 ${width} ${height}`);

  const tasksByCursor = pointers.map(() => []);
  targets.forEach((target, index) => {
    tasksByCursor[(index + cursorOffset) % pointers.length].push(target);
  });

  const animations = new Set();
  const activeTasks = new Map();
  const motionRestorers = new Map();
  const pausedTasks = new Set();
  const syncTaskPlayback = () => {
    activeTasks.forEach((taskAnimations, target) => {
      if (isInViewport(target)) {
        if (pausedTasks.delete(target)) {
          taskAnimations.forEach((animation) => {
            if (animation.playState === "paused") animation.play();
          });
        }
      } else if (!pausedTasks.has(target)) {
        taskAnimations.forEach((animation) => {
          if (
            animation.playState === "running" ||
            animation.playState === "pending"
          ) {
            animation.pause();
          }
        });
        pausedTasks.add(target);
      }
    });
  };
  const stopWatchingViewport = () => {
    window.removeEventListener("scroll", syncTaskPlayback);
    window.removeEventListener("resize", syncTaskPlayback);
  };
  window.addEventListener("scroll", syncTaskPlayback, { passive: true });
  window.addEventListener("resize", syncTaskPlayback);
  let cancelled = false;
  const animate = (element, keyframes, duration, easing, taskAnimations) =>
    playAnimation(element, keyframes, duration, easing, animations, taskAnimations);

  const runCursor = async (cursorIndex) => {
    const pointer = pointers[cursorIndex];
    const frame = frames[cursorIndex];
    const corners = handles[cursorIndex];
    const dimension = dimensions[cursorIndex];
    const color = cursors[cursorIndex].color;
    let pointerX = 0;
    let pointerY = 0;
    let hasVisitedTarget = false;
    const completedTargets = [];

    pointer.style.setProperty("--cursor-color", color);
    pointer.classList.remove("is-on");

    for (const target of tasksByCursor[cursorIndex]) {
      if (cancelled || !isInViewport(target)) {
        pointer.classList.remove("is-on");
        return completedTargets;
      }

      const isTyping = target.dataset.sectionBuild === "type";
      target.classList.add("is-building");
      const restoreMotion = freezeBuildTargetMotion(target);
      motionRestorers.set(target, restoreMotion);
      target.classList.add("is-visible");
      const taskAnimations = new Set();
      activeTasks.set(target, taskAnimations);
      const animateTask = (element, keyframes, duration, easing) => {
        const animation = animate(
          element,
          keyframes,
          duration,
          easing,
          taskAnimations,
        );
        if (!isInViewport(target)) {
          taskAnimations.forEach((activeAnimation) => {
            if (
              activeAnimation.playState === "running" ||
              activeAnimation.playState === "pending"
            ) {
              activeAnimation.pause();
            }
          });
          pausedTasks.add(target);
        }
        return animation;
      };
      const targetBounds = getBuildTargetBounds(target);
      const framePadding = target.dataset.sectionBuild === "type" ? 14 : 5;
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
        throw new Error("Section build target has no measurable area.");
      }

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
        const travelAnimation = await animateTask(
          pointer,
          [
            { transform: `translate3d(${pointerX}px, ${pointerY}px, 0)` },
            { transform: `translate3d(${x}px, ${y}px, 0)` },
          ],
          pace.travel,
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
        animateTask(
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
          pace.frame,
          "linear",
        ),
        animateTask(
          frame,
          [
            { strokeDashoffset: 100, opacity: 1 },
            { strokeDashoffset: 0, opacity: 1 },
          ],
          pace.frame,
          "linear",
        ),
        animateTask(
          corners,
          [
            { strokeDashoffset: 100, opacity: 1 },
            { strokeDashoffset: 0, opacity: 1 },
          ],
          pace.frame,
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
      let targetAnimations;
      if (isTyping) {
        const characterCount = target.textContent.trim().length;
        const duration = Math.max(
          pace.typeMin,
          Math.min(
            pace.typeMax,
            pace.typeBase + characterCount * pace.typePerCharacter,
          ),
        );
        const textY = y + frameHeight / 2;
        finishX = x + frameWidth;
        finishY = textY;
        pointer.classList.add("is-typing");
        targetAnimations = await Promise.all([
          animateTask(
            pointer,
            [
              { transform: `translate3d(${x}px, ${textY}px, 0)` },
              { transform: `translate3d(${finishX}px, ${finishY}px, 0)` },
            ],
            duration,
            "linear",
          ),
          animateTask(
            target,
            [
              { clipPath: "inset(0 100% 0 0)" },
              { clipPath: "inset(0)" },
            ],
            duration,
            `steps(${Math.max(12, Math.min(48, characterCount))}, end)`,
          ),
        ]);
        pointer.classList.remove("is-typing");
      } else {
        finishX = x + frameWidth * 0.72;
        finishY = y + frameHeight * 0.72;
        pointer.classList.add("is-dragging");
        targetAnimations = await Promise.all([
          animateTask(
            pointer,
            [
              { transform: `translate3d(${x}px, ${y}px, 0)` },
              { transform: `translate3d(${finishX}px, ${finishY}px, 0)` },
            ],
            pace.drag,
            "cubic-bezier(0.2, 0.7, 0.2, 1)",
          ),
          animateTask(
            target,
            [
              { transform: "scale(0.94)", opacity: 0 },
              { transform: "scale(1)", opacity: 1 },
            ],
            pace.drag,
            "cubic-bezier(0.2, 0.7, 0.2, 1)",
          ),
        ]);
        pointer.classList.remove("is-dragging");
      }

      if (cancelled) return;
      pointerX = finishX;
      pointerY = finishY;
      pointer.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0)`;
      targetAnimations.forEach((animation) => animation.cancel());
      target.style.removeProperty("clip-path");
      target.style.removeProperty("opacity");
      motionRestorers.get(target)?.();
      motionRestorers.delete(target);
      target.classList.add("is-built");
      target.classList.remove("is-building");

      const fadeAnimations = await Promise.all([
        animateTask(frame, [{ opacity: 1 }, { opacity: 0 }], pace.fade, "ease-out"),
        animateTask(corners, [{ opacity: 1 }, { opacity: 0 }], pace.fade, "ease-out"),
        animateTask(
          dimension,
          [{ opacity: 1 }, { opacity: 0 }],
          pace.fade,
          "ease-out",
        ),
      ]);
      if (cancelled) return;
      frame.style.strokeDashoffset = "100";
      frame.style.opacity = "0";
      corners.style.strokeDashoffset = "100";
      corners.style.opacity = "0";
      dimension.style.opacity = "0";
      fadeAnimations.forEach((animation) => animation.cancel());
      activeTasks.delete(target);
      pausedTasks.delete(target);
      completedTargets.push(target);
      target
        .querySelectorAll("[data-reveal]")
        .forEach((element) => element.classList.add("is-visible"));
    }

    pointer.classList.remove("is-on");
    return completedTargets;
  };

  const reset = () => {
    cancelled = true;
    stopWatchingViewport();
    animations.forEach((animation) => animation.cancel());
    activeTasks.clear();
    pausedTasks.clear();
    section.classList.remove("section-build-active");
    targets.forEach((target) => {
      target.classList.remove("is-built", "is-building");
      target.style.removeProperty("clip-path");
      target.style.removeProperty("opacity");
      target.style.removeProperty("transform");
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

  Promise.all(pointers.map((_, index) => runCursor(index)))
    .then((completedByCursor) => {
      if (!cancelled) {
        stopWatchingViewport();
        onComplete(completedByCursor.flat());
      }
    })
    .catch((error) => {
      if (!cancelled) {
        reset();
        onError(error);
      }
    });

  return reset;
}

export default function SectionBuildAnimation({ rootSelector = "section" } = {}) {
  const layerRef = useRef(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setIsMounted(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const layer = layerRef.current;
    const section = layer?.closest(rootSelector);
    if (
      !isMounted ||
      !layer ||
      !section ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    const targets = [...section.querySelectorAll("[data-section-build]")].filter(
      (target) => {
        const bounds = target.getBoundingClientRect();
        return bounds.width > 0 && bounds.height > 0;
      },
    );
    if (!targets.length) {
      console.error("Section build animation has no measurable targets.");
      section.classList.add("section-build-finished");
      section
        .querySelectorAll("[data-reveal]")
        .forEach((target) => target.classList.add("is-visible"));
      return undefined;
    }

    const textTargets = targets.filter(
      (target) => target.dataset.sectionBuild === "type",
    );
    textTargets.forEach((target) => {
      target.classList.add(...sectionBuildTextRevealClasses.split(" "));
    });
    const textVisibilityObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          target.classList.toggle("section-target-in-view", isIntersecting);
        });
      },
      { rootMargin: "-10% 0px -10% 0px", threshold: 0 },
    );
    textTargets.forEach((target) => textVisibilityObserver.observe(target));

    let stopBuild = () => {};
    let batchFrame = 0;
    let batchActive = false;
    let activeBatch = [];
    let disposed = false;
    let failed = false;
    let buildStep = 0;
    let queue = [];
    const pending = new Set(targets);
    const queued = new Set();
    const inProgress = new Set();
    const isInViewport = (target) => {
      const bounds = target.getBoundingClientRect();
      const visibleWidth =
        Math.min(bounds.right, window.innerWidth) - Math.max(bounds.left, 0);
      const visibleHeight =
        Math.min(bounds.bottom, window.innerHeight) - Math.max(bounds.top, 0);
      return (
        bounds.width > 0 &&
        bounds.height > 0 &&
        visibleWidth >= Math.min(bounds.width * 0.5, window.innerWidth * 0.8) &&
        visibleHeight >= Math.min(bounds.height * 0.4, window.innerHeight * 0.6)
      );
    };
    const finishWithoutAnimation = (error) => {
      if (error) console.error("Section build animation failed.", error);
      failed = true;
      stopBuild();
      stopBuild = () => {};
      section.classList.remove("section-build-active");
      section.classList.add("section-build-finished");
      section
        .querySelectorAll("[data-reveal]")
        .forEach((target) => target.classList.add("is-visible"));
      targets.forEach((target) => target.classList.add("is-visible"));
    };
    const processQueue = () => {
      batchFrame = 0;
      if (disposed || failed || batchActive) return;

      pending.forEach((target) => {
        if (isInViewport(target) && !queued.has(target) && !inProgress.has(target)) {
          queued.add(target);
          queue.push(target);
        }
      });
      queue = queue.filter((target) => {
        if (!pending.has(target) || !isInViewport(target)) {
          queued.delete(target);
          return false;
        }
        return true;
      });

      const batch = [];
      while (queue.length && batch.length < cursorCrew.length) {
        const target = queue.shift();
        queued.delete(target);
        if (!pending.has(target) || !isInViewport(target)) continue;
        inProgress.add(target);
        batch.push(target);
      }

      if (!batch.length) return;

      batchActive = true;
      activeBatch = batch;
      section.classList.add("section-build-active");
      stopBuild = runSectionBuild(
        section,
        layer,
        cursorCrew,
        batch,
        isInViewport,
        buildStep++ % cursorCrew.length,
        (completedTargets) => {
          if (disposed || failed) return;

          completedTargets.forEach((target) => {
            pending.delete(target);
          });
          batch.forEach((target) => {
            inProgress.delete(target);
            if (
              pending.has(target) &&
              isInViewport(target) &&
              !queued.has(target)
            ) {
              queued.add(target);
              queue.push(target);
            }
          });
          stopBuild = () => {};
          batchActive = false;
          activeBatch = [];

          if (!pending.size) {
            section.classList.remove("section-build-active");
            section.classList.add("section-build-finished");
            return;
          }

          scheduleBatch();
        },
        finishWithoutAnimation,
      );
    };
    const scheduleBatch = () => {
      if (disposed || failed || batchActive || batchFrame) return;
      batchFrame = window.requestAnimationFrame(processQueue);
    };
    const onViewportResize = () => {
      if (batchActive) {
        stopBuild();
        stopBuild = () => {};
        activeBatch.forEach((target) => inProgress.delete(target));
        activeBatch = [];
        batchActive = false;
      }
      scheduleBatch();
    };
    const startBuild = () => {
      window.addEventListener("scroll", scheduleBatch, { passive: true });
      window.addEventListener("resize", onViewportResize);
      scheduleBatch();
    };
    const onIntroFinished = () => {
      window.removeEventListener("portfolio:intro-finished", onIntroFinished);
      startBuild();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (document.querySelector(".site-intro")) {
          window.addEventListener(
            "portfolio:intro-finished",
            onIntroFinished,
            { once: true },
          );
        } else {
          startBuild();
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(section);
    return () => {
      textVisibilityObserver.disconnect();
      textTargets.forEach((target) =>
        target.classList.remove("section-target-in-view"),
      );
      observer.disconnect();
      window.removeEventListener("scroll", scheduleBatch);
      window.removeEventListener("resize", onViewportResize);
      window.removeEventListener("portfolio:intro-finished", onIntroFinished);
      if (batchFrame) window.cancelAnimationFrame(batchFrame);
      disposed = true;
      stopBuild();
    };
  }, [isMounted, rootSelector]);

  if (!isMounted) return null;

  return (
    <div
      ref={layerRef}
      className="section-build-layer pointer-events-none absolute inset-0 z-20 overflow-hidden"
      aria-hidden="true"
    >
      <svg
        className="section-build-outline absolute inset-0 h-full w-full overflow-visible"
        viewBox="0 0 1000 800"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {cursorCrew.map((cursor) => (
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
      {cursorCrew.map((cursor) => (
        <span
          key={cursor.color}
          className={`project-draw-pointer ${projectBuildPointerClasses}`}
          style={{ "--cursor-color": cursor.color }}
        >
          <svg
            className="project-cursor-arrow"
            viewBox="0 0 16 21"
            aria-hidden="true"
          >
            <path
              d="M1 1v18l5-5 4 6 2-1.3-3.7-6.2 6.7-.5z"
              fill={cursor.color}
              stroke="white"
              strokeWidth="1.4"
              strokeLinejoin="round"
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
      {cursorCrew.map((cursor) => (
        <span
          key={cursor.color}
          className={`project-build-dimension ${projectBuildDimensionClasses}`}
          style={{ "--cursor-color": cursor.color }}
        />
      ))}
    </div>
  );
}
