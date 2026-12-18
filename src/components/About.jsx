import GlitchText from "./GlitchText.jsx";
import SectionBuildAnimation from "./SectionBuildAnimation.jsx";
import {
  sectionContentClasses,
  sectionHeadingClasses,
  sectionSurfaceClasses,
} from "./tailwindUtilities.js";
import { faqEntries } from "../faqData.js";
import { projects } from "../projectData.js";
import { siteIdentity } from "../siteIdentity.js";

const details = [
  { label: "Study", value: "Software Engineering" },
  { label: "Based", value: siteIdentity.location },
  {
    label: "Work",
    value: `${siteIdentity.jobTitle} at ${siteIdentity.employer}`,
  },
];

const experience = [
  {
    role: "Full-Stack Developer",
    company: "codeWithKeen",
    period: "Nov 2026 — Present",
    detail: "Working as a Full-Stack Developer at codeWithKeen.",
  },
  {
    role: "Sales Specialist / CRM & Sales Executive",
    company: "BlackTech — RestroX",
    period: "Apr — Jul 2026",
    detail:
      "Ran remote product demos, helped clients, and relayed product issues to the development team.",
  },
  {
    role: "POS Software Sales",
    company: "Paisa Experience",
    period: "Around 7 months",
    detail:
      "Discussed business needs with customers and explained how POS tools could support their day-to-day work.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className={`${sectionSurfaceClasses} scroll-mt-28 border-t border-white/10 text-white perspective-[1500px] [&>*:not(.section-build-layer)]:relative [&>*:not(.section-build-layer)]:z-1 [&>*:not(.section-build-layer)]:transform-3d [&>div:not(.section-build-layer)_h2]:animate-[section-heading-glow_8s_ease-in-out_infinite_alternate] [&>div:not(.section-build-layer)_h2]:[text-shadow:0_0_24px_rgba(164,139,255,0.09)] motion-reduce:[&>div:not(.section-build-layer)_h2]:animate-none`}
    >
      <SectionBuildAnimation />
      <div className={`${sectionContentClasses} mx-auto max-w-300 px-6 py-24 sm:py-32 lg:px-0`}>
        <div className="grid gap-12 py-12 md:py-20">
          <div className="max-w-3xl">
            <p
              className="mb-5 font-mono text-[10px] tracking-[0.16em] text-white/45 uppercase"
              data-reveal
              data-section-build="type"
            >
              Software engineering · GCES
            </p>
            <h2
              id="about-title"
              aria-label={`About ${siteIdentity.name}, ${siteIdentity.jobTitle} based in ${siteIdentity.location}`}
              className={`${sectionHeadingClasses} font-editorial text-[clamp(3.4rem,6.5vw,5.75rem)] leading-[0.91] font-normal tracking-[-0.055em]`}
            >
              <span className="sr-only">
                About {siteIdentity.name}, {siteIdentity.jobTitle} based in {siteIdentity.location}
              </span>
              <span
                aria-hidden="true"
                className="block"
                data-reveal
                data-section-build="type"
              >
                <GlitchText text="I'm" block>
                  I&apos;m
                </GlitchText>
                {" "}
                <GlitchText text="Darshan." className="text-[#dda9c2]" block>
                  Darshan.
                </GlitchText>
              </span>
            </h2>
            <div
              className="mt-8 max-w-xl text-[15px] leading-7 text-white/65 sm:text-base sm:leading-8"
              style={{ "--reveal-delay": "120ms" }}
            >
              <p data-reveal data-section-build="type">
                {siteIdentity.bio}
              </p>
              <p
                className="mt-4"
                data-reveal
                data-section-build="type"
                style={{ "--reveal-delay": "100ms" }}
              >
                Before focusing on development, I spent around 11 months in POS
                software sales. Working directly with clients taught me to
                understand their needs and communicate useful feedback to a
                software team.
              </p>
            </div>

            <dl
              className="mt-12 grid border-y border-white/10 sm:grid-cols-3"
            >
              {details.map(({ label, value }, index) => (
                <div
                  key={label}
                  data-reveal
                  data-section-build="type"
                  style={{ "--reveal-delay": `${index * 100}ms` }}
                  className={`about-fact py-5 transform-3d [transition:opacity_780ms_cubic-bezier(0.16,1,0.3,1),filter_780ms_cubic-bezier(0.16,1,0.3,1),transform_420ms_cubic-bezier(0.16,1,0.3,1),background-color_280ms_ease,box-shadow_360ms_ease] motion-safe:hover:bg-white/2.5 motion-safe:hover:shadow-[0_22px_40px_rgba(0,0,0,0.22),0_0_20px_rgba(221,169,194,0.12)] motion-safe:hover:transform-[perspective(900px)_translate3d(0,-4px,14px)] [&.is-visible]:animate-[about-fact-arrive_1100ms_cubic-bezier(0.16,1,0.3,1)_backwards] [animation-delay:var(--reveal-delay,0ms)] motion-reduce:animate-none ${
                    index > 0
                      ? "border-t border-white/10 sm:border-t-0 sm:border-l sm:pl-6"
                      : ""
                  } ${index < details.length - 1 ? "sm:pr-6" : ""}`}
                >
                  <dt
                    className="text-[11px] font-medium tracking-[0.12em] text-white/80 uppercase [text-shadow:1px_1px_0_#ed347b,2px_2px_0_#a91b52]"
                    data-reveal
                  >
                    {label}
                  </dt>
                  <dd
                    className="mt-2 text-base font-semibold text-white/90 [text-shadow:1px_1px_0_#ff91bb,2px_2px_0_#ff6aa4,3px_3px_0_#ed347b,4px_4px_0_#a91b52] sm:text-lg"
                    data-reveal
                    style={{ "--reveal-delay": "90ms" }}
                  >
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <section
          aria-labelledby="quick-facts-title"
          className="mt-10 border-t border-white/12 pt-8 sm:mt-12 sm:pt-10"
        >
          <h3
            id="quick-facts-title"
            className="font-editorial text-3xl font-normal tracking-[-0.04em] text-white sm:text-4xl"
          >
            Quick facts
          </h3>
          <ul className="mt-5 grid gap-3 text-sm leading-6 text-white/65 sm:grid-cols-2">
            <li>
              Role: {siteIdentity.name} is a {siteIdentity.jobTitle} at{" "}
              {siteIdentity.employer}.
            </li>
            <li>Location: {siteIdentity.name} is based in {siteIdentity.location}.</li>
            <li>
              Stack: React, Node.js, Express.js, MongoDB, JavaScript, Tailwind
              CSS, Mongoose, and Vite.
            </li>
            <li>
              Live projects:{" "}
              {projects
                .filter((project) => project.status === "LIVE" && project.url)
                .map((project, index, liveProjects) => (
                  <span key={project.slug}>
                    <a
                      className="text-white underline decoration-white/35 underline-offset-4"
                      href={`/projects/${project.slug}/`}
                    >
                      {project.name}
                    </a>
                    {index < liveProjects.length - 1 ? ", " : "."}
                  </span>
                ))}
            </li>
            <li>
              Contact: email{" "}
              <a
                className="text-white underline decoration-white/35 underline-offset-4"
                href="mailto:darshanbhattarai2007@icloud.com"
              >
                darshanbhattarai2007@icloud.com
              </a>
              .
            </li>
          </ul>
        </section>

        <div className="mt-16 sm:mt-24">
          <div
            className="border-b border-white/15 pb-5"
            data-reveal
            data-section-build="type"
          >
            <h3
              aria-label="Experience"
              className="font-editorial text-3xl font-normal tracking-[-0.04em] text-white sm:text-4xl"
            >
              <GlitchText text="Experience">Experience</GlitchText>
            </h3>
          </div>
          <div>
            {experience.map(({ role, company, period, detail }, index) => (
              <article
                key={company}
                className="about-experience grid gap-x-10 gap-y-3 border-b border-white/10 py-7 sm:py-8 md:grid-cols-[130px_minmax(0,0.9fr)_minmax(0,1fr)] md:gap-10 transform-3d [transition:opacity_780ms_cubic-bezier(0.16,1,0.3,1),filter_780ms_cubic-bezier(0.16,1,0.3,1),transform_420ms_cubic-bezier(0.16,1,0.3,1),background-color_280ms_ease,box-shadow_360ms_ease] motion-safe:hover:bg-white/2.5 motion-safe:hover:shadow-[0_22px_40px_rgba(0,0,0,0.22),0_0_20px_rgba(221,169,194,0.12)] motion-safe:hover:transform-[perspective(900px)_translate3d(0,-4px,14px)] [&.is-visible]:animate-[about-experience-arrive_1250ms_cubic-bezier(0.16,1,0.3,1)_backwards] [animation-delay:var(--reveal-delay,0ms)] motion-reduce:animate-none"
                data-section-build="type"
                style={{ "--reveal-delay": `${index * 130}ms` }}
              >
                <p className="font-mono text-[11px] tracking-[0.08em] text-[#dda9c2]">
                  {period}
                </p>
                <div>
                  <h4 className="text-lg font-medium leading-snug tracking-tight text-white sm:text-xl">
                    {role}
                  </h4>
                  <p className="mt-2 text-sm text-white/50">{company}</p>
                </div>
                <p className="max-w-lg text-sm leading-6 text-white/60 md:pt-1">
                  {detail}
                </p>
              </article>
            ))}
          </div>
        </div>

        <section
          id="faq"
          aria-labelledby="faq-title"
          className="mt-10 border-t border-white/12 pt-8 sm:mt-12 sm:pt-10"
        >
          <h3
            id="faq-title"
            className="font-editorial text-3xl font-normal tracking-[-0.04em] text-white sm:text-4xl"
          >
            Quick answers
          </h3>
          <div className="mt-7 grid gap-7 sm:grid-cols-2">
            {faqEntries.map(({ question, answer }) => (
              <article key={question}>
                <h4 className="text-sm font-semibold text-white">{question}</h4>
                <p className="mt-2 text-sm leading-6 text-white/60">{answer}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
