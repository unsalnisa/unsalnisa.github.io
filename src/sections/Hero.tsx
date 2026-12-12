import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import SplitText from "../components/SplitText";
import Magnetic from "../components/Magnetic";
import { goToSection } from "../router";

/** A floating geometric piece that drifts with the pointer by its own depth. */
function Piece({ mx, my, depth, className, children, rotate = 0 }: {
  mx: MotionValue<number>; my: MotionValue<number>; depth: number; className: string; children?: React.ReactNode; rotate?: number;
}) {
  const x = useTransform(mx, (v) => v * depth);
  const y = useTransform(my, (v) => v * depth);
  const r = useTransform(mx, (v) => rotate + v * depth * 0.08);
  return <motion.div aria-hidden className={`absolute ${className}`} style={{ x, y, rotate: r }}>{children}</motion.div>;
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 60, damping: 18 });
  const my = useSpring(rawY, { stiffness: 60, damping: 18 });

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const titleScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 0.82]);
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "28%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const artY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-30%"]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden px-5 pb-10 pt-[44svh] md:px-10 md:pb-14 md:pt-28"
      onPointerMove={(e) => {
        if (reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        rawX.set(((e.clientX - r.left) / r.width - 0.5) * 60);
        rawY.set(((e.clientY - r.top) / r.height - 0.5) * 60);
      }}
      onPointerLeave={() => { rawX.set(0); rawY.set(0); }}
    >
      {/* Cursor-reactive geometric composition */}
      <motion.div className="pointer-events-none absolute inset-0" style={{ y: artY }}>
        <div className="absolute right-[-10vw] top-[8vh] h-[78vh] w-[60vw] max-md:right-[-24vw] max-md:top-[9vh] max-md:h-[30vh] max-md:w-[100vw]">
          <Piece mx={mx} my={my} depth={0.6} className="left-[18%] top-[6%] h-[min(36vw,420px)] w-[min(36vw,420px)] max-md:h-[44vw] max-md:w-[44vw]">
            <motion.div className="h-full w-full rounded-full bg-coral" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.3 }} />
          </Piece>
          <Piece mx={mx} my={my} depth={-1.1} rotate={-12} className="left-[52%] top-[38%] h-[min(18vw,220px)] w-[min(18vw,220px)] max-md:h-[24vw] max-md:w-[24vw]">
            <motion.div className="h-full w-full border border-ink bg-saffron" initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0 }} transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1], delay: 0.55 }} />
          </Piece>
          <Piece mx={mx} my={my} depth={1.6} className="left-[34%] top-[76%] h-[min(12vw,140px)] w-[min(24vw,280px)] max-md:h-[14vw] max-md:w-[28vw]">
            <motion.div className="h-full w-full rounded-t-full bg-sky" initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} style={{ originY: 1 }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.75 }} />
          </Piece>
          <Piece mx={mx} my={my} depth={-0.4} className="left-[30%] top-[2%] h-[1px] w-[min(46vw,560px)] max-md:w-[70vw]">
            <motion.div className="h-full w-full bg-ink/40" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} style={{ originX: 0 }} transition={{ duration: 1.6, delay: 0.9 }} />
          </Piece>
          <Piece mx={mx} my={my} depth={2.2} className="left-[72%] top-[20%] max-md:left-[62%]">
            <motion.div className="h-6 w-6 rounded-full border-2 border-ink bg-orange" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} />
          </Piece>
          <Piece mx={mx} my={my} depth={-1.8} className="left-[74%] top-[72%] max-md:hidden">
            <motion.svg width="120" height="120" viewBox="0 0 120 120" initial={{ opacity: 0, rotate: -90 }} animate={{ opacity: 1, rotate: 0 }} transition={{ delay: 1, duration: 1.2 }}>
              {[...Array(5)].map((_, r) => [...Array(5)].map((_, c) => <circle key={`${r}${c}`} cx={12 + c * 24} cy={12 + r * 24} r="2.5" fill="#E990A2" />))}
            </motion.svg>
          </Piece>
        </div>
      </motion.div>

      <div className="relative mx-auto w-full max-w-[1440px]">
        <motion.div className="label mb-8 flex flex-wrap gap-x-6 gap-y-2 text-mute" style={{ opacity: fade }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>
          <span>Software Engineering</span><span className="text-coral">/</span>
          <span>Frontend Development</span><span className="text-saffron">/</span>
          <span>Digital Product Design</span>
        </motion.div>

        <motion.h1
          className="font-display text-[clamp(3.4rem,11.5vw,12.5rem)] leading-[0.86] tracking-[-0.035em]"
          style={{ scale: titleScale, y: titleY, transformOrigin: "left bottom" }}
          data-cursor="text"
        >
          <span className="block"><SplitText text="Curiosity turns" hover delay={0.2} /></span>
          <span className="block pl-[8vw] italic max-md:pl-0"><SplitText text="into creation." hover delay={0.55} colors={["#E0070F", "#F03172", "#FFAE00", "#273287"]} /></span>
        </motion.h1>

        <motion.div className="mt-10 flex flex-col gap-8 md:mt-14 md:flex-row md:items-end md:justify-between" style={{ opacity: fade }}>
          <motion.p
            className="max-w-md text-lg leading-relaxed text-ink/80 md:text-xl"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.8 }}
          >
            I'm Nisa — a Software Engineering student exploring the intersection of technology, design, and intelligent digital experiences.
          </motion.p>

          <motion.div className="flex items-center gap-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.35, duration: 0.8 }}>
            <Magnetic strength={0.45}>
              <a
                href="#work"
                onClick={(e) => { e.preventDefault(); goToSection("work"); }}
                data-cursor="link" data-cursor-label="EXPLORE"
                className="group relative grid h-32 w-32 place-items-center overflow-hidden rounded-full bg-ink text-paper md:h-36 md:w-36"
              >
                <span className="absolute inset-0 translate-y-full rounded-full bg-coral transition-transform duration-500 ease-out group-hover:translate-y-0" />
                <span className="relative text-center text-sm">See the<br /><em className="font-display text-xl not-italic">work</em></span>
              </a>
            </Magnetic>
            <a href="#about" onClick={(e) => { e.preventDefault(); goToSection("about"); }} className="flex flex-col items-center gap-3" aria-label="Scroll to about">
              <span className="label text-mute [writing-mode:vertical-rl]">Scroll</span>
              <span className="relative block h-16 w-px overflow-hidden bg-line">
                <motion.span className="absolute left-0 top-0 h-6 w-px bg-ink" animate={reduce ? undefined : { y: [-24, 64] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }} />
              </span>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
