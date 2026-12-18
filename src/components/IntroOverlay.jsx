import { useEffect, useLayoutEffect, useRef, useState } from "react";

const codeLines = [
  [
    { text: "import ", kind: "keyword" },
    { text: "React", kind: "react" },
    { text: " ", kind: "plain" },
    { text: "from ", kind: "keyword" },
    { text: '"react"', kind: "string" },
    { text: ";", kind: "punctuation" },
  ],
  [],
  [
    { text: "function ", kind: "keyword" },
    { text: "DarshanPortfolio", kind: "function" },
    { text: "() {", kind: "punctuation" },
  ],
  [
    { text: "  return ", kind: "keyword" },
    { text: "(", kind: "punctuation" },
  ],
  [
    { text: "    <", kind: "punctuation" },
    { text: "main", kind: "tag" },
    { text: " className", kind: "attribute" },
    { text: "=", kind: "punctuation" },
    { text: '"min-h-screen bg-zinc-950 text-white"', kind: "string" },
    { text: ">", kind: "punctuation" },
  ],
  [
    { text: "      <", kind: "punctuation" },
    { text: "section", kind: "tag" },
    { text: " className", kind: "attribute" },
    { text: "=", kind: "punctuation" },
    { text: '"mx-auto max-w-6xl px-6 py-24"', kind: "string" },
    { text: ">", kind: "punctuation" },
  ],
  [
    { text: "        <", kind: "punctuation" },
    { text: "h1", kind: "tag" },
    { text: " className", kind: "attribute" },
    { text: "=", kind: "punctuation" },
    { text: '"text-4xl font-semibold"', kind: "string" },
    { text: ">", kind: "punctuation" },
  ],
  [{ text: "          Darshan Bhattarai", kind: "text" }],
  [
    { text: "        </", kind: "punctuation" },
    { text: "h1", kind: "tag" },
    { text: ">", kind: "punctuation" },
  ],
  [
    { text: "      </", kind: "punctuation" },
    { text: "section", kind: "tag" },
    { text: ">", kind: "punctuation" },
  ],
  [
    { text: "    </", kind: "punctuation" },
    { text: "main", kind: "tag" },
    { text: ">", kind: "punctuation" },
  ],
  [{ text: "  );", kind: "punctuation" }],
  [{ text: "}", kind: "punctuation" }],
  [],
  [
    { text: "export ", kind: "keyword" },
    { text: "default ", kind: "keyword" },
    { text: "DarshanPortfolio", kind: "function" },
    { text: ";", kind: "punctuation" },
  ],
];

const introJokes = [
  "My CSS and I set some boundaries. Now nothing overflows.",
  "I asked Git for advice. It said, “Commit to something.”",
  "The API said it felt a little 404 today. I told it to take a day off.",
  "My database started a band. Great records, complicated relations.",
  "I fixed one bug and three more appeared. Apparently, they travel in packs.",
  "My code and I are taking a break. It needs space to breathe between the brackets.",
  "The frontend and backend had a disagreement, but they worked it out through an interface.",
  "I told my laptop a joke. It laughed in bits, so I think it got the byte.",
  "I tried to make my website faster. It said, “I’m already running on the latest version.”",
  "The function went to therapy because it had too many unresolved promises.",
  "I asked the browser to keep a secret. It opened a new tab and told everyone.",
  "My pull request brought snacks. It heard the team was hungry for changes.",
];

const introJokeStorageKey = "darshan-portfolio:last-intro-joke";

function getNextIntroJoke() {
  try {
    const storedIndex = window.localStorage.getItem(introJokeStorageKey);
    const previousIndex = storedIndex === null ? -1 : Number(storedIndex);
    const nextIndex =
      Number.isInteger(previousIndex) &&
      previousIndex >= 0 &&
      previousIndex < introJokes.length
        ? (previousIndex +
            1 +
            Math.floor(Math.random() * (introJokes.length - 1))) %
          introJokes.length
        : Math.floor(Math.random() * introJokes.length);

    window.localStorage.setItem(introJokeStorageKey, String(nextIndex));
    return introJokes[nextIndex];
  } catch (error) {
    console.error("Intro joke rotation could not be saved.", error);
    return introJokes[Math.floor(Math.random() * introJokes.length)];
  }
}

const lineLengths = codeLines.map((line) =>
  line.reduce((length, token) => length + token.text.length, 0),
);
const lineStarts = lineLengths.map((_, index) =>
  lineLengths.slice(0, index).reduce((total, length) => total + length + 1, 0),
);
const codeLength = lineLengths.reduce((total, length) => total + length, 0) + codeLines.length - 1;
const sourceCode = codeLines
  .map((line) => line.map((token) => token.text).join(""))
  .join("\n");

function shouldShowIntro() {
  return (
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    (!window.location.hash || window.location.hash === "#home")
  );
}

function CodeLine({ line, index, typedCharacters }) {
  const lineStart = lineStarts[index];
  const visibleLength = Math.max(
    0,
    Math.min(lineLengths[index], typedCharacters - lineStart),
  );
  return (
    <div className="grid min-h-[1.5em] grid-cols-[48px_minmax(0,1fr)] items-start whitespace-pre max-[600px]:grid-cols-[33px_1fr]">
      <span className="select-none pr-3.25 text-right text-[#92949e]" aria-hidden="true">
        {index + 1}
      </span>
      <code className="min-w-0 whitespace-pre font-[inherit]">
        {line.map((token, tokenIndex) => {
          const tokenStart = line
            .slice(0, tokenIndex)
            .reduce((length, part) => length + part.text.length, 0);
          const length = Math.max(
            0,
            Math.min(token.text.length, visibleLength - tokenStart),
          );
          if (!length) return null;

          return (
            <span
              className={
                token.kind === "keyword"
                  ? "text-[#e2a0ce]"
                  : token.kind === "react" || token.kind === "attribute"
                    ? "text-[#89b9c9]"
                    : token.kind === "string"
                      ? "text-[#e9c987]"
                      : token.kind === "function"
                        ? "text-[#f0a36d]"
                        : token.kind === "tag"
                          ? "text-[#e98a78]"
                          : token.kind === "punctuation"
                            ? "text-[#c9b8a9]"
                            : "text-[#e8dbce]"
              }
              key={tokenIndex}
            >
              {token.text.slice(0, length)}
            </span>
          );
        })}
        {typedCharacters >= lineStart &&
          typedCharacters <= lineStart + lineLengths[index] && (
            <span className="ml-px inline-block h-[1em] w-0.5 animate-code-caret-blink align-[-0.12em] bg-[#f0a36d]" />
          )}
      </code>
    </div>
  );
}

