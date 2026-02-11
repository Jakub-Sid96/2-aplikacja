"use client";

import { useEffect, useRef, useState } from "react";
import { X, Calendar } from "lucide-react";
import { useReservation } from "../providers/ReservationProvider";

interface FormErrors {
  name?: string;
  guests?: string;
  date?: string;
  time?: string;
  phone?: string;
}

function getTodayString() {
  const d = new Date();
  return d.toISOString().split("T")[0];
}

export default function ReservationModal() {
  const { isOpen, close } = useReservation();
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [formData, setFormData] = useState({
    name: "",
    guests: "2",
    date: "",
    time: "",
    phone: "",
    notes: "",
  });
  const dialogRef = useRef<HTMLDivElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);

  const validate = (data: typeof formData): FormErrors => {
    const errs: FormErrors = {};
    if (!data.name.trim()) {
      errs.name = "Imię i nazwisko jest wymagane";
    } else if (data.name.trim().length < 3) {
      errs.name = "Minimum 3 znaki";
    }
    if (!data.date) {
      errs.date = "Wybierz datę";
    } else if (data.date < getTodayString()) {
      errs.date = "Data nie może być w przeszłości";
    }
    if (!data.time) {
      errs.time = "Wybierz godzinę";
    }
    if (data.phone && !/^[+]?[\d\s\-()]{7,15}$/.test(data.phone)) {
      errs.phone = "Nieprawidłowy numer telefonu";
    }
    return errs;
  };

  const updateField = (field: string, value: string) => {
    const next = { ...formData, [field]: value };
    setFormData(next);
    if (touched[field]) {
      setErrors(validate(next));
    }
  };

  const markTouched = (field: string) => {
    const next = { ...touched, [field]: true };
    setTouched(next);
    setErrors(validate(formData));
  };

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setErrors({});
      setTouched({});
      setFormData({ name: "", guests: "2", date: "", time: "", phone: "", notes: "" });
      document.body.style.overflow = "hidden";
      setTimeout(() => firstInputRef.current?.focus(), 100);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) close();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, close]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const allTouched: Record<string, boolean> = {};
    Object.keys(formData).forEach((k) => (allTouched[k] = true));
    setTouched(allTouched);
    const validationErrors = validate(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSubmitted(true);
  };

  const timeSlots: string[] = [];
  for (let h = 12; h <= 21; h++) {
    timeSlots.push(`${h}:00`);
    if (h < 21) timeSlots.push(`${h}:30`);
    else timeSlots.push("21:30");
  }

  const fieldClass = (field: keyof FormErrors) =>
    `w-full rounded-lg border px-4 py-2.5 text-charcoal transition-colors focus:outline-none focus:ring-1 ${
      errors[field] && touched[field]
        ? "border-error bg-red-50 focus:border-error focus:ring-error/40"
        : "border-ivory-dark bg-cream placeholder:text-stone-400 focus:border-amber focus:ring-amber"
    }`;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-forest-deep/85 backdrop-blur-sm p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Rezerwacja stolika"
        className="relative w-full max-w-lg rounded-xl bg-warm-white p-8 shadow-lg motion-safe:animate-[fade-in-up_0.3s_ease-out]"
      >
        <button
          onClick={close}
          aria-label="Zamknij"
          className="absolute right-4 top-4 rounded-full p-1 text-stone-500 hover:text-charcoal transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <h2 className="font-display text-2xl text-charcoal mb-6">Zarezerwuj stolik</h2>

        {submitted ? (
          <div className="py-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-success/10">
              <svg className="h-8 w-8 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="font-body text-lg text-charcoal font-medium">Dziękujemy!</p>
            <p className="mt-2 font-body text-stone-600">
              Potwierdzimy rezerwację telefonicznie.
            </p>
            <button
              onClick={close}
              className="mt-6 rounded-full bg-amber px-6 py-2.5 text-sm font-semibold text-white hover:bg-amber-hover transition-colors"
            >
              ZAMKNIJ
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
            {/* Name */}
            <div>
              <label htmlFor="res-name" className="block text-sm font-medium text-charcoal mb-1">
                Imię i nazwisko <span className="text-amber">*</span>
              </label>
              <input
                ref={firstInputRef}
                id="res-name"
                type="text"
                value={formData.name}
                onChange={(e) => updateField("name", e.target.value)}
                onBlur={() => markTouched("name")}
                className={fieldClass("name")}
                placeholder="Jan Kowalski"
              />
              {errors.name && touched.name && (
                <p className="mt-1 text-xs text-error">{errors.name}</p>
              )}
            </div>

            {/* Guests + Date */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="res-guests" className="block text-sm font-medium text-charcoal mb-1">
                  Liczba osób <span className="text-amber">*</span>
                </label>
                <select
                  id="res-guests"
                  value={formData.guests}
                  onChange={(e) => updateField("guests", e.target.value)}
                  className={fieldClass("guests")}
                >
                  {Array.from({ length: 12 }, (_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="res-date" className="block text-sm font-medium text-charcoal mb-1">
                  Data <span className="text-amber">*</span>
                </label>
                <div className="relative">
                  <input
                    id="res-date"
                    type="date"
                    value={formData.date}
                    min={getTodayString()}
                    onChange={(e) => updateField("date", e.target.value)}
                    onBlur={() => markTouched("date")}
                    className={`${fieldClass("date")} date-input pr-10`}
                  />
                  <Calendar className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                </div>
                {errors.date && touched.date && (
                  <p className="mt-1 text-xs text-error">{errors.date}</p>
                )}
              </div>
            </div>

            {/* Time + Phone */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="res-time" className="block text-sm font-medium text-charcoal mb-1">
                  Godzina <span className="text-amber">*</span>
                </label>
                <select
                  id="res-time"
                  value={formData.time}
                  onChange={(e) => updateField("time", e.target.value)}
                  onBlur={() => markTouched("time")}
                  className={fieldClass("time")}
                >
                  <option value="" disabled>
                    Wybierz...
                  </option>
                  {timeSlots.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                {errors.time && touched.time && (
                  <p className="mt-1 text-xs text-error">{errors.time}</p>
                )}
              </div>
              <div>
                <label htmlFor="res-phone" className="block text-sm font-medium text-charcoal mb-1">
                  Telefon
                </label>
                <input
                  id="res-phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  onBlur={() => markTouched("phone")}
                  className={fieldClass("phone")}
                  placeholder="+48 ..."
                />
                {errors.phone && touched.phone && (
                  <p className="mt-1 text-xs text-error">{errors.phone}</p>
                )}
              </div>
            </div>

            {/* Notes */}
            <div>
              <label htmlFor="res-notes" className="block text-sm font-medium text-charcoal mb-1">
                Uwagi
              </label>
              <textarea
                id="res-notes"
                rows={2}
                value={formData.notes}
                onChange={(e) => updateField("notes", e.target.value)}
                className="w-full rounded-lg border border-ivory-dark bg-cream px-4 py-2.5 text-charcoal placeholder:text-stone-400 focus:border-amber focus:outline-none focus:ring-1 focus:ring-amber resize-none transition-colors"
                placeholder="Dodatkowe informacje..."
              />
            </div>

            <button
              type="submit"
              className="mt-2 w-full rounded-full bg-amber px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.1em] text-white hover:bg-amber-hover active:bg-amber-active transition-colors"
            >
              ZAREZERWUJ
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
