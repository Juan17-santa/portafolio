import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

const progressStops = [0, 1 / 3, 2 / 3, 1];
function SectionTransition({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.6", "end 0.4", "end start"],
  });

  const opacity = useTransform(scrollYProgress, progressStops, [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, progressStops, [56, 0, 0, -40]);
  const blur = useTransform(scrollYProgress, progressStops, [10, 0, 0, 10]);
  const filter = useTransform(blur, (value) =>
    value < 0.15 ? "none" : `blur(${value}px)`,
  );

  if (reducedMotion) {
    return <div>{children}</div>;
  }

  return (
    <motion.div ref={ref} style={{ opacity, y, filter }}>
      {children}
    </motion.div>
  );
}

export default SectionTransition;
