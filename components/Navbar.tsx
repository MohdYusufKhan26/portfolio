"use client";
import { useState } from "react";
import { Download, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { navLinks, profile } from "@/data/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="glass fixed inset-x-0 top-0 z-50 border-x-0 border-t-0">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Main">
        <a href="#home" className="font-display text-lg font-semibold">
          Yusuf<span className="grad-text">.sql</span>
        </a>
        <ul className="hidden items-center gap-7 text-sm text-muted md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition hover:text-fg">{l.label}</a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href={profile.resume} download className="btn-primary hidden !px-4 !py-2 sm:inline-flex">
            <Download className="h-4 w-4" /> Download Resume
          </a>
          <button
            className="rounded-lg border border-line p-2 md:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="border-t border-line px-5 pb-4 md:hidden">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="block py-3 text-sm">{l.label}</a>
            </li>
          ))}
          <li className="pt-2">
            <a href={profile.resume} download className="btn-primary w-full justify-center">
              <Download className="h-4 w-4" /> Download Resume
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
