import { lazy, Suspense, useEffect, useState } from "react";

const Galaxy = lazy(() => import("./Galaxy.jsx"));

export default function GalaxyBackground() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const activate = () => setActive(true);

    if (!document.querySelector(".site-intro")) {
      activate();
      return undefined;
    }

    window.addEventListener("portfolio:intro-finished", activate, {
      once: true,
    });
    return () =>
      window.removeEventListener("portfolio:intro-finished", activate);
  }, []);

  if (!active) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-[0.38] [&>*]:size-full" aria-hidden="true">
      <Suspense fallback={null}>
        <Galaxy
          starColors={["#a48bff", "#dda9c2", "#78c7e4"]}
          density={0.75}
          glowIntensity={0.3}
          flareIntensity={0.7}
          starSpeed={0.35}
          speed={0.9}
          rotationSpeed={0.04}
          layers={3}
          mouseInteraction
          mouseRepulsion
          repulsionStrength={1.5}
          clickWarp
          dpr={0.75}
        />
      </Suspense>
    </div>
  );
}
