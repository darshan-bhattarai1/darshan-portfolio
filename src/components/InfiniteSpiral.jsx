import { useLayoutEffect, useRef } from "react";
import { createResponsiveImageSrcSet } from "../responsiveImageSources.js";

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const modulo = (value, divisor) => ((value % divisor) + divisor) % divisor;

export default function InfiniteSpiral({
  items = [],
  speed = 0.2,
  direction = "up",
  animationMode = "all",
  radius = 175,
  cardWidth = 172,
  cardHeight = 126,
  verticalSpacing = 72,
  perspective = 1100,
  cardsPerTurn = 5,
  rotation = 0,
  cardTilt = 0,
  cardRadius = 8,
  centerScale = 1.08,
  pauseOnHover = true,
  imageFit = "cover",
  className = "",
}) {
  const rootRef = useRef(null);
  const cardRefs = useRef([]);
  const drawRef = useRef(() => {});
  const progressRef = useRef(0);
  const targetProgressRef = useRef(0);
  const draggingRef = useRef(false);
  const hoveredRef = useRef(false);
  const movedRef = useRef(false);
  const lastPointerYRef = useRef(0);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || items.length === 0) return undefined;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const autoEnabled = animationMode === "auto" || animationMode === "all";
    const scrollEnabled =
      animationMode === "scroll" || animationMode === "all";
    const directionMultiplier = direction === "down" ? -1 : 1;
    let bounds = root.getBoundingClientRect();
    let lastScrollY = window.scrollY;
    let previousTime = performance.now();
    let frame = 0;
    let visible = true;

    const draw = () => {
      const count = items.length;
      const half = count / 2;
      const width = Math.max(bounds.width, 1);
      const height = Math.max(bounds.height, 1);
      const fit = Math.min(
        1,
        width / (cardWidth * 2.8),
        height / (cardHeight * 3.2),
      );
      const responsiveRadius = Math.min(radius, width * 0.38) * fit;

      cardRefs.current.forEach((card, index) => {
        if (!card) return;

        const offset = modulo(index - progressRef.current + half, count) - half;
        const angle = offset * (360 / Math.max(cardsPerTurn, 1)) + rotation;
        const radians = (angle * Math.PI) / 180;
        const x = Math.sin(radians) * responsiveRadius;
        const z = Math.cos(radians) * responsiveRadius;
        const edge = clamp(Math.abs(offset) / Math.max(half, 1), 0, 1);
        const edgeFade = clamp((half - Math.abs(offset)) / 0.75, 0, 1);
        const smoothEdgeFade = edgeFade * edgeFade * (3 - 2 * edgeFade);
        const focus = 1 - edge;
        const scale = (1 + (centerScale - 1) * focus) * fit;
        const opacity =
          (1 - Math.max(0, edge - 0.72) * 0.55) * smoothEdgeFade;

        card.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${offset * verticalSpacing * fit}px, ${z}px) rotateY(${Math.sin(radians) * -10}deg) rotateZ(${cardTilt}deg) scale(${scale})`;
        card.style.opacity = opacity.toFixed(3);
        card.style.zIndex = String(Math.round(z + responsiveRadius) + index);
        card.style.pointerEvents = opacity > 0.35 ? "auto" : "none";
      });
    };
    drawRef.current = draw;

    const stopFrame = () => {
      if (!frame) return;
      window.cancelAnimationFrame(frame);
      frame = 0;
    };

    const animate = (time) => {
      frame = 0;
      const delta = Math.min((time - previousTime) / 1000, 0.05);
      previousTime = time;

      if (
        autoEnabled &&
        !reducedMotion.matches &&
        visible &&
        !draggingRef.current &&
        !(pauseOnHover && hoveredRef.current)
      ) {
        targetProgressRef.current += speed * directionMultiplier * delta;
      }

      if (reducedMotion.matches) {
        progressRef.current = targetProgressRef.current;
      } else {
        const blend = 1 - Math.exp(-delta * 4.5);
        progressRef.current +=
          (targetProgressRef.current - progressRef.current) * blend;
      }

      draw();
      if (visible && !reducedMotion.matches) {
        frame = window.requestAnimationFrame(animate);
      }
    };

    const scheduleFrame = () => {
      if (frame || !visible || reducedMotion.matches) return;
      frame = window.requestAnimationFrame(animate);
    };

    const updateWithoutMotion = () => {
      if (!reducedMotion.matches) {
        scheduleFrame();
        return;
      }

      progressRef.current = targetProgressRef.current;
      draw();
    };

    const handleScroll = () => {
      const nextScrollY = window.scrollY;
      const scrollDelta = nextScrollY - lastScrollY;
      lastScrollY = nextScrollY;
      if (!scrollEnabled || !visible || scrollDelta === 0) return;

      targetProgressRef.current += clamp(
        (scrollDelta * Math.max(speed, 0)) /
          Math.max(verticalSpacing * 2.8, 1),
        -0.8,
        0.8,
      );
      updateWithoutMotion();
    };

    const resizeObserver = new ResizeObserver(() => {
      bounds = root.getBoundingClientRect();
      updateWithoutMotion();
    });
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) updateWithoutMotion();
      else stopFrame();
    });
    const handleMotionChange = () => {
      if (reducedMotion.matches) {
        stopFrame();
        progressRef.current = targetProgressRef.current;
        draw();
      } else {
        previousTime = performance.now();
        scheduleFrame();
      }
    };

    resizeObserver.observe(root);
    intersectionObserver.observe(root);
    window.addEventListener("scroll", handleScroll, { passive: true });
    reducedMotion.addEventListener("change", handleMotionChange);
    draw();
    scheduleFrame();

    return () => {
      stopFrame();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("scroll", handleScroll);
      reducedMotion.removeEventListener("change", handleMotionChange);
      drawRef.current = () => {};
    };
  }, [
    animationMode,
    cardHeight,
    cardTilt,
    cardWidth,
    cardsPerTurn,
    centerScale,
    direction,
    items,
    pauseOnHover,
    radius,
    rotation,
    speed,
    verticalSpacing,
  ]);

  const stopDragging = (event) => {
    if (!draggingRef.current) return;

    draggingRef.current = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    event.currentTarget.style.cursor = "grab";
  };

  return (
    <div
      ref={rootRef}
      className={`infinite-spiral relative h-full min-h-[340px] w-full touch-pan-y select-none overflow-hidden ${className}`.trim()}
      style={{
        perspective: `${perspective}px`,
        "--spiral-card-width": `${cardWidth}px`,
        "--spiral-card-height": `${cardHeight}px`,
        "--spiral-card-radius": `${cardRadius}px`,
        cursor:
          animationMode === "drag" || animationMode === "all"
            ? "grab"
            : "default",
      }}
      onMouseEnter={() => {
        hoveredRef.current = true;
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
      }}
      onPointerDown={(event) => {
        if (
          (animationMode !== "drag" && animationMode !== "all") ||
          event.pointerType !== "mouse" ||
          event.button !== 0
        ) {
          return;
        }

        draggingRef.current = true;
        movedRef.current = false;
        lastPointerYRef.current = event.clientY;
        event.currentTarget.setPointerCapture(event.pointerId);
        event.currentTarget.style.cursor = "grabbing";
      }}
      onPointerMove={(event) => {
        if (!draggingRef.current) return;

        const pointerDelta = event.clientY - lastPointerYRef.current;
        lastPointerYRef.current = event.clientY;
        if (Math.abs(pointerDelta) > 1) movedRef.current = true;
        targetProgressRef.current -= pointerDelta / Math.max(verticalSpacing, 1);
        progressRef.current = targetProgressRef.current;
        drawRef.current();
      }}
      onPointerUp={stopDragging}
      onPointerCancel={stopDragging}
      onClickCapture={(event) => {
        if (!movedRef.current) return;
        event.preventDefault();
        event.stopPropagation();
        movedRef.current = false;
      }}
    >
      <div
        className="infinite-spiral__stage absolute inset-0 [transform-style:preserve-3d]"
        role="group"
        aria-label="Project gallery"
      >
        {items.map((item, index) => {
          const entry =
            typeof item === "string"
              ? { src: item, alt: `Project ${index + 1}` }
              : item;
          const Card = entry.href ? "a" : "div";

          return (
            <Card
              key={entry.id ?? `${entry.src}-${index}`}
              ref={(node) => {
                cardRefs.current[index] = node;
              }}
              className="infinite-spiral__item absolute left-1/2 top-1/2 block overflow-hidden border border-white/[0.13] bg-[#121216] shadow-[0_12px_30px_rgb(0_0_0_/_24%)] [backface-visibility:hidden] [transform-style:preserve-3d] will-change-[transform,opacity] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#dda9c2] motion-reduce:will-change-auto"
              style={{
                width: cardWidth,
                height: cardHeight,
                borderRadius: cardRadius,
              }}
              href={entry.href}
              target={entry.target}
              rel={
                entry.target === "_blank" ? "noopener noreferrer" : undefined
              }
              aria-label={
                entry.href
                  ? `Visit ${entry.label ?? entry.alt} website`
                  : entry.label ?? entry.alt
              }
            >
              <img
                className="infinite-spiral__image block h-full w-full [-webkit-user-drag:none]"
                src={entry.src}
                srcSet={createResponsiveImageSrcSet(
                  entry.src,
                  entry.width ?? 1440,
                )}
                sizes={`${cardWidth}px`}
                alt={entry.alt ?? ""}
                width={entry.width}
                height={entry.height}
                draggable={false}
                loading="lazy"
                decoding="async"
                style={{ objectFit: entry.imageFit ?? imageFit }}
              />
              <span className="infinite-spiral__caption pointer-events-none absolute bottom-0 left-0 right-0 line-clamp-2 overflow-hidden bg-[linear-gradient(transparent,rgb(8_8_11_/_88%))] px-[10px] pb-[8px] pt-[18px] text-[10px] leading-[1.3] text-white/90" aria-hidden="true">
                {entry.label ?? entry.alt}
              </span>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
