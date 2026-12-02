import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';

export function FuturisticBackground() {
  const { scrollY } = useScroll();
  const shouldReduceMotion = useReducedMotion();

  const orbTopY = useTransform(scrollY, [0, 1200], [0, -140]);
  const orbTopX = useTransform(scrollY, [0, 1200], [0, 90]);
  const orbRightY = useTransform(scrollY, [0, 1200], [0, 180]);
  const orbRightX = useTransform(scrollY, [0, 1200], [0, -110]);
  const gridY = useTransform(scrollY, [0, 1200], [0, -90]);
  const ringRotate = useTransform(scrollY, [0, 1400], [0, 48]);
  const beamShift = useTransform(scrollY, [0, 1400], [0, -160]);

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#FACC15]"
      aria-hidden="true"
    >
      {/* Scroll-reactive luminous solar-yellow atmospheric fields */}
      <motion.div
        style={shouldReduceMotion ? undefined : { x: orbTopX, y: orbTopY }}
        className="animate-ambient-drift absolute -top-40 -left-32 h-[38rem] w-[38rem] rounded-full blur-3xl"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(254, 249, 195, 0.9) 0%, rgba(250, 204, 21, 0) 70%)',
          }}
        />
      </motion.div>

      <motion.div
        style={shouldReduceMotion ? undefined : { x: orbRightX, y: orbRightY }}
        className="animate-ambient-drift absolute top-1/4 -right-28 h-[42rem] w-[42rem] rounded-full blur-3xl"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(245, 158, 11, 0.38) 0%, rgba(250, 204, 21, 0) 72%)',
          }}
        />
      </motion.div>

      {/* Scroll-shifting precision architectural grid */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: gridY }}
        className="absolute -inset-24 opacity-[0.15]"
      >
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(10, 10, 12, 0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(10, 10, 12, 0.28) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
            maskImage:
              'radial-gradient(ellipse 85% 75% at 50% 40%, black 35%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 85% 75% at 50% 40%, black 35%, transparent 100%)',
          }}
        />
      </motion.div>

      {/* Scroll-driven geometric refraction rings & diagonal trajectories */}
      <motion.svg
        style={shouldReduceMotion ? undefined : { y: beamShift }}
        className="absolute inset-0 h-[120%] w-full opacity-[0.09]"
        preserveAspectRatio="none"
        viewBox="0 0 1440 900"
      >
        <line x1="0" y1="220" x2="1440" y2="80" stroke="#0A0A0C" strokeWidth="1.2" />
        <line x1="0" y1="680" x2="1440" y2="510" stroke="#0A0A0C" strokeWidth="1.2" />
        <line x1="180" y1="0" x2="640" y2="900" stroke="#0A0A0C" strokeWidth="0.9" />
      </motion.svg>

      <motion.svg
        style={shouldReduceMotion ? undefined : { rotate: ringRotate }}
        className="absolute top-12 right-[6%] h-72 w-72 opacity-[0.1]"
        viewBox="0 0 240 240"
      >
        <circle
          cx="120"
          cy="120"
          r="98"
          fill="none"
          stroke="#0A0A0C"
          strokeWidth="1.2"
          strokeDasharray="10 8"
        />
        <circle cx="120" cy="120" r="64" fill="none" stroke="#0A0A0C" strokeWidth="1" />
        <line x1="120" y1="10" x2="120" y2="34" stroke="#0A0A0C" strokeWidth="1.5" />
        <line x1="120" y1="206" x2="120" y2="230" stroke="#0A0A0C" strokeWidth="1.5" />
      </motion.svg>
    </div>
  );
}
