"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import type { EnquiryType } from "@/lib/enquiries";
import Turnstile, { turnstileSiteKey } from "./Turnstile";

export type FieldDef = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "date" | "time" | "number" | "select" | "textarea" | "url";
  required?: boolean;
  placeholder?: string;
  options?: string[];
  min?: number | string;
  max?: number | string;
  half?: boolean; // sit two fields side by side
  help?: string;
  defaultValue?: string; // pre-fill the field (e.g. the date of an event)
  hidden?: boolean; // carried with the enquiry but not shown to the guest
  // Date fields only:
  notBeforeToday?: boolean; // block dates in the past
  openDays?: number[]; // allowed weekdays, 0 = Sunday … 6 = Saturday
  closedDayMessage?: string; // shown when a date outside openDays is picked
};

/** Today's date as YYYY-MM-DD in the visitor's own time zone */
function todayISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

type Props = {
  type: EnquiryType;
  fields: FieldDef[];
  submitLabel?: string;
  note?: React.ReactNode;
  successTitle?: string;
  successBody?: string;
};

const baseFields: FieldDef[] = [
  { name: "name", label: "Your name", required: true, half: true, placeholder: "Jane Smith" },
  { name: "email", label: "Email address", type: "email", required: true, half: true, placeholder: "jane@example.com" },
  { name: "phone", label: "Phone number", type: "tel", half: true, placeholder: "07…" },
];

export default function EnquiryForm({
  type,
  fields,
  submitLabel = "Send enquiry",
  note,
  successTitle = "Thank you, we’ve got your enquiry",
  successBody = "One of the team will be in touch shortly to confirm. Nothing is booked until we’ve replied.",
}: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [captcha, setCaptcha] = useState("");
  const [captchaKey, setCaptchaKey] = useState(0);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (turnstileSiteKey && !captcha) {
      setStatus("error");
      setError("The security check is still running, please try again in a moment. If this keeps happening, give us a call.");
      return;
    }
    setStatus("sending");
    setError(null);

    const form = e.currentTarget;
    const data = new FormData(form);
    const extra: Record<string, string> = {};
    for (const f of fields) {
      const v = data.get(f.name);
      if (typeof v === "string") extra[f.name] = v;
    }

    const payload = {
      type,
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      website: String(data.get("website") ?? ""),
      captcha: captcha || undefined,
      fields: extra,
    };

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Something went wrong");
      setStatus("done");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
      // Tokens are single-use, so fetch a fresh one for the retry
      setCaptchaKey((k) => k + 1);
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="py-6 text-center">
        <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-oak text-gold" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </div>
        <h3 className="text-2xl">{successTitle}</h3>
        <p className="mx-auto mt-2 max-w-[46ch] text-muted">{successBody}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="btn btn-outline btn-sm mt-6"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const all = [...baseFields, ...fields];
  const visible = all.filter((f) => !f.hidden);
  const carried = all.filter((f) => f.hidden);

  return (
    <form onSubmit={onSubmit} noValidate={false} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {visible.map((f) => (
          <Field key={f.name} def={f} />
        ))}
      </div>

      {carried.map((f) => (
        <input key={f.name} type="hidden" name={f.name} defaultValue={f.defaultValue ?? ""} />
      ))}

      {/* Honeypot — hidden from people, tempting to bots */}
      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor={`${type}-website`}>Leave this field empty</label>
        <input id={`${type}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <Turnstile onToken={setCaptcha} resetKey={captchaKey} action="enquiry" />

      {note}

      {error && (
        <p role="alert" className="rounded-[var(--radius-sm)] bg-wine/10 px-4 py-3 text-sm font-medium text-wine-dark">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : submitLabel}
        </button>
        <p className="text-sm text-muted">
          We&rsquo;ll only use your details to respond to this enquiry. See our{" "}
          <Link href="/privacy" className="underline">privacy policy</Link>.
        </p>
      </div>
    </form>
  );
}

function Field({ def }: { def: FieldDef }) {
  const id = `f-${def.name}`;
  const dateRef = useRef<HTMLInputElement>(null);

  // Set the earliest date on the client, so it's the visitor's "today"
  // rather than whenever the page was built.
  useEffect(() => {
    if (def.notBeforeToday && dateRef.current) dateRef.current.min = todayISO();
  }, [def.notBeforeToday]);

  function checkDay(input: HTMLInputElement) {
    if (!def.openDays || !input.value) {
      input.setCustomValidity("");
      return;
    }
    const day = new Date(`${input.value}T12:00:00`).getDay();
    input.setCustomValidity(
      def.openDays.includes(day) ? "" : (def.closedDayMessage ?? "We’re closed on that day, please pick another."),
    );
    input.reportValidity();
  }
  const span = def.half ? "" : "sm:col-span-2";
  const common = {
    id,
    name: def.name,
    required: def.required,
    placeholder: def.placeholder,
    className: "field",
    "aria-describedby": def.help ? `${id}-help` : undefined,
  };

  return (
    <div className={span}>
      <label htmlFor={id} className="label">
        {def.label}
        {def.required && <span className="text-wine"> *</span>}
      </label>
      {def.type === "textarea" ? (
        <textarea {...common} rows={4} defaultValue={def.defaultValue} />
      ) : def.type === "select" ? (
        <select {...common} defaultValue={def.defaultValue ?? ""}>
          <option value="" disabled>
            Please choose…
          </option>
          {def.options?.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : (
        <input
          {...common}
          type={def.type ?? "text"}
          ref={def.type === "date" ? dateRef : undefined}
          defaultValue={def.defaultValue}
          min={def.min}
          max={def.max}
          onChange={def.openDays ? (e) => checkDay(e.currentTarget) : undefined}
          autoComplete={
            def.name === "name" ? "name" : def.name === "email" ? "email" : def.name === "phone" ? "tel" : undefined
          }
        />
      )}
      {def.help && (
        <p id={`${id}-help`} className="mt-1 text-xs text-muted">
          {def.help}
        </p>
      )}
    </div>
  );
}
