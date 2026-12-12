import { motion, useReducedMotion } from "motion/react";
import Magnetic from "../components/Magnetic";
import SplitText from "../components/SplitText";
import EasterEgg from "../components/EasterEgg";
import { site } from "../data/site";

function Signature() {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 420 140" className="h-auto w-[min(420px,80vw)]" role="img" aria-label="Signature: Nisa">
      <motion.text
        x="10" y="110"
        fontFamily="Instrument Serif, Georgia, serif" fontStyle="italic" fontSize="120"
        fill="transparent" stroke="#181A4D" strokeWidth="1.2"
        strokeDasharray="900" initial={reduce ? false : { strokeDashoffset: 900, fill: "rgba(24,26,77,0)" }}
        whileInView={{ strokeDashoffset: 0, fill: "rgba(24,26,77,1)" }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ strokeDashoffset: { duration: 2.4, ease: "easeInOut" }, fill: { delay: 2, duration: 0.8 } }}
      >
        Nisa
      </motion.text>
      <motion.path d="M200 118 C 260 100, 330 128, 405 96" fill="none" stroke="#181A4D" strokeWidth="1.5" strokeLinecap="round"
        initial={reduce ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ delay: 2.2, duration: 0.9 }} />
    </svg>
  );
}

export default function Contact() {
  const links = [
    { label: "Email", href: `mailto:${site.email}`, sub: site.email },
    { label: "GitHub", href: site.github, sub: "@unsalnisa" },
    ...(site.linkedin ? [{ label: "LinkedIn", href: site.linkedin, sub: "Let's connect" }] : []),
    { label: "Résumé", href: site.cv, sub: "PDF" },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-coral text-ink">
      <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-28 md:px-10 md:pt-40">
        <div className="label mb-14 flex items-center gap-4 text-ink/60">
          <span>( 05 )</span><span className="h-px w-16 bg-ink/25" /><span>Let's create</span>
        </div>

        <h2 id="contact-title" className="font-display text-[clamp(3rem,9.5vw,10rem)] leading-[0.88] tracking-[-0.03em]" data-cursor="text">
          <SplitText text="Something interesting" inView stagger={0.02} hover />
          <span className="block italic text-paper"><SplitText text="starts with an idea." inView delay={0.35} stagger={0.02} hover /></span>
        </h2>

        <div className="mt-14 flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
          <p className="max-w-sm text-xl text-ink/75">Have a project in mind? I'd love to hear about it.</p>
          <Magnetic strength={0.4}>
            <a href={`mailto:${site.email}`} data-cursor-label="SAY HI"
              className="group relative grid h-40 w-40 place-items-center overflow-hidden rounded-full bg-indigo text-paper md:h-48 md:w-48">
              <span className="absolute inset-0 scale-0 rounded-full bg-saffron transition-transform duration-500 ease-out group-hover:scale-100" />
              <span className="relative font-display text-2xl italic transition-colors group-hover:text-indigo">Get in touch</span>
            </a>
          </Magnetic>
        </div>

        <ul className={`mt-20 grid border-t border-ink/20 sm:grid-cols-2 ${links.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {links.map((l) => (
            <li key={l.label} className="border-b border-ink/20 sm:odd:border-r sm:border-ink/20 lg:border-r lg:last:border-r-0">
              <Magnetic strength={0.15} className="block w-full">
                <a href={l.href} target={l.href.startsWith("http") || l.href.endsWith(".pdf") ? "_blank" : undefined} rel="noopener"
                  data-cursor-label="OPEN" className="group flex items-center justify-between px-1 py-7 sm:px-6">
                  <span>
                    <span className="block font-display text-3xl transition-all group-hover:italic group-hover:text-paper">{l.label}</span>
                    <span className="label mt-1 block text-ink/55">{l.sub}</span>
                  </span>
                  <span className="text-xl transition-transform duration-500 group-hover:-rotate-45">→</span>
                </a>
              </Magnetic>
            </li>
          ))}
        </ul>

        <div className="mt-20 flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          <Signature />
          <div className="flex flex-col items-start gap-3 md:items-end">
            <EasterEgg />
            <p className="label text-ink/55">© {new Date().getFullYear()} · Designed & built by Nisa Ünsal</p>
            <a href="#top" className="label text-ink/70 hover:text-paper" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Back to top ↑</a>
          </div>
        </div>
      </div>
    </section>
  );
}
