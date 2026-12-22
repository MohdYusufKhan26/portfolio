"use client";
import { motion, useReducedMotion } from "framer-motion";

const logos = [
  { name: "Python", src: "/logos/python.svg" },
  { name: "SQL Server", src: "/logos/sqlserver.svg" },
  { name: "MySQL", src: "/logos/mysql.svg" },
  { name: "SQLyog", src: "/logos/sqlyog.svg" },
  { name: "Postman", src: "/logos/postman.svg" },
];

const DURATION = 45; // seconds for one full orbit

export default function TechOrbit() {
  const reduce = useReducedMotion();
  const spin = { duration: DURATION, repeat: Infinity, ease: "linear" as const };

  return (
    <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-full -translate-x-1/2 -translate-y-1/2 sm:w-[108%]">
      <div className="absolute inset-0 rounded-full border border-dashed border-line/60" />
      <div className="absolute inset-[14%] rounded-full border border-dashed border-line/40" />

      <motion.div className="absolute inset-0" animate={reduce ? undefined : { rotate: 360 }} transition={spin}>
        {logos.map((l, i) => {
          const angle = ((-90 + i * 72) * Math.PI) / 180;
          const left = (50 + 50 * Math.cos(angle)).toFixed(2);
          const top = (50 + 50 * Math.sin(angle)).toFixed(2);
          return (
            <div key={l.name} className="absolute -ml-7 -mt-7" style={{ left: `${left}%`, top: `${top}%` }}>
              {/* Counter-rotate so each logo stays upright while the ring turns. */}
              <motion.div
                animate={reduce ? undefined : { rotate: -360 }}
                transition={spin}
                className="glass flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={l.src} alt="" width={28} height={28} className="h-7 w-7" />
              </motion.div>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}