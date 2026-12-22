"use client";
import { motion } from "framer-motion";
import { Database, Server } from "lucide-react";
import TechOrbit from "./TechOrbit";

const lines = [
  ["text-violet-400", "WITH scans AS ("],
  ["text-fg", "  SELECT * FROM qr_scans"],
  ["text-fg", "  WHERE scanned_at >= :from"],
  ["text-violet-400", ")"],
  ["text-blue-400", "SELECT s.code, COUNT(*)"],
  ["text-blue-400", "FROM scans s JOIN items i"],
  ["text-fg", "  ON i.code = s.code"],
  ["text-cyan-400", "GROUP BY s.code;"],
];

export default function DbVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md py-12" aria-hidden="true">
      <TechOrbit />
      <div className="absolute -inset-8 rounded-full bg-gradient-to-tr from-blue-600/25 via-violet-600/20 to-cyan-400/20 blur-3xl" />
      <div className="glass relative z-10 rounded-2xl p-5 shadow-2xl">
        <div className="mb-4 flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
          <span className="ml-3 text-xs text-muted">query.sql (illustrative)</span>
        </div>
        <pre className="font-mono text-[13px] leading-6">
          {lines.map(([c, t], i) => (
            <motion.div
              key={i}
              className={c}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.3 + i * 0.12 }}
            >
              {t}
            </motion.div>
          ))}
        </pre>
        <div className="mt-5 flex items-center justify-between rounded-xl border border-line p-3">
          <Server className="h-5 w-5 text-blue-400" />
          <div className="relative mx-3 h-px flex-1 bg-line">
            <motion.span
              className="absolute -top-1 h-2 w-2 rounded-full bg-cyan-400"
              animate={{ left: ["0%", "100%"] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: "linear" }}
            />
          </div>
          <Database className="h-5 w-5 text-violet-400" />
        </div>
      </div>
    </div>
  );
}