"use client";
import { useEffect, useState } from "react";
import { ArrowDown, Mail } from "lucide-react";
import DbVisual from "./DbVisual";
import { profile } from "@/data/content";

function useTyping(words: string[]) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const word = words[i % words.length];
    const t = setTimeout(
      () => {
        if (!del) {
          setText(word.slice(0, text.length + 1));
          if (text.length + 1 === word.length) setTimeout(() => setDel(true), 1200);
        } else {
          setText(word.slice(0, text.length - 1));
          if (text.length - 1 === 0) { setDel(false); setI(i + 1); }
        }
      },
      del ? 40 : 80
    );
    return () => clearTimeout(t);
  }, [text, del, i, words]);
  return text;
}

export default function Hero() {
  const typed = useTyping(profile.typed);
  return (
    // The clip happens on this full-width wrapper (the screen edge), so the soft glow
    // behind the visual never gets cut off with a visible vertical edge.
    <div className="overflow-x-clip">
      <section
        id="home"
        className="mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-5 pb-20 pt-24 md:grid-cols-2"
      >
        <div>
          <p className="mb-4 text-sm text-muted">{profile.location}</p>
          <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl">
            Hi, I&apos;m <span className="grad-text">Mohd Yusuf Khan.</span>
          </h1>
          <p className="mt-5 h-8 font-display text-xl text-muted" aria-label={profile.title}>
            {typed}<span className="ml-0.5 inline-block w-px animate-pulse bg-cyan-400">&nbsp;</span>
          </p>
          <p className="mt-6 max-w-md text-muted">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary"><ArrowDown className="h-4 w-4" /> Explore My Work</a>
            <a href="#contact" className="btn-ghost"><Mail className="h-4 w-4" /> Contact Me</a>
          </div>
        </div>
        <DbVisual />
      </section>
    </div>
  );
}