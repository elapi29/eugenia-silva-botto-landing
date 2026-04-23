"use client";

import { FormEvent, useMemo, useState } from "react";

import { siteConfig } from "@/lib/site";

type SubmitState = "idle" | "loading" | "success" | "error";

const isValidEmail = (value: string) => /\S+@\S+\.\S+/.test(value);

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<SubmitState>("idle");
  const [message, setMessage] = useState("");

  const formAction = siteConfig.waitlist.formAction;
  const hasConfiguredEndpoint = useMemo(
    () => formAction.includes("formspree.io") && !formAction.endsWith("/tu-form-id"),
    [formAction]
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isValidEmail(email)) {
      setState("error");
      setMessage("Introduce un email válido para continuar.");
      return;
    }

    if (!hasConfiguredEndpoint) {
      setState("error");
      setMessage(
        "Configura NEXT_PUBLIC_FORMSPREE_ENDPOINT para activar la captación de emails en producción."
      );
      return;
    }

    try {
      setState("loading");
      setMessage("");

      const response = await fetch(formAction, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          email,
          source: "landing-page",
          brand: siteConfig.name,
          _subject: `Nueva suscripción desde ${siteConfig.name}`
        })
      });

      if (!response.ok) {
        throw new Error("No se pudo completar el envío.");
      }

      setState("success");
      setMessage("Gracias. Te avisaremos cuando la colección esté disponible.");
      setEmail("");
    } catch {
      setState("error");
      setMessage("Ha ocurrido un problema. Inténtalo de nuevo en unos segundos.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <label htmlFor="email" className="block text-sm font-medium text-ink/90">
        Email
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          required
          placeholder="tu@email.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="min-h-14 flex-1 rounded-2xl border border-sand-700/20 bg-white/90 px-5 text-base text-ink shadow-sm outline-none transition placeholder:text-taupe focus:border-bronze focus:ring-4 focus:ring-bronze/15"
        />
        <button
          type="submit"
          disabled={state === "loading"}
          className="min-h-14 rounded-2xl bg-ink px-6 text-base font-semibold text-white transition hover:bg-sand-900 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {state === "loading" ? "Enviando..." : "Quiero acceso"}
        </button>
      </div>
      <p className="text-sm leading-6 text-ink/70">
        Usamos Formspree para el envío desde una web estática. Puedes sustituirlo por Mailchimp,
        Resend o ConvertKit sin tocar la arquitectura principal.
      </p>
      {message ? (
        <p
          className={`text-sm ${
            state === "success" ? "text-emerald-700" : state === "error" ? "text-red-700" : "text-ink"
          }`}
          role="status"
          aria-live="polite"
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}
