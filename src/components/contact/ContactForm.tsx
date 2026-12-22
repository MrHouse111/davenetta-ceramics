"use client";

import { getDictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/types/content";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";

interface ContactFormProps {
  locale: Locale;
}

export function ContactForm({ locale }: ContactFormProps) {
  const dict = getDictionary(locale);
  const searchParams = useSearchParams();
  const prefilledModel = searchParams.get("model") || searchParams.get("tema") || "";

  const formRef = useRef<HTMLFormElement>(null);
  const liveRegionRef = useRef<HTMLDivElement>(null);
  const startedAtRef = useRef<number>(Date.now());

  const [subject, setSubject] = useState(prefilledModel);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [deliveryMode, setDeliveryMode] = useState<"live" | "preview">("preview");
  const [serverError, setServerError] = useState<string>("");

  useEffect(() => {
    if (prefilledModel) {
      setSubject(prefilledModel);
    }
  }, [prefilledModel]);

  // Modern Web Guidance: sinhronizacija aria-invalid i aria-describedby tek nakon interakcije (:user-invalid)
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const supportsUserInvalid =
      typeof CSS !== "undefined" && CSS.supports("selector(:user-invalid)");

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const current = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) current.push(errorId);
      if (current.length) el.setAttribute("aria-describedby", current.join(" "));
      else el.removeAttribute("aria-describedby");
    };

    const syncField = (target: EventTarget | null, announce = false) => {
      if (
        !(
          target instanceof HTMLInputElement ||
          target instanceof HTMLTextAreaElement ||
          target instanceof HTMLSelectElement
        )
      ) {
        return;
      }

      const isInvalid = supportsUserInvalid
        ? target.matches(":user-invalid")
        : !target.validity.valid;

      if (!supportsUserInvalid) {
        target.classList.toggle("user-invalid-fallback", isInvalid);
      }

      target.setAttribute("aria-invalid", isInvalid ? "true" : "false");
      linkError(target, isInvalid);

      if (announce && isInvalid && target.dataset.error && liveRegionRef.current) {
        const errNode = document.getElementById(target.dataset.error);
        if (errNode) {
          liveRegionRef.current.textContent = errNode.textContent || "";
        }
      }
    };

    form.querySelectorAll("input, textarea, select").forEach((el) => {
      el.setAttribute("aria-invalid", "false");
    });

    const onBlur = (e: Event) => syncField(e.target, true);
    const onInput = (e: Event) => syncField(e.target, false);
    const onInvalid = (e: Event) => syncField(e.target, false);

    form.addEventListener("blur", onBlur, true);
    form.addEventListener("input", onInput);
    form.addEventListener("invalid", onInvalid, true);

    return () => {
      form.removeEventListener("blur", onBlur, true);
      form.removeEventListener("input", onInput);
      form.removeEventListener("invalid", onInvalid, true);
    };
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(":invalid");
      firstInvalid?.focus();
      return;
    }

    setStatus("submitting");
    setServerError("");

    const formData = new FormData(form);
    const payload = {
      fullName: String(formData.get("fullName") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      subject: String(formData.get("subject") || ""),
      message: String(formData.get("message") || ""),
      websiteTrap: String(formData.get("websiteTrap") || ""),
      formStartedAt: startedAtRef.current,
      locale,
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        mode?: "live" | "preview";
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setServerError(
          data.error ||
            (locale === "sr"
              ? "Došlo je do greške pri slanju upita. Pokušajte ponovo ili nas pozovite."
              : "Failed to submit inquiry. Please try again or call us directly.")
        );
        return;
      }

      setDeliveryMode(data.mode || "preview");
      setStatus("success");
      form.reset();
      setSubject("");
      startedAtRef.current = Date.now();
    } catch {
      setStatus("error");
      setServerError(
        locale === "sr"
          ? "Mrežna greška pri slanju. Možete nas odmah kontaktirati telefonom ili imejlom."
          : "Network error while sending. Feel free to call or email us directly."
      );
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        className="border border-forest-800/30 bg-white p-6 shadow-xs sm:p-8"
      >
        <div className="flex items-start gap-3.5">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-forest-800" aria-hidden="true" />
          <div>
            <h3 className="text-xl font-bold text-forest-950">{dict.contactPage.successTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-600">
              {dict.contactPage.successText}
            </p>
            {deliveryMode === "preview" && (
              <p className="mt-4 border-l-2 border-gold-500 bg-travertine-100 px-3.5 py-2.5 text-xs leading-relaxed text-ink-800">
                {dict.contactPage.previewNote}
              </p>
            )}
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="mt-6 inline-flex min-h-[44px] items-center justify-center border border-forest-900 px-5 py-2.5 text-xs font-bold tracking-wider text-forest-950 uppercase transition-colors hover:bg-forest-900 hover:text-travertine-50"
            >
              {locale === "sr" ? "Pošaljite novi upit" : "Send another inquiry"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      id="kontakt-forma"
      onSubmit={handleSubmit}
      className="border border-travertine-200 bg-white p-5 shadow-xs sm:p-8"
    >
      <div ref={liveRegionRef} aria-live="polite" className="sr-live-only" />

      <h2 className="text-xl font-bold text-forest-950 sm:text-2xl">
        {dict.contactPage.formTitle}
      </h2>

      {/* Skriveno anti-spam honeypot polje */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="websiteTrap">Website</label>
        <input
          type="text"
          id="websiteTrap"
          name="websiteTrap"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="mt-6 space-y-5">
        {/* Ime i prezime / Firma */}
        <div>
          <label htmlFor="fullName" className="block text-sm font-semibold text-forest-950">
            {dict.contactPage.fullNameLabel} *
          </label>
          <span id="fullName-hint" className="mt-0.5 block text-xs text-ink-500">
            {dict.contactPage.fullNameHint}
          </span>
          <input
            type="text"
            id="fullName"
            name="fullName"
            required
            minLength={2}
            maxLength={100}
            autoComplete="name"
            enterKeyHint="next"
            aria-describedby="fullName-hint"
            data-error="fullName-error"
            className="form-input mt-1.5 block min-h-[46px] w-full border border-travertine-300 bg-travertine-50/60 px-3.5 py-2.5 text-ink-950 transition-colors focus:border-forest-900 focus:bg-white"
          />
          <div
            id="fullName-error"
            className="form-error-msg mt-1.5 items-center gap-1.5 text-xs font-medium text-red-700"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{dict.contactPage.fullNameError}</span>
          </div>
        </div>

        {/* Email + Telefon (1 kolona na mobilnom, 2 na tabletu/desktopu) */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-forest-950">
              {dict.contactPage.emailFieldLabel} *
            </label>
            <span id="email-hint" className="mt-0.5 block text-xs text-ink-500">
              {dict.contactPage.emailHint}
            </span>
            <input
              type="email"
              id="email"
              name="email"
              required
              inputMode="email"
              autoComplete="email"
              enterKeyHint="next"
              aria-describedby="email-hint"
              data-error="email-error"
              className="form-input mt-1.5 block min-h-[46px] w-full border border-travertine-300 bg-travertine-50/60 px-3.5 py-2.5 text-ink-950 transition-colors focus:border-forest-900 focus:bg-white"
            />
            <div
              id="email-error"
              className="form-error-msg mt-1.5 items-center gap-1.5 text-xs font-medium text-red-700"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{dict.contactPage.emailError}</span>
            </div>
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-semibold text-forest-950">
              {dict.contactPage.phoneFieldLabel}
            </label>
            <span id="phone-hint" className="mt-0.5 block text-xs text-ink-500">
              {dict.contactPage.phoneHint}
            </span>
            <input
              type="tel"
              id="phone"
              name="phone"
              inputMode="tel"
              autoComplete="tel"
              enterKeyHint="next"
              aria-describedby="phone-hint"
              className="form-input mt-1.5 block min-h-[46px] w-full border border-travertine-300 bg-travertine-50/60 px-3.5 py-2.5 text-ink-950 transition-colors focus:border-forest-900 focus:bg-white"
            />
          </div>
        </div>

        {/* Vrsta radova / izabrani model pločice */}
        <div>
          <label htmlFor="subject" className="block text-sm font-semibold text-forest-950">
            {dict.contactPage.subjectLabel} *
          </label>
          <span id="subject-hint" className="mt-0.5 block text-xs text-ink-500">
            {dict.contactPage.subjectHint}
          </span>
          <input
            type="text"
            id="subject"
            name="subject"
            required
            minLength={2}
            maxLength={160}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            enterKeyHint="next"
            aria-describedby="subject-hint"
            data-error="subject-error"
            className="form-input mt-1.5 block min-h-[46px] w-full border border-travertine-300 bg-travertine-50/60 px-3.5 py-2.5 text-ink-950 transition-colors focus:border-forest-900 focus:bg-white"
          />
          <div
            id="subject-error"
            className="form-error-msg mt-1.5 items-center gap-1.5 text-xs font-medium text-red-700"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{dict.contactPage.subjectError}</span>
          </div>
        </div>

        {/* Poruka / opis projekta */}
        <div>
          <label htmlFor="message" className="block text-sm font-semibold text-forest-950">
            {dict.contactPage.messageLabel} *
          </label>
          <span id="message-hint" className="mt-0.5 block text-xs text-ink-500">
            {dict.contactPage.messageHint}
          </span>
          <textarea
            id="message"
            name="message"
            required
            minLength={10}
            maxLength={3000}
            rows={5}
            aria-describedby="message-hint"
            data-error="message-error"
            className="form-input mt-1.5 block w-full border border-travertine-300 bg-travertine-50/60 px-3.5 py-2.5 text-ink-950 transition-colors focus:border-forest-900 focus:bg-white"
          />
          <div
            id="message-error"
            className="form-error-msg mt-1.5 items-center gap-1.5 text-xs font-medium text-red-700"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{dict.contactPage.messageError}</span>
          </div>
        </div>

        {status === "error" && serverError && (
          <div
            role="alert"
            className="flex items-start gap-2 border border-red-300 bg-red-50 px-3.5 py-3 text-xs font-medium text-red-800"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{serverError}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 bg-forest-900 px-6 py-3.5 text-xs font-bold tracking-[0.14em] text-travertine-50 uppercase transition-colors hover:bg-forest-800 disabled:opacity-60"
        >
          <Send className="h-4 w-4 text-gold-400" aria-hidden="true" />
          <span>
            {status === "submitting"
              ? dict.contactPage.submittingBtn
              : dict.contactPage.submitBtn}
          </span>
        </button>
      </div>
    </form>
  );
}