export default function IntroOverlay({ canDismiss = true }) {
  const [visible, setVisible] = useState(false);
  const [initialized, setInitialized] = useState(false);
  const [dismissPending, setDismissPending] = useState(false);
  const [introJoke, setIntroJoke] = useState("");
  const [typedCharacters, setTypedCharacters] = useState(0);
  const [codeFinished, setCodeFinished] = useState(false);
  const [running, setRunning] = useState(false);
  const [dropStage, setDropStage] = useState("idle");
  const [revealing, setRevealing] = useState(false);
  const [dropPosition, setDropPosition] = useState({ x: 0, y: 0 });
  const overlayRef = useRef(null);
  const runButtonRef = useRef(null);
  const shown = visible && !(canDismiss && dismissPending);
  const dismissIntro = () => {
    if (canDismiss) {
      setVisible(false);
    } else {
      setDismissPending(true);
    }
  };

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(shouldShowIntro());
      setInitialized(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  useLayoutEffect(() => {
    if (!shown) return undefined;

    const previousOverflow = document.body.style.overflow;
    const portfolioContent = document.querySelector(".portfolio-content");
    const wasInert = portfolioContent?.inert ?? false;
    const previousAriaHidden = portfolioContent?.getAttribute("aria-hidden");
    document.documentElement.classList.remove("intro-pending");
    document.body.style.overflow = "hidden";
    if (portfolioContent) {
      portfolioContent.inert = true;
      portfolioContent.setAttribute("aria-hidden", "true");
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      if (portfolioContent) {
        portfolioContent.inert = wasInert;
        if (previousAriaHidden === null) {
          portfolioContent.removeAttribute("aria-hidden");
        } else if (previousAriaHidden !== undefined) {
          portfolioContent.setAttribute("aria-hidden", previousAriaHidden);
        }
      }
    };
  }, [shown]);

  useEffect(() => {
    if (!shown) return undefined;

    const dismissOnPageAction = (event) => {
      const target =
        event.target instanceof Element
          ? event.target.closest("a, button, [role='button']")
          : null;
      if (!target || overlayRef.current?.contains(target)) return;
      if (canDismiss) {
        setVisible(false);
      } else {
        setDismissPending(true);
      }
    };

    document.addEventListener("click", dismissOnPageAction, true);
    return () => document.removeEventListener("click", dismissOnPageAction, true);
  }, [canDismiss, shown]);

  useEffect(() => {
    if (initialized && !shown && canDismiss) {
      window.dispatchEvent(new Event("portfolio:intro-finished"));
    }
  }, [canDismiss, initialized, shown]);

  useEffect(() => {
    if (!shown) return undefined;

    const timer = window.setTimeout(() => {
      setIntroJoke(getNextIntroJoke());
    }, 0);

    return () => window.clearTimeout(timer);
  }, [shown]);

  useEffect(() => {
    if (!shown) return undefined;

    let timer;
    let frame = 0;
    let characterCount = 0;
    let nextCharacterAt = 0;
    const typeNextCharacters = (now) => {
      while (characterCount < codeLength && now >= nextCharacterAt) {
        characterCount += 1;
        const character = sourceCode[characterCount - 1];
        nextCharacterAt +=
          character === "\n" ? 28 : /[{}();]/.test(character) ? 20 : 9;
      }

      setTypedCharacters(characterCount);
      if (characterCount >= codeLength) {
        setCodeFinished(true);
        return;
      }

      frame = window.requestAnimationFrame(typeNextCharacters);
    };
    timer = window.setTimeout(() => {
      nextCharacterAt = performance.now();
      frame = window.requestAnimationFrame(typeNextCharacters);
    }, 150);

    return () => {
      window.clearTimeout(timer);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [shown]);

  useEffect(() => {
    if (!shown || !codeFinished || running) return undefined;

    const clickTimer = window.setTimeout(() => {
      runButtonRef.current?.click();
    }, 480);

    return () => {
      window.clearTimeout(clickTimer);
    };
  }, [codeFinished, running, shown]);

  useEffect(() => {
    if (dropStage === "falling") {
      const timer = window.setTimeout(() => setDropStage("impact"), 500);
      return () => window.clearTimeout(timer);
    }

    if (dropStage === "impact") {
      const timer = window.setTimeout(() => setRevealing(true), 130);
      return () => window.clearTimeout(timer);
    }

    return undefined;
  }, [dropStage]);

  if (!shown) return null;

  const loadingProgress = Math.round((typedCharacters / codeLength) * 100);

  return (
    <div
      ref={overlayRef}
      className={`site-intro pointer-events-none fixed inset-0 z-100 overflow-hidden bg-transparent${running ? " is-running" : ""}${revealing ? " is-revealing" : ""}`}
      role="main"
      style={{
        "--drop-x": `${dropPosition.x}px`,
        "--drop-y": `${dropPosition.y}px`,
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_at_78%_72%,rgb(179_91_51/17%),transparent_43%),linear-gradient(145deg,#17100c_0%,#090706_56%,#1b100b_100%)] in-[.is-revealing]:animate-water-open in-[.is-revealing]:mask-[radial-gradient(circle_at_var(--drop-x)_var(--drop-y),transparent_0,transparent_var(--water-radius),rgb(0_0_0/92%)_calc(var(--water-radius)+20px),#000_calc(var(--water-radius)+54px))] in-[.is-revealing]:[-webkit-mask-image:radial-gradient(circle_at_var(--drop-x)_var(--drop-y),transparent_0,transparent_var(--water-radius),rgb(0_0_0/92%)_calc(var(--water-radius)+20px),#000_calc(var(--water-radius)+54px))]"
        onAnimationEnd={(event) => {
          if (
            event.target === event.currentTarget &&
            event.animationName === "water-open"
          ) {
            dismissIntro();
          }
        }}
      >
        <div className="absolute inset-0 z-1 grid place-items-center px-4 max-[600px]:px-0">
          <div className="pointer-events-auto relative z-3 flex h-[min(56vh,680px)] w-[min(840px,92vw)] flex-col overflow-hidden rounded-xl border border-white/10 bg-[#17181d] [--editor-tilt-x:0deg] [--editor-tilt-y:0deg] shadow-[0_32px_80px_rgb(0_0_0/55%),0_0_0_1px_rgb(255_255_255/10%),inset_0_1px_rgb(255_255_255/10%)] animate-editor-arrive in-[.is-running]:animate-editor-run max-[600px]:h-[52vh] max-[600px]:w-screen max-[600px]:rounded-none">
            <div className="grid min-h-8.5 grid-cols-[54px_1fr_auto] items-center gap-2 border-b border-[#2b2d34] bg-[#1b1c21] px-2.5 py-0 max-[600px]:min-h-10.5 max-[600px]:grid-cols-[54px_1fr_auto] max-[600px]:gap-1.75 max-[600px]:px-2.25">
              <div className="flex items-center gap-1.75 max-[600px]:gap-1" aria-hidden="true">
                <span className="h-2.25 w-2.25 rounded-full bg-[#e16c68] max-[600px]:h-1.75 max-[600px]:w-1.75" />
                <span className="h-2.25 w-2.25 rounded-full bg-[#e7bd60] max-[600px]:h-1.75 max-[600px]:w-1.75" />
                <span className="h-2.25 w-2.25 rounded-full bg-[#65b77b] max-[600px]:h-1.75 max-[600px]:w-1.75" />
              </div>
              <div className="overflow-hidden text-center text-[11px] whitespace-nowrap text-ellipsis text-[#a4a5ad] font-sans max-[600px]:text-[9px]" aria-hidden="true">darshan-portfolio / src / App.jsx</div>
              <button
                ref={runButtonRef}
                type="button"
                className={`pointer-events-auto inline-flex min-h-11 items-center gap-1.75 px-2.75 py-0 border border-[#475347] rounded-md bg-[#283329] text-[#c8efb5] cursor-pointer font-sans text-[11px] font-semibold transition-[transform,background,box-shadow] duration-100 ${running ? "translate-y-px scale-[0.96] bg-[#3a523b] shadow-[inset_0_2px_4px_rgb(0_0_0/45%)]" : ""}`}
                onClick={() => {
                  if (running) return;
                  const bounds = runButtonRef.current?.getBoundingClientRect();
                  if (!bounds) return;

                  setDropPosition({
                    x: Math.round(bounds.left + bounds.width / 2),
                    y: Math.round(
                      Math.min(
                        window.innerHeight - 40,
                        bounds.bottom + Math.min(window.innerHeight * 0.28, 220),
                      ),
                    ),
                  });
                  setRunning(true);
                  setDropStage("falling");
                }}
              >
                <span className="text-[9px] text-[#9ee47a]" aria-hidden="true">
                  ▶
                </span>
                Run
              </button>
            </div>
            <div className="flex min-h-0 flex-1 max-[600px]:min-h-0 [@media_(max-height:560px)]:min-h-60">
              <aside className="flex w-28 flex-[0_0_112px] flex-col gap-2.75 border-r border-[#292b32] px-2.5 py-3.25 text-[10px] text-[#92949e] font-sans [&>p]:mb-1.25 [&>p]:mt-0 [&>p]:text-[9px] [&>p]:text-[#92949e] [&>p]:tracking-widest max-[600px]:hidden [@media_(max-height:560px)]:gap-1.75 [@media_(max-height:560px)]:py-2.5" aria-hidden="true">
                <p>EXPLORER</p>
                <span className="text-[#c4c5cb]">⌄ &nbsp;darshan-portfolio</span>
                <span className="pl-4.5">◧ &nbsp;src</span>
                <span className="-ml-3 bg-[#24262d] px-3 py-1.5 pl-7.5 text-[#ececf0]">App.jsx</span>
                <span className="pl-4.5">index.css</span>
              </aside>
              <div className="min-w-0 flex-1">
                <div className="flex h-7.25 items-center justify-between border-b border-[#292b32] px-3.5 py-0 font-sans text-[11px] text-[#dedfe4]" aria-hidden="true">
                  <span>App.jsx</span>
                  <span className="text-[14px] text-[#92949e]" aria-hidden="true">×</span>
                </div>
                <div className="h-6 px-3 pt-1.5 font-sans text-[10px] text-[#92949e]" aria-hidden="true">src &nbsp;›&nbsp; App.jsx</div>
                <div className="px-0 pb-4.5 pt-2.25 font-mono text-[clamp(10px,1.12vw,13px)] leading-normal text-[#e8dbce] max-[600px]:text-[clamp(8px,2.5vw,10px)]" aria-hidden="true">
                  {codeLines.map((line, index) => (
                    <CodeLine
                      line={line}
                      index={index}
                      typedCharacters={typedCharacters}
                      key={index}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="flex h-5 items-center justify-between bg-[#24262d] px-3 py-0 font-sans text-[9px] text-[#a4a5ad] max-[600px]:text-[8px]" aria-hidden="true">
              <span>JavaScript · JSX</span>
              <span>UTF-8</span>
            </div>
            <div className="pointer-events-none absolute z-4 right-0 bottom-0 left-0 h-0.5 overflow-hidden bg-[rgb(255_255_255/10%)]" aria-hidden="true">
              <span className="block h-full w-full origin-left bg-[linear-gradient(90deg,#f15b68,#efa05e_55%,#9a7cff)] transition-transform duration-120" style={{ transform: `scaleX(${loadingProgress / 100})` }} />
            </div>
          </div>
        </div>
      </div>
      <div className="fixed z-20 top-[clamp(14px,3vh,28px)] left-1/2 flex -translate-x-1/2 items-center gap-2.25 whitespace-nowrap font-sans text-[10px] tracking-[0.12em] uppercase text-[#e0d1c4] in-[.is-running]:opacity-0 in-[.is-running]:transition-opacity in-[.is-running]:duration-350 max-[600px]:top-3.5 max-[600px]:gap-1.5 max-[600px]:text-[8px]" aria-hidden="true">
        {!codeFinished && (
          <span className="h-2.25 w-2.25 rounded-full border-[1.5px] border-[#52545d] border-t-[#e6a1ba] animate-spin" />
        )}
        <span>
          {running
            ? "Building portfolio"
            : codeFinished
              ? "Ready to run"
              : "Loading portfolio"}
        </span>
        <span className="tracking-[0.02em] text-[#e5a16b] font-mono">{loadingProgress}%</span>
      </div>
      <div className="sr-only" role="status" aria-live="polite">
        {running
          ? "Building your portfolio."
          : codeFinished
            ? "Intro ready. Choose Run or Skip intro."
            : "Loading portfolio intro."}
      </div>
      <button
        className="pointer-events-auto fixed z-20 top-[clamp(14px,3vh,28px)] right-[clamp(16px,4vw,48px)] inline-flex min-h-12 items-center gap-2.25 rounded-full border border-[rgb(255_255_255/22%)] bg-[rgb(18_19_24/82%)] px-4 py-0 text-[12px] text-[rgb(255_255_255/88%)] shadow-[0_8px_24px_rgb(0_0_0/28%)] backdrop-blur-[14px] font-sans transition-[background-color,border-color,color] duration-180 hover:border-[rgb(221_169_194/55%)] hover:bg-[rgb(38_29_38/92%)] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#dda9c2] max-[600px]:top-12"
        type="button"
        onClick={dismissIntro}
      >
        Skip intro <span aria-hidden="true">→</span>
      </button>
      {dropStage !== "idle" && (
        <div
          className={`pointer-events-none fixed z-14 h-10.5 w-8 opacity-0 ${dropStage === "falling" ? "animate-water-drop-fall" : "animate-water-drop-impact"}`}
          style={{ left: dropPosition.x, top: dropPosition.y }}
          aria-hidden="true"
        >
          <svg className="block h-full w-full filter-[drop-shadow(0_0_12px_rgb(238_145_87/58%))]" viewBox="0 0 64 80" aria-hidden="true">
            <defs>
              <linearGradient id="intro-drop-color" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#52e5ff" />
                <stop offset=".48" stopColor="#9b6bff" />
                <stop offset="1" stopColor="#ff63c8" />
              </linearGradient>
            </defs>
            <path
              d="M32 2C26 17 7 39 7 54a25 25 0 0 0 50 0C57 39 38 17 32 2Z"
              fill="url(#intro-drop-color)"
            />
            <path
              d="M21 49c1-8 7-16 12-23"
              fill="none"
              stroke="#fff"
              strokeLinecap="round"
              strokeOpacity=".65"
              strokeWidth="3"
            />
          </svg>
        </div>
      )}
      <aside className="pointer-events-none fixed z-12 bottom-[clamp(22px,4vh,38px)] left-1/2 flex w-[min(700px,88vw)] -translate-x-1/2 items-baseline gap-3 border-0 border-l border-l-[rgb(229_161_107/45%)] pl-3 pt-1.75 font-sans text-[#e9e1d9] animate-intro-joke-arrive in-[.is-running]:opacity-0 in-[.is-running]:transition-opacity in-[.is-running]:duration-350 max-[600px]:flex-col max-[600px]:items-start max-[600px]:gap-0.75 max-[600px]:pl-2.5" aria-label="A developer joke for this visit">
        <span className="flex-none font-mono text-[9px] tracking-[0.08em] uppercase text-[#b6a393]">A quick one while I build</span>
        <p className="min-w-0 flex-[1_1_auto] m-0 text-[11px] leading-[1.55] max-[600px]:w-full">{introJoke}</p>
      </aside>
    </div>
  );
}
