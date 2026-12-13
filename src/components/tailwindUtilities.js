export const sectionSurfaceClasses =
  "section-build-area relative isolate after:absolute after:inset-0 after:z-0 after:pointer-events-none after:content-[''] after:opacity-[0.38] after:bg-[radial-gradient(ellipse_at_16%_24%,rgba(164,139,255,0.14),transparent_38%),radial-gradient(ellipse_at_84%_72%,rgba(221,169,194,0.12),transparent_36%)] after:will-change-[transform,opacity] motion-safe:after:[animation:section-aura-drift_16s_ease-in-out_infinite_alternate] [&>*:not(.section-build-layer)_h2]:[text-shadow:0_0_24px_rgba(164,139,255,0.09)] motion-safe:[&>*:not(.section-build-layer)_h2]:[animation:section-heading-glow_8s_ease-in-out_infinite_alternate] motion-safe:[&:not(.section-build-active):not(.section-build-finished)>*:not(.section-build-layer)]:invisible [&.section-build-active_[data-section-build]]:invisible [&.section-build-active_[data-section-build]]:opacity-0 [&.section-build-active_[data-section-build].is-building]:visible [&.section-build-active_[data-section-build].is-building]:opacity-100 [&.section-build-active_[data-section-build].is-built]:visible [&.section-build-active_[data-section-build].is-built]:opacity-100 [&.section-build-active_[data-section-build].is-building]:[animation:none!important] [&.section-build-active_[data-section-build].is-building]:[filter:none!important] [&.section-build-active_[data-section-build].is-building]:[transition:none!important] [&.section-build-active_[data-section-build].is-building]:[transform:none!important] [&.section-build-active_[data-section-build].is-building_[data-reveal]]:[animation:none!important] [&.section-build-active_[data-section-build].is-building_[data-reveal]]:opacity-100 [&.section-build-active_[data-section-build].is-building_[data-reveal]]:[filter:none!important] [&.section-build-active_[data-section-build].is-building_[data-reveal]]:[transition:none!important] [&.section-build-active_[data-section-build].is-building_[data-reveal]]:[transform:none!important] motion-reduce:after:animate-none motion-reduce:[&>*:not(.section-build-layer)_h2]:animate-none";

export const sectionContentClasses =
  "relative z-[1] [transform-style:preserve-3d]";

export const sectionHeadingClasses =
  "motion-safe:[animation:section-heading-glow_8s_ease-in-out_infinite_alternate] [text-shadow:0_0_24px_rgba(164,139,255,0.09)]";

export const interactiveButtonClasses =
  "[transition:transform_320ms_cubic-bezier(0.16,1,0.3,1),box-shadow_320ms_ease,border-color_320ms_ease] motion-safe:hover:shadow-[0_18px_42px_rgba(221,169,194,0.25)] motion-safe:hover:[transform:perspective(900px)_translate3d(0,-4px,12px)_scale(1.025)] motion-safe:active:[transform:translateY(0)_scale(0.98)] motion-reduce:transition-none";

export const iconLinkClasses =
  "inline-flex [transition:color_200ms_ease,transform_200ms_ease,filter_200ms_ease] motion-safe:hover:text-[#dda9c2] motion-safe:hover:drop-shadow-[0_0_8px_rgba(221,169,194,0.55)] motion-safe:hover:[transform:perspective(900px)_translate3d(0,-4px,14px)_scale(1.12)] motion-reduce:transition-none";

export const sectionBuildTextRevealClasses =
  "[&.is-built.section-target-in-view:not(.is-building)]:[animation:section-text-enter_900ms_cubic-bezier(0.16,1,0.3,1)_backwards] [animation-delay:var(--reveal-delay,0ms)]";

export const projectBuildTextRevealClasses =
  "[&.is-built.project-target-in-view:not(.is-building)]:[animation:section-text-enter_900ms_cubic-bezier(0.16,1,0.3,1)_backwards] [animation-delay:var(--reveal-delay,0ms)]";

export const projectBuildPointerClasses =
  "pointer-events-none absolute left-0 top-0 h-5 w-5 opacity-0 [transition:opacity_180ms_ease] will-change-transform [&.is-on]:opacity-100 [&_svg]:block [&_svg]:h-full [&_svg]:w-full [&_svg]:drop-shadow-[0_1px_1px_rgba(0,0,0,0.35)] [&_.project-cursor-crosshair]:transition-transform [&.is-dragging_.project-cursor-crosshair]:scale-[0.86] [&_.project-cursor-ibeam]:!hidden [&.is-typing_.project-cursor-crosshair]:!hidden [&.is-typing_.project-cursor-ibeam]:!block";

export const projectBuildDimensionClasses =
  "pointer-events-none absolute left-0 top-0 z-[5] bg-[var(--cursor-color)] px-[5px] py-[3px] font-mono text-[8px] leading-none text-white opacity-0";

export const projectBuildFrameClasses =
  "fill-none [stroke:var(--cursor-color)] [stroke-dasharray:100] [stroke-dashoffset:100] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1px] opacity-0 [vector-effect:non-scaling-stroke]";

export const projectBuildHandlesClasses =
  "fill-none [stroke:var(--cursor-color)] [stroke-dasharray:100] [stroke-dashoffset:100] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1px] opacity-0 [vector-effect:non-scaling-stroke]";
