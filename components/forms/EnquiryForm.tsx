"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Info, Loader2 } from "lucide-react";
import { BUSINESS_CONFIG } from "@/lib/business-config";
import { trackEvent } from "@/lib/analytics";
import { EditorialButton } from "@/components/ui/EditorialButton";

interface FormState {
  name: string;
  contact: string;
  date: string;
  time: string;
  partySize: string;
  message: string;
  website: string; // honeypot
}

const INITIAL_STATE: FormState = {
  name: "",
  contact: "",
  date: "",
  time: "10:30",
  partySize: "2",
  message: "",
  website: "",
};

export function EnquiryForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [formRenderedAt] = useState<number>(() => Date.now());
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<{
    reference: string;
    message: string;
    mode: string;
  } | null>(null);

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (form.name.trim().length < 2) {
      errors.name = "Please enter your name.";
    }
    const contactTrim = form.contact.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactTrim);
    const isPhone = /^[+\d()\s-]{7,24}$/.test(contactTrim);
    if (!isEmail && !isPhone) {
      errors.contact = "Please enter a valid email address or phone number.";
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(form.date)) {
      errors.date = "Please choose a preferred date.";
    }
    if (!/^\d{2}:\d{2}$/.test(form.time)) {
      errors.time = "Please choose a preferred time.";
    }
    const guests = Number(form.partySize);
    if (!Number.isInteger(guests) || guests < 1 || guests > 20) {
      errors.partySize = "Enter a party size between 1 and 20.";
    }
    return errors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    setReceipt(null);

    const errors = validateClient();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          contact: form.contact,
          date: form.date,
          time: form.time,
          partySize: Number(form.partySize),
          message: form.message,
          website: form.website,
          formRenderedAt,
        }),
      });

      const payload = (await response.json()) as {
        ok: boolean;
        error?: string;
        fieldErrors?: Record<string, string>;
        reference?: string;
        message?: string;
        mode?: string;
      };

      if (!response.ok || !payload.ok) {
        if (payload.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
        }
        setFormError(
          payload.error ||
            "We could not submit your request. Please check the form and try again."
        );
        return;
      }

      if (payload.mode === "forwarded") {
        trackEvent("enquiry_submit", {
          party_size: Number(form.partySize),
        });
      }

      setReceipt({
        reference: payload.reference || "EO-REQUEST",
        message:
          payload.message ||
          "Enquiry received as a request only—not a confirmed reservation.",
        mode: payload.mode || "demo_request_only",
      });
      setForm(INITIAL_STATE);
      setFieldErrors({});
    } catch {
      setFormError(
        "Network error while sending your request. Please try again shortly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (receipt) {
    const isLiveForwarded = receipt.mode === "forwarded";
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-espresso/18 bg-cream p-8 text-espresso sm:p-10"
      >
        <div className="flex items-start gap-4">
          {isLiveForwarded ? (
            <CheckCircle2
              className="mt-1 h-6 w-6 shrink-0 text-sage-dark"
              aria-hidden="true"
            />
          ) : (
            <Info
              className="mt-1 h-6 w-6 shrink-0 text-caramel-dark"
              aria-hidden="true"
            />
          )}
          <div>
            <p className="editorial-label text-caramel-dark">
              {isLiveForwarded
                ? "Request Sent · Awaiting Reply"
                : "Preview Validation Only · Delivery Pending Webhook"}
            </p>
            <h3 className="mt-2 font-display-serif text-3xl text-espresso">
              {isLiveForwarded
                ? `Thank you — reference ${receipt.reference}`
                : `Request validated (${receipt.reference})`}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-espresso/80">
              {receipt.message}
            </p>
            <p className="mt-4 text-xs text-taupe-dark">
              Reminder: this form submits a visit enquiry request only and does
              not confirm a table reservation.
            </p>
            <div className="mt-7">
              <EditorialButton
                variant="outline-light"
                onClick={() => setReceipt(null)}
              >
                Send Another Request
              </EditorialButton>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-espresso/14 bg-cream p-7 sm:p-10"
    >
      <div className="border-b border-espresso/12 pb-6">
        <p className="editorial-label text-caramel-dark">Visit Enquiry</p>
        <h3 className="mt-2 font-display-serif text-3xl text-espresso">
          Send a table or visit request
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-taupe-dark">
          {BUSINESS_CONFIG.visitNotes.reservations}
        </p>
      </div>

      {/* Honeypot spam trap hidden from sighted visitors & assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="enquiry-website">Leave blank</label>
        <input
          id="enquiry-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      {formError ? (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 border border-caramel-dark/45 bg-caramel/10 px-4 py-3 text-sm text-espresso"
        >
          <AlertCircle
            className="mt-0.5 h-4 w-4 shrink-0 text-caramel-dark"
            aria-hidden="true"
          />
          <span>{formError}</span>
        </div>
      ) : null}

      <div className="mt-7 grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-name"
            className="editorial-label block text-espresso/85"
          >
            Full Name <span className="text-caramel-dark">*</span>
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "error-name" : undefined}
            placeholder="Your name"
            className="mt-2 w-full border-b border-espresso/30 bg-transparent py-2.5 text-sm text-espresso placeholder:text-taupe-dark/70 focus:border-caramel-dark focus:outline-none"
          />
          {fieldErrors.name ? (
            <p id="error-name" className="mt-1.5 text-xs text-caramel-dark">
              {fieldErrors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="enquiry-contact"
            className="editorial-label block text-espresso/85"
          >
            Email or Phone <span className="text-caramel-dark">*</span>
          </label>
          <input
            id="enquiry-contact"
            name="contact"
            type="text"
            required
            autoComplete="email"
            value={form.contact}
            onChange={(e) => setForm({ ...form, contact: e.target.value })}
            aria-invalid={Boolean(fieldErrors.contact)}
            aria-describedby={fieldErrors.contact ? "error-contact" : undefined}
            placeholder="you@example.com or phone"
            className="mt-2 w-full border-b border-espresso/30 bg-transparent py-2.5 text-sm text-espresso placeholder:text-taupe-dark/70 focus:border-caramel-dark focus:outline-none"
          />
          {fieldErrors.contact ? (
            <p id="error-contact" className="mt-1.5 text-xs text-caramel-dark">
              {fieldErrors.contact}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="enquiry-date"
            className="editorial-label block text-espresso/85"
          >
            Preferred Date <span className="text-caramel-dark">*</span>
          </label>
          <input
            id="enquiry-date"
            name="date"
            type="date"
            required
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            aria-invalid={Boolean(fieldErrors.date)}
            aria-describedby={fieldErrors.date ? "error-date" : undefined}
            className="mt-2 w-full border-b border-espresso/30 bg-transparent py-2.5 text-sm text-espresso focus:border-caramel-dark focus:outline-none"
          />
          {fieldErrors.date ? (
            <p id="error-date" className="mt-1.5 text-xs text-caramel-dark">
              {fieldErrors.date}
            </p>
          ) : null}
        </div>

        <div className="grid grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="enquiry-time"
              className="editorial-label block text-espresso/85"
            >
              Time <span className="text-caramel-dark">*</span>
            </label>
            <input
              id="enquiry-time"
              name="time"
              type="time"
              required
              value={form.time}
              onChange={(e) => setForm({ ...form, time: e.target.value })}
              aria-invalid={Boolean(fieldErrors.time)}
              aria-describedby={fieldErrors.time ? "error-time" : undefined}
              className="mt-2 w-full border-b border-espresso/30 bg-transparent py-2.5 text-sm text-espresso focus:border-caramel-dark focus:outline-none"
            />
            {fieldErrors.time ? (
              <p id="error-time" className="mt-1.5 text-xs text-caramel-dark">
                {fieldErrors.time}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="enquiry-party"
              className="editorial-label block text-espresso/85"
            >
              Party Size <span className="text-caramel-dark">*</span>
            </label>
            <select
              id="enquiry-party"
              name="partySize"
              value={form.partySize}
              onChange={(e) => setForm({ ...form, partySize: e.target.value })}
              aria-invalid={Boolean(fieldErrors.partySize)}
              className="mt-2 w-full border-b border-espresso/30 bg-cream py-2.5 text-sm text-espresso focus:border-caramel-dark focus:outline-none"
            >
              {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                <option key={n} value={String(n)}>
                  {n} {n === 1 ? "Guest" : "Guests"}
                </option>
              ))}
              <option value="16">13–20 Guests</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <label
          htmlFor="enquiry-message"
          className="editorial-label block text-espresso/85"
        >
          Message <span className="text-taupe-dark">(Optional)</span>
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          rows={3}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Allergies, seating preference, quiet corner, or celebration notes..."
          className="mt-2 w-full resize-y border-b border-espresso/30 bg-transparent py-2.5 text-sm text-espresso placeholder:text-taupe-dark/70 focus:border-caramel-dark focus:outline-none"
        />
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[11px] leading-relaxed text-taupe-dark">
          Submitting sends a visit enquiry only—not a confirmed table booking.
        </p>

        <EditorialButton
          type="submit"
          variant="primary-light"
          disabled={submitting}
          className="min-w-[210px]"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending Request…</span>
            </>
          ) : (
            <span>Request a Visit</span>
          )}
        </EditorialButton>
      </div>
    </form>
  );
}
