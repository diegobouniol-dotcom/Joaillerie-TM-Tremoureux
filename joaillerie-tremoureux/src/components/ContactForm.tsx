"use client";

import { useState } from "react";

const PROJECT_TYPES = [
  "Création sur-mesure",
  "Transformation",
  "Réparation",
  "Horlogerie",
  "Autre",
];

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const formData = new FormData(e.currentTarget);
      const res = await fetch("https://formspree.io/f/your-form-id", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("ok");
        e.currentTarget.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Field label="Nom" name="name" required />
        <Field label="Email" name="email" type="email" required />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Field label="Téléphone" name="phone" type="tel" />
        <div>
          <label className="block font-body text-[11px] uppercase tracking-[0.22em] text-charbon/70 mb-2">
            Type de projet
          </label>
          <select
            name="projectType"
            required
            defaultValue=""
            className="w-full bg-transparent border-b border-charbon/30 py-3 px-0 text-[15px] text-charbon focus:border-or-champagne focus:outline-none"
          >
            <option value="" disabled>
              Choisissez —
            </option>
            {PROJECT_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className="block font-body text-[11px] uppercase tracking-[0.22em] text-charbon/70 mb-2">
          Votre message
        </label>
        <textarea
          name="message"
          required
          rows={6}
          className="w-full bg-transparent border-b border-charbon/30 py-3 px-0 text-[15px] text-charbon focus:border-or-champagne focus:outline-none resize-none"
          placeholder="Dites-nous tout : projet, dates, contraintes, budget…"
        />
      </div>

      <label className="flex items-start gap-3 text-[13px] text-charbon/75 leading-relaxed">
        <input
          type="checkbox"
          name="rgpd"
          required
          className="mt-1 accent-[var(--or-champagne)]"
        />
        <span>
          J&apos;accepte que mes informations soient utilisées uniquement pour
          répondre à ma demande, conformément à la{" "}
          <a
            href="/politique-confidentialite"
            className="underline underline-offset-4 hover:text-or-champagne"
          >
            politique de confidentialité
          </a>
          .
        </span>
      </label>

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full md:w-auto px-8 py-4 bg-charbon text-blanc-perle font-body font-medium text-[12px] uppercase tracking-[0.22em] hover:bg-or-champagne hover:text-charbon transition-colors disabled:opacity-50"
      >
        {status === "sending" ? "Envoi…" : "Envoyer ma demande"}
      </button>

      {status === "ok" && (
        <p className="font-display italic text-or-champagne text-[18px]">
          Merci, nous revenons vers vous très vite.
        </p>
      )}
      {status === "error" && (
        <p className="text-bordeaux-profond text-[14px]">
          Une erreur est survenue. Vous pouvez nous appeler au 02 97 21 16 02.
        </p>
      )}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block font-body text-[11px] uppercase tracking-[0.22em] text-charbon/70 mb-2"
      >
        {label}
        {required && <span className="text-or-champagne"> *</span>}
      </label>
      <input
        id={name}
        type={type}
        name={name}
        required={required}
        className="w-full bg-transparent border-b border-charbon/30 py-3 px-0 text-[15px] text-charbon focus:border-or-champagne focus:outline-none"
      />
    </div>
  );
}
