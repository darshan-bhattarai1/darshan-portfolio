export default function GlitchText({ children, text, className = "", block = false }) {
  const classes = [
    "relative isolate inline-block [transform:translateZ(8px)] [transform-style:preserve-3d] [text-shadow:-2px_0_rgba(241,91,104,0.85),2px_0_rgba(73,235,255,0.85)] [animation:topic-glitch-float_3.4s_ease-in-out_infinite] [transition:transform_280ms_cubic-bezier(0.2,0.7,0.2,1)] before:absolute before:inset-0 before:mix-blend-screen before:pointer-events-none before:whitespace-nowrap before:content-[attr(data-text)] before:text-[#56e9ff] before:[clip-path:inset(25%_0_60%)] before:opacity-80 before:[transform:translate3d(-2px,-1px,10px)] before:[animation:hero-glitch-slice_4.5s_steps(1,end)_infinite] after:absolute after:inset-0 after:mix-blend-screen after:pointer-events-none after:whitespace-nowrap after:content-[attr(data-text)] after:text-[#ff5b91] after:[clip-path:inset(62%_0_20%)] after:opacity-75 after:[transform:translate3d(2px,1px,10px)] after:[animation:hero-glitch-slice_4.5s_steps(1,end)_-2.25s_infinite] motion-reduce:transform-none motion-reduce:animate-none motion-reduce:transition-none motion-reduce:before:animate-none motion-reduce:after:animate-none",
    block && "block",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={classes} data-text={text} aria-hidden="true">
      {children}
    </span>
  );
}
