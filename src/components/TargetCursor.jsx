import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const CORNER_ANGLES = [0, 90, 180, 270];
const QUARTER = Math.PI / 2;

const spring = (state, goal, stiffness, damping, deltaTime) => {
  const steps = 2;
  const step = deltaTime / steps;

  for (let index = 0; index < steps; index += 1) {
    state.v += (stiffness * (goal - state.x) - damping * state.v) * step;
    state.x += state.v * step;
  }
};

const resolveElement = (value) =>
  (value && "current" in value ? value.current : value) || null;

export default function TargetCursor({
  targetSelector = ".cursor-target",
  cursorColor = "#ffffff",
  cursorColorOnTarget,
  spinDuration = 2,
  hoverDuration = 0.2,
  parallaxOn = true,
  hideDefaultCursor = true,
  size = 36,
  cornerSize = 12,
  thickness = 3,
  padding = 6,
  matchRadius = true,
  dotSize = 4,
  blendMode = "difference",
  showLabel = true,
  clickEffect = true,
  container,
}) {
  const [host, setHost] = useState(null);
  const rootRef = useRef(null);
  const cornerRefs = useRef([]);
  const dotRef = useRef(null);
  const labelRef = useRef(null);
  const wakeRef = useRef(null);
  const settings = {
    targetSelector,
    cursorColor,
    cursorColorOnTarget,
    spinDuration,
    hoverDuration: Math.max(0.05, hoverDuration),
    parallaxOn,
    hideDefaultCursor,
    size: Math.max(4, size),
    cornerSize: Math.max(2, cornerSize),
    thickness: Math.max(0.5, thickness),
    padding,
    matchRadius,
    dotSize: Math.max(0, dotSize),
    showLabel,
    clickEffect,
    container,
  };
  const settingsRef = useRef(settings);

  useLayoutEffect(() => {
    settingsRef.current = settings;
  });

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => {
      setHost(finePointer.matches ? document.body : null);
    };

    update();
    finePointer.addEventListener("change", update);
    return () => finePointer.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!host || !root) return undefined;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const style = document.createElement("style");
    document.head.appendChild(style);

    const pointer = { x: 0, y: 0, inside: false, seen: false, pressed: false };
    const centerX = { x: 0, v: 0 };
    const centerY = { x: 0, v: 0 };
    const halfW = { x: 0, v: 0 };
    const halfH = { x: 0, v: 0 };
    const radius = { x: 0, v: 0 };
    const turn = { x: 0, v: 0 };
    const lock = { x: 0, v: 0 };
    const press = { x: 0, v: 0 };
    const presence = { x: 0, v: 0 };
    let target = null;
    let targetRadius = 0;
    let quarter = 0;
    let spinSpeed = 0;
    let raf = 0;
    let last = 0;
    let lastLabel = "";
    let lastColor = "";
    let lastScope = null;

    const scopeOf = () => resolveElement(settingsRef.current.container);

    const hideCursor = () => {
      const currentSettings = settingsRef.current;
      const scope = scopeOf();
      if (scope !== lastScope) {
        lastScope?.removeAttribute("data-target-cursor-scope");
        scope?.setAttribute("data-target-cursor-scope", "");
        lastScope = scope;
      }
      const selector = scope ? "[data-target-cursor-scope]" : "html";
      const rule =
        currentSettings.hideDefaultCursor && pointer.inside
          ? `${selector}, ${selector} * { cursor: none !important; }`
          : "";

      if (style.textContent !== rule) style.textContent = rule;
    };

    const findTarget = (x, y, element) => {
      const node = element || document.elementFromPoint(x, y);
      const found = node?.closest?.(settingsRef.current.targetSelector) || null;
      const scope = scopeOf();
      if (found && scope && !scope.contains(found)) return null;
      return found;
    };

    const lockOn = (next) => {
      if (next === target) return;
      target = next;
      if (target) {
        quarter = Math.round(turn.x / QUARTER);
        targetRadius =
          Number.parseFloat(getComputedStyle(target).borderTopLeftRadius) || 0;
      }
    };

    const frame = (now) => {
      raf = 0;
      const currentSettings = settingsRef.current;
      const deltaTime = last
        ? Math.min(0.05, (now - last) / 1000)
        : 1 / 60;
      last = now;

      if (target && !target.isConnected) lockOn(null);
      const rect = target ? target.getBoundingClientRect() : null;
      const locked = Boolean(rect && pointer.inside);
      const snapW = 4.6 / currentSettings.hoverDuration;
      const snapK = snapW * snapW;
      const snapC = 2 * 0.62 * snapW;

      spring(presence, pointer.inside ? 1 : 0, 260, 32, deltaTime);
      spring(lock, locked ? 1 : 0, snapK, 2 * snapW, deltaTime);
      spring(
        press,
        pointer.pressed && currentSettings.clickEffect ? 1 : 0,
        900,
        40,
        deltaTime,
      );

      let goalX = pointer.x;
      let goalY = pointer.y;
      let goalW = currentSettings.size / 2;
      let goalH = currentSettings.size / 2;
      let goalR = Math.min(2, currentSettings.cornerSize / 4);

      if (locked) {
        const centerTargetX = rect.left + rect.width / 2;
        const centerTargetY = rect.top + rect.height / 2;
        const lean =
          currentSettings.parallaxOn && !reduce ? 0.08 : 0;
        goalX = centerTargetX + (pointer.x - centerTargetX) * lean;
        goalY = centerTargetY + (pointer.y - centerTargetY) * lean;
        const odd = Math.abs(quarter) % 2 === 1;
        const width = rect.width / 2 + currentSettings.padding;
        const height = rect.height / 2 + currentSettings.padding;
        goalW = odd ? height : width;
        goalH = odd ? width : height;
        goalR = currentSettings.matchRadius
          ? Math.min(
              targetRadius + Math.max(0, currentSettings.padding),
              currentSettings.cornerSize,
            )
          : 0;
      }

      if (!pointer.inside && presence.x < 0.01) pointer.seen = false;
      if (!pointer.seen) {
        centerX.x = goalX;
        centerY.x = goalY;
        halfW.x = goalW;
        halfH.x = goalH;
        pointer.seen = pointer.inside;
      }

      const follow = locked ? snapK : 2200;
      const followDamping = locked ? snapC : 2 * Math.sqrt(2200);
      spring(centerX, goalX, follow, followDamping, deltaTime);
      spring(centerY, goalY, follow, followDamping, deltaTime);
      spring(halfW, goalW, snapK, snapC, deltaTime);
      spring(halfH, goalH, snapK, snapC, deltaTime);
      spring(radius, goalR, snapK, 2 * snapW, deltaTime);

      if (locked) {
        spring(turn, quarter * QUARTER, snapK, snapC, deltaTime);
      } else {
        const speed =
          currentSettings.spinDuration > 0 && !reduce
            ? (Math.PI * 2) / currentSettings.spinDuration
            : 0;
        spinSpeed += (speed - spinSpeed) * (1 - Math.exp(-deltaTime * 3));
        turn.v = spinSpeed;
        turn.x += spinSpeed * deltaTime;
      }

      const squeeze = 1 - press.x * 0.14;
      const cos = Math.cos(turn.x);
      const sin = Math.sin(turn.x);
      const width = Math.max(0, halfW.x) * squeeze;
      const height = Math.max(0, halfH.x) * squeeze;
      const corners = [
        [-width, -height],
        [width, -height],
        [width, height],
        [-width, height],
      ];
      const radiusValue = Math.max(
        0,
        Math.min(radius.x, currentSettings.cornerSize),
      );
      const degrees = (turn.x * 180) / Math.PI;
      let left = Infinity;
      let top = Infinity;

      cornerRefs.current.forEach((corner, index) => {
        if (!corner) return;
        const [localX, localY] = corners[index];
        const x = centerX.x + localX * cos - localY * sin;
        const y = centerY.x + localX * sin + localY * cos;
        left = Math.min(left, x);
        top = Math.min(top, y);
        corner.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${(CORNER_ANGLES[index] + degrees).toFixed(2)}deg)`;
        corner.style.width = `${currentSettings.cornerSize}px`;
        corner.style.height = `${currentSettings.cornerSize}px`;
        corner.style.borderWidth = `${currentSettings.thickness}px 0 0 ${currentSettings.thickness}px`;
        corner.style.borderTopLeftRadius = `${radiusValue.toFixed(2)}px`;
      });

      const dot = dotRef.current;
      if (dot) {
        const dotScale = 1 - press.x * 0.35;
        dot.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0) translate(-50%, -50%) scale(${dotScale.toFixed(3)})`;
        dot.style.width = `${currentSettings.dotSize}px`;
        dot.style.height = `${currentSettings.dotSize}px`;
      }

      const label = labelRef.current;
      if (label) {
        const text =
          currentSettings.showLabel && target
            ? target.getAttribute("data-cursor-label") || ""
            : "";
        if (text && text !== lastLabel) label.textContent = text;
        if (text) lastLabel = text;
        const shown = text ? Math.max(0, Math.min(1, lock.x)) : 0;
        label.style.transform = `translate3d(${left.toFixed(2)}px, ${(top - 8).toFixed(2)}px, 0) translateY(-100%) translateY(${((1 - shown) * 4).toFixed(2)}px)`;
        label.style.opacity = shown.toFixed(3);
      }

      const mix = currentSettings.cursorColorOnTarget
        ? Math.round(Math.max(0, Math.min(1, lock.x)) * 100)
        : 0;
      const color = mix
        ? `color-mix(in oklab, ${currentSettings.cursorColorOnTarget} ${mix}%, ${currentSettings.cursorColor})`
        : currentSettings.cursorColor;
      if (color !== lastColor) {
        root.style.setProperty("--target-cursor-color", color);
        lastColor = color;
      }
      root.style.opacity = Math.max(0, Math.min(1, presence.x)).toFixed(3);

      const resting =
        !pointer.inside &&
        presence.x < 0.002 &&
        Math.abs(presence.v) < 0.002 &&
        Math.abs(lock.x) < 0.002 &&
        Math.abs(press.x) < 0.002;
      const spinning = pointer.inside && !locked && spinSpeed > 0.0001;
      const moving =
        Math.abs(centerX.v) +
          Math.abs(centerY.v) +
          Math.abs(halfW.v) +
          Math.abs(halfH.v) +
          Math.abs(turn.v) >
          0.01 ||
        Math.abs(goalX - centerX.x) + Math.abs(goalY - centerY.x) > 0.05 ||
        Math.abs(lock.v) + Math.abs(press.v) + Math.abs(presence.v) > 0.001;

      if (!resting && (spinning || moving || locked)) {
        raf = requestAnimationFrame(frame);
      } else {
        last = 0;
      }
    };

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    wakeRef.current = () => {
      hideCursor();
      wake();
    };

    const insideScope = (x, y, element) => {
      const scope = scopeOf();
      if (!scope) return true;
      if (element && scope.contains(element)) return true;
      const bounds = scope.getBoundingClientRect();
      return (
        x >= bounds.left &&
        x <= bounds.right &&
        y >= bounds.top &&
        y <= bounds.bottom
      );
    };

    const onPointerMove = (event) => {
      if (event.pointerType && event.pointerType !== "mouse") return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      const inside = insideScope(pointer.x, pointer.y, event.target);
      if (inside !== pointer.inside) {
        pointer.inside = inside;
        hideCursor();
      }
      lockOn(inside ? findTarget(pointer.x, pointer.y, event.target) : null);
      wake();
    };

    const onPointerDown = (event) => {
      if (event.pointerType && event.pointerType !== "mouse") return;
      pointer.pressed = true;
      wake();
    };

    const onPointerUp = () => {
      pointer.pressed = false;
      wake();
    };

    const onLeave = () => {
      pointer.inside = false;
      pointer.pressed = false;
      lockOn(null);
      hideCursor();
      wake();
    };

    const onScroll = () => {
      if (!pointer.inside) return;
      lockOn(findTarget(pointer.x, pointer.y));
      wake();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      wakeRef.current = null;
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("scroll", onScroll, { capture: true });
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      lastScope?.removeAttribute("data-target-cursor-scope");
      style.remove();
    };
  }, [host]);

  useEffect(() => {
    wakeRef.current?.();
  });

  if (!host) return null;

  return createPortal(
    <div
      ref={rootRef}
      className="target-cursor pointer-events-none fixed inset-0 z-[2147483647]"
      style={{ mixBlendMode: blendMode, opacity: 0 }}
      aria-hidden="true"
    >
      {CORNER_ANGLES.map((angle, index) => (
        <span
          key={angle}
          ref={(element) => {
            cornerRefs.current[index] = element;
          }}
          className="target-cursor__corner absolute left-0 top-0 box-border border-solid [border-color:var(--target-cursor-color,#ffffff)] [transform-origin:0_0] will-change-transform"
        />
      ))}
      <span ref={dotRef} className="target-cursor__dot absolute left-0 top-0 rounded-full [background-color:var(--target-cursor-color,#ffffff)] will-change-transform" />
      <span ref={labelRef} className="target-cursor__label absolute left-0 top-0 whitespace-nowrap text-[12px] leading-none font-medium opacity-0 [color:var(--target-cursor-color,#ffffff)] will-change-[transform,opacity]" />
    </div>,
    host,
  );
}
