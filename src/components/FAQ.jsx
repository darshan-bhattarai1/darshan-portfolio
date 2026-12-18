import { faqEntries } from "../faqData.js";
import { sectionContentClasses } from "./tailwindUtilities.js";

export default function FAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="mt-10 border-t border-white/12 pt-8 sm:mt-12 sm:pt-10"
    >
      <div
        className={`${sectionContentClasses} mx-auto max-w-300 px-6 pb-24 sm:pb-32 lg:px-0`}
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
      </div>
    </section>
  );
}
