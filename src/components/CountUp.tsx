import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";

type CountUpProps = {
  to: number;
  suffix?: string;
  duration?: number;
};

function CountUp({ to, suffix = "", duration = 2.5 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reducedMotion = useReducedMotion();

  const count = useMotionValue(reducedMotion ? to : 0);
  const text = useTransform(count, (value) => `${Math.round(value)}${suffix}`);

  useEffect(() => {
    if (!inView || reducedMotion) return;
    const controls = animate(count, to, { duration, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [inView, reducedMotion, count, to, duration]);

  return <motion.span ref={ref}>{text}</motion.span>;
}

export default CountUp;
