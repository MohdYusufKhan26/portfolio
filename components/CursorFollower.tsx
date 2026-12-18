"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CursorFollower() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const smoothX = useSpring(x, { stiffness: 500, damping: 35, mass: 0.4 });
  const smoothY = useSpring(y, { stiffness: 500, damping: 35, mass: 0.4 });

  useEffect(() => {
    // Show the dot only on devices with a real mouse, not on touch screens.
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const target = e.target as Element | null;
      setActive(!!target?.closest("a, button, input, textarea, label"));
    };
    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: smoothX, y: smoothY }}
      className="pointer-events-none fixed left-0 top-0 -z-10"
    >
      <motion.div
        animate={{ scale: active ? 2.2 : 1.5, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        className="-ml-1.5 -mt-1.5 h-3 w-3 rounded-full bg-violet-600 shadow-[0_0_14px_5px_rgba(124,58,237,0.45)] dark:bg-white dark:shadow-[0_0_14px_5px_rgba(255,255,255,0.55)]"
      />
    </motion.div>
  );
}