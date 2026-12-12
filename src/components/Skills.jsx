import { LuBrainCircuit, LuBug, LuComponent, LuSmartphone } from "react-icons/lu";
import {
  SiCss,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMongoose,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
  SiVite,
} from "react-icons/si";
import { TbApi } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";
import GlitchText from "./GlitchText.jsx";
import SectionBuildAnimation from "./SectionBuildAnimation.jsx";
import {
  sectionContentClasses,
  sectionHeadingClasses,
  sectionSurfaceClasses,
} from "./tailwindUtilities.js";

const skillGroups = [
  {
    label: "Frontend",
    technologies: ["React.js", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    label: "Backend & APIs",
    technologies: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    label: "Database",
    technologies: ["MongoDB", "Mongoose"],
  },
  {
    label: "Tools & practices",
    technologies: [
      "Git",
      "GitHub",
      "VS Code",
      "Vite",
      "Responsive design",
      "Debugging",
      "Component-based development",
      "AI-assisted development",
    ],
  },
];

const skillIcons = {
  "React.js": { component: SiReact, color: "#61dafb" },
  JavaScript: { component: SiJavascript, color: "#f7df1e" },
  HTML5: { component: SiHtml5, color: "#e34f26" },
  CSS3: { component: SiCss, color: "#1572b6" },
  "Tailwind CSS": { component: SiTailwindcss, color: "#38bdf8" },
  "Node.js": { component: SiNodedotjs, color: "#5fa04e" },
  "Express.js": { component: SiExpress, color: "#f5f5f5" },
  "REST APIs": { component: TbApi, color: "#dda9c2" },
  MongoDB: { component: SiMongodb, color: "#47a248" },
  Mongoose: { component: SiMongoose, color: "#880000" },
  Git: { component: SiGit, color: "#f05032" },
  GitHub: { component: SiGithub, color: "#f5f5f5" },
  "VS Code": { component: VscVscode, color: "#007acc" },
  Vite: { component: SiVite, color: "#bd34fe" },
  "Responsive design": { component: LuSmartphone, color: "#93c5fd" },
  Debugging: { component: LuBug, color: "#f87171" },
  "Component-based development": {
    component: LuComponent,
    color: "#dda9c2",
  },
  "AI-assisted development": { component: LuBrainCircuit, color: "#a78bfa" },
};

function handleSkillPointerMove(event) {
  if (
    event.pointerType !== "mouse" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const bounds = event.currentTarget.getBoundingClientRect();
  const pointerX = (event.clientX - bounds.left) / bounds.width;
  const pointerY = (event.clientY - bounds.top) / bounds.height;

  event.currentTarget.style.setProperty("--skill-pointer-x", `${pointerX * 100}%`);
  event.currentTarget.style.setProperty("--skill-pointer-y", `${pointerY * 100}%`);
}

function resetSkillPointer(event) {
  event.currentTarget.style.setProperty("--skill-pointer-x", "50%");
  event.currentTarget.style.setProperty("--skill-pointer-y", "50%");
}

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className={`${sectionSurfaceClasses} scroll-mt-28 border-t border-white/10 text-white [perspective:1500px] [&>*:not(.section-build-layer)]:relative [&>*:not(.section-build-layer)]:z-[1] [&>*:not(.section-build-layer)]:[transform-style:preserve-3d]`}
    >
      <SectionBuildAnimation />
      <div className={`${sectionContentClasses} mx-auto max-w-300 px-6 py-24 sm:py-32 lg:px-0`}>
        <div className="flex flex-wrap items-end justify-between gap-5">
          <h2
            id="skills-title"
            aria-label="Tools I use."
            className={`${sectionHeadingClasses} text-[clamp(3rem,6vw,5.5rem)] leading-none font-semibold tracking-[-0.06em]`}
            data-reveal="left"
            data-section-build="type"
          >
            <GlitchText text="Tools I">Tools I</GlitchText>{" "}
            <GlitchText text="use." className="text-[#dda9c2]">
              use.
            </GlitchText>
          </h2>
          <p
            className="max-w-sm text-sm leading-6 text-white/55"
            data-reveal
            data-section-build="type"
            style={{ "--reveal-delay": "120ms" }}
          >
            Technologies I&apos;ve been learning and using across my projects.
          </p>
        </div>

        <div className="skill-grid mt-7 grid border-y border-white/10 sm:mt-10 md:grid-cols-2 xl:grid-cols-4">
          {skillGroups.map(({ label, technologies }, groupIndex) => {
            const layoutClasses =
              groupIndex === 0
                ? ""
                : groupIndex === 1
                  ? "border-t border-white/10 md:border-t-0 md:border-l md:pl-[26px] xl:border-t-0 xl:border-l xl:pl-7"
                  : groupIndex === 2
                    ? "border-t border-white/10 md:border-t xl:border-t-0 xl:border-l xl:pl-7"
                    : "border-t border-white/10 md:border-t md:border-l md:pl-[26px] xl:border-t-0 xl:border-l xl:pl-7";
            return (
              <div
                key={label}
                className={`skill-card relative min-w-0 py-5 pr-5 [--skill-pointer-x:50%] [--skill-pointer-y:50%] [transform-style:preserve-3d] [transition:background-color_260ms_ease,border-color_300ms_ease,box-shadow_350ms_ease,transform_500ms_cubic-bezier(0.16,1,0.3,1)] before:absolute before:inset-0 before:rounded-xl before:bg-[radial-gradient(360px_circle_at_var(--skill-pointer-x)_var(--skill-pointer-y),rgba(221,169,194,0.16),transparent_72%)] before:opacity-0 before:pointer-events-none before:content-[''] before:transition-opacity before:duration-[280ms] [&>*]:relative [&>*]:z-[1] sm:py-7 md:py-8 max-[640px]:pr-0 motion-safe:hover:bg-white/[0.025] motion-safe:hover:shadow-[0_20px_42px_rgba(0,0,0,0.24),0_0_22px_rgba(164,139,255,0.13)] motion-safe:hover:[transform:perspective(1000px)_translate3d(0,-5px,16px)] motion-safe:hover:before:opacity-100 [&.is-visible]:[animation:skill-card-arrive_1150ms_cubic-bezier(0.16,1,0.3,1)_backwards] [animation-delay:var(--reveal-delay,0ms)] motion-reduce:animate-none ${layoutClasses}`}
                onPointerMove={handleSkillPointerMove}
                onPointerLeave={resetSkillPointer}
              >
                <h3
                  className="text-xl font-medium"
                  data-reveal="left"
                  data-section-build="type"
                  style={{ "--reveal-delay": "80ms" }}
                >
                  {label}
                </h3>
                <ul className="mt-4 grid w-full min-w-0 grid-cols-2 gap-2 min-[641px]:grid-cols-[repeat(auto-fit,minmax(140px,1fr))]">
                  {technologies.map((technology, technologyIndex) => {
                    const { component: Icon, color } = skillIcons[technology];
                    return (
                      <li
                        key={technology}
                        className="skill-chip"
                        data-reveal="scale"
                        data-section-build="type"
                        style={{
                          "--reveal-delay": `${140 + technologyIndex * 50}ms`,
                          "--skill-icon-color": color,
                        }}
                      >
                        <Icon
                          className="size-[17px] shrink-0 text-[var(--skill-icon-color)]"
                          aria-hidden="true"
                          focusable="false"
                        />
                        <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">{technology}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
