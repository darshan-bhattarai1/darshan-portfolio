import { FaFacebookF, FaInstagram, FaLinkedin } from "react-icons/fa";
import { FiArrowRight, FiMapPin } from "react-icons/fi";
import { SiGithub } from "react-icons/si";
import GlitchText from "./GlitchText.jsx";
import SectionBuildAnimation from "./SectionBuildAnimation.jsx";
import {
  sectionContentClasses,
  sectionSurfaceClasses,
} from "./tailwindUtilities.js";
import FAQ from "./FAQ.jsx";

const email = "darshanbhattarai2007@icloud.com";
const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/darshanbhattarai850/?hl=en",
    Icon: FaInstagram,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/darshan.bhattarai.892827",
    Icon: FaFacebookF,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/darshan-bhattarai-193016411/",
    Icon: FaLinkedin,
  },
  {
    label: "GitHub",
    href: "https://github.com/darshan-bhattarai1",
    Icon: SiGithub,
  },
];

export default function Contact() {
  return (
    <>
    <section
      id="contact"
      aria-labelledby="contact-title"
      className={`${sectionSurfaceClasses} scroll-mt-28 border-t border-white/10 text-white [perspective:1500px] bg-[radial-gradient(ellipse_at_12%_0%,rgba(221,169,194,0.07),transparent_38%),linear-gradient(180deg,transparent,rgba(255,255,255,0.015))]`}
    >
      <SectionBuildAnimation />
      <div className={`${sectionContentClasses} mx-auto max-w-300 px-6 py-24 sm:py-32 lg:px-0`}>
        <div className="contact-heading-row flex items-center justify-between gap-5 border-b border-white/12 pb-4 max-[767px]:items-start">
          <p
            className="contact-open-note m-0 max-[767px]:max-w-[140px] text-right text-[10px] font-semibold tracking-[0.15em] text-white/75 uppercase max-[767px]:leading-[1.6]"
            data-reveal="right"
            data-section-build="type"
            style={{ "--reveal-delay": "100ms" }}
          >
            Full-Stack Developer
          </p>
        </div>

        <div className="contact-intro mt-[clamp(56px,9vw,112px)] grid grid-cols-[minmax(0,1.25fr)_minmax(240px,0.75fr)] items-end gap-[clamp(40px,8vw,120px)] max-[767px]:mt-[52px] max-[767px]:grid-cols-1 max-[767px]:gap-7">
          <div className="contact-lead min-w-0 [perspective:1100px]">
            <h2
              id="contact-title"
              aria-label="Let's talk."
              className="contact-title group/contact-title m-0 origin-left text-[clamp(5rem,11vw,9.5rem)] font-[550] leading-[0.84] tracking-[-0.085em] [transform-style:preserve-3d] [transition:transform_400ms_cubic-bezier(0.16,1,0.3,1)] max-[767px]:text-[clamp(3.75rem,16vw,7rem)]"
              data-reveal="left"
              data-section-build="type"
              style={{ "--reveal-delay": "80ms" }}
            >
              <GlitchText text="Let's talk" className="group-hover/contact-title:[transform:translate3d(0,-2px,22px)] group-hover/contact-title:before:[animation:hero-glitch-burst_420ms_steps(1,end)] group-hover/contact-title:after:[animation:hero-glitch-burst_420ms_steps(1,end)_40ms]">
                Let&apos;s talk
              </GlitchText>
              <span className="contact-title-period inline-block text-[#dda9c2] [text-shadow:0_1px_0_rgba(125,76,100,0.7),0_2px_0_rgba(93,55,74,0.48),0_12px_26px_rgba(221,169,194,0.12)] [transform:translateZ(16px)] [transition:transform_400ms_cubic-bezier(0.16,1,0.3,1)] group-hover/contact-title:[transform:translateZ(28px)]"
                aria-hidden="true"
              >
                .
              </span>
            </h2>
          </div>
          <div
            className="contact-aside max-w-[360px] justify-self-end border-l border-[#dda9c2]/46 py-1 pl-[22px] max-[767px]:max-w-[460px] max-[767px]:justify-self-start max-[767px]:p-0 max-[767px]:pl-4"
            data-reveal="right"
            data-section-build="type"
            style={{ "--reveal-delay": "160ms" }}
          >
            <p className="m-0 text-[15px] leading-[1.8] text-white/66 max-[767px]:text-sm">
              Have a project or a question? Send me a note and tell me what you
              have in mind.
            </p>
            <div className="contact-location mt-5 flex flex-wrap items-center gap-2 text-[10px] text-white/70">
              <FiMapPin className="text-[13px] text-[#dda9c2]" aria-hidden="true" />
              <span>Pokhara, Nepal</span>
              <span className="text-white/25" aria-hidden="true">
                ·
              </span>
              <span>Working worldwide</span>
            </div>
          </div>
        </div>

        <a
          className="contact-email-link group/contact-email relative mt-[clamp(56px,8vw,104px)] block border-y border-white/18 py-5 pb-6 text-white no-underline max-[767px]:mt-[54px] max-[767px]:py-[18px] max-[767px]:pb-5 after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-left after:scale-x-0 after:bg-[#dda9c2] after:content-[''] after:[transition:transform_500ms_cubic-bezier(0.16,1,0.3,1)] hover:after:scale-x-100 focus-visible:after:scale-x-100"
          href={`mailto:${email}`}
          data-reveal
          data-section-build="type"
          style={{ "--reveal-delay": "220ms" }}
        >
          <span className="contact-email-caption text-[9px] font-semibold tracking-[0.15em] text-white/70 uppercase">
            Projects, questions, collaborations
          </span>
          <span className="contact-email-row mt-3 flex items-center justify-between gap-4 max-[767px]:gap-[10px]">
            <span className="contact-email-address min-w-0 [overflow-wrap:anywhere] text-[clamp(1.25rem,3.8vw,3.25rem)] font-medium leading-[1.12] tracking-[-0.055em] [transition:color_250ms_ease,transform_400ms_cubic-bezier(0.16,1,0.3,1)] group-hover/contact-email:[transform:translateZ(8px)] group-hover/contact-email:text-[#f0cadd] max-[767px]:text-[clamp(1.05rem,5.4vw,1.7rem)]">
              {email}
            </span>
            <FiArrowRight className="shrink-0 text-[23px] text-[#dda9c2] [transition:transform_350ms_cubic-bezier(0.16,1,0.3,1)] group-hover/contact-email:[transform:translate3d(4px,0,10px)] md:text-[28px]" aria-hidden="true" />
          </span>
        </a>

      </div>
    </section>
    <FAQ />
    <div
      className={`${sectionContentClasses} contact-footer-scope relative mx-auto max-w-300 px-6 pb-24 sm:pb-32 lg:px-0`}
    >
      <SectionBuildAnimation rootSelector=".contact-footer-scope" />
      <footer
        className="contact-footer mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-4 text-[9px] leading-[1.5] tracking-[0.1em] text-white/85 uppercase max-[767px]:grid-cols-[1fr_auto] max-[767px]:gap-x-[10px] max-[767px]:gap-y-[14px]"
      >
        <p className="m-0" data-section-build="type">
          Full-Stack Developer <span>·</span> Pokhara, Nepal
        </p>
        <div
          className="contact-social-links inline-flex items-center justify-center gap-[14px] max-[767px]:gap-2"
          role="group"
          aria-label="Social profiles"
        >
          {socialLinks.map(({ label, href, Icon }) => (
            <a
              key={label}
              className="contact-social-link inline-flex items-center justify-center text-[14px] text-white/75 [transition:color_200ms_ease,filter_200ms_ease,transform_200ms_ease] [&_svg]:text-[#dda9c2] motion-safe:hover:text-white motion-safe:hover:drop-shadow-[0_0_8px_rgba(221,169,194,0.55)] motion-safe:hover:[transform:translate3d(0,-3px,8px)_scale(1.1)] max-[767px]:size-7"
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
            >
              <Icon aria-hidden="true" />
            </a>
          ))}
        </div>
        <p
          className="m-0 text-right max-[767px]:col-span-full max-[767px]:text-left"
          data-section-build="type"
        >
          © 2026 Darshan Bhattarai
        </p>
      </footer>
    </div>
    </>
  );
}
