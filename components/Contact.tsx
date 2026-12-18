"use client";
import { FormEvent, useState } from "react";
import { Linkedin, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import Section from "./Section";
import { profile } from "@/data/content";

type Errors = Partial<Record<"name" | "email" | "message", string>>;
type Status = "idle" | "sending" | "success" | "error";

export default function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const name = String(f.get("name") || "").trim();
    const email = String(f.get("email") || "").trim();
    const message = String(f.get("message") || "").trim();

    const next: Errors = {};
    if (name.length < 2) next.name = "Enter your name (at least 2 characters).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter a valid email address.";
    if (message.length < 10) next.message = "Write a message of at least 10 characters.";
    setErrors(next);
    if (Object.keys(next).length) return;

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!accessKey) {
      setStatus("error");
      setFeedback("The contact form is not configured yet. Please email me directly.");
      return;
    }

    setStatus("sending");
    setFeedback("");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Portfolio enquiry from ${name}`,
          from_name: name,
          name,
          email,
          message,
          botcheck: f.get("botcheck") ? true : false,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setStatus("success");
        setFeedback("Message sent. I will get back to you soon.");
        form.reset();
      } else {
        throw new Error(data.message || "Request failed");
      }
    } catch {
      setStatus("error");
      setFeedback("Could not send your message. Please try again or email me directly.");
    }
  };

  const field = "w-full rounded-xl border border-line bg-bg px-4 py-3 text-sm outline-none focus:border-blue-500";

  return (
    <Section id="contact" title="Get in touch" subtitle="Open to SQL Developer and Database Engineer roles.">
      <div className="grid gap-10 md:grid-cols-2">
        <ul className="space-y-5 text-sm">
          <li className="flex items-center gap-3"><Mail className="h-5 w-5 text-blue-400" />
            <a href={`mailto:${profile.email}`} className="hover:underline">{profile.email}</a></li>
          {profile.phone && (
            <li className="flex items-center gap-3"><Phone className="h-5 w-5 text-blue-400" />
              <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="hover:underline">{profile.phone}</a></li>
          )}
          <li className="flex items-center gap-3"><Linkedin className="h-5 w-5 text-blue-400" />
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline">LinkedIn profile</a></li>
          <li className="flex items-center gap-3"><MapPin className="h-5 w-5 text-blue-400" />{profile.location}</li>
        </ul>

        <form onSubmit={onSubmit} noValidate className="glass space-y-4 rounded-2xl p-6">
          <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          {(["name", "email", "message"] as const).map((k) => (
            <div key={k}>
              <label htmlFor={k} className="mb-1 block text-sm capitalize">{k}</label>
              {k === "message" ? (
                <textarea id={k} name={k} rows={4} className={field} aria-invalid={!!errors[k]} />
              ) : (
                <input id={k} name={k} type={k === "email" ? "email" : "text"} className={field} aria-invalid={!!errors[k]} />
              )}
              {errors[k] && <p role="alert" className="mt-1 text-xs text-red-400">{errors[k]}</p>}
            </div>
          ))}
          <button type="submit" disabled={status === "sending"} className="btn-primary disabled:opacity-60">
            {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            {status === "sending" ? "Sending..." : "Send message"}
          </button>
          {feedback && (
            <p role="status" className={`text-sm ${status === "success" ? "text-green-400" : "text-red-400"}`}>
              {feedback}
            </p>
          )}
        </form>
      </div>
    </Section>
  );
}
