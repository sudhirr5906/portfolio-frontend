"use client";

import { Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROJECT_BUDGETS, PROJECT_TYPES } from "@/constants/navigation";
import { ApiError } from "@/services/apiClient";
import { submitContactForm } from "@/services/portfolioService";
import { useUiStore } from "@/store/themeStore";
import { Profile } from "@/types/portfolio";

interface FormState {
  name: string;
  email: string;
  subject: string;
  projectType: string;
  projectBudget: string;
  message: string;
  website: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  subject: "",
  projectType: PROJECT_TYPES[0],
  projectBudget: "",
  message: "",
  website: "",
};

export function ContactSection({ profile }: { profile: Profile }) {
  const { addToast } = useUiStore();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const validateClient = (): boolean => {
    const errors: Record<string, string> = {};
    if (form.name.trim().length < 2) errors.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (form.subject.trim().length < 3) {
      errors.subject = "Subject must be at least 3 characters.";
    }
    if (form.message.trim().length < 10) {
      errors.message = "Message must be at least 10 characters.";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);
    if (!validateClient()) return;

    setSubmitting(true);
    try {
      const res = await submitContactForm(form);
      setForm(INITIAL_FORM);
      setFieldErrors({});
      setStatusMessage({ type: "success", text: res.message });
      addToast("success", res.message);
    } catch (err) {
      if (err instanceof ApiError && err.errors) {
        const mapped: Record<string, string> = {};
        for (const item of err.errors) {
          mapped[item.field] = item.message;
        }
        setFieldErrors(mapped);
      }
      const msg =
        err instanceof Error ? err.message : "Failed to send your message.";
      setStatusMessage({ type: "error", text: msg });
      addToast("error", msg);
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950/70 dark:text-white";

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Build Something Together"
          subtitle="Have a project in mind or looking for a full-stack engineer? Send a message and I will respond promptly."
        />

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70 sm:p-8">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Contact Details
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                {profile.availabilityText}
              </p>

              <div className="mt-6 space-y-4 text-sm">
                {profile.email ? (
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center gap-3 text-slate-700 transition-colors hover:text-sky-600 dark:text-slate-300 dark:hover:text-sky-400"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
                      <Mail className="h-4 w-4" />
                    </span>
                    <span>{profile.email}</span>
                  </a>
                ) : null}

                {profile.phone ? (
                  <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
                      <Phone className="h-4 w-4" />
                    </span>
                    <span>{profile.phone}</span>
                  </div>
                ) : null}

                {profile.location ? (
                  <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <span>{profile.location}</span>
                  </div>
                ) : null}
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70 sm:p-8 lg:col-span-7"
          >
            {/* Honeypot field hidden from users */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400"
                >
                  Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your full name"
                  className={inputClass}
                />
                {fieldErrors.name ? (
                  <p className="mt-1 text-xs text-rose-500">{fieldErrors.name}</p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400"
                >
                  Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@company.com"
                  className={inputClass}
                />
                {fieldErrors.email ? (
                  <p className="mt-1 text-xs text-rose-500">
                    {fieldErrors.email}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-type"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400"
                >
                  Project Type
                </label>
                <select
                  id="contact-type"
                  value={form.projectType}
                  onChange={(e) =>
                    setForm({ ...form, projectType: e.target.value })
                  }
                  className={inputClass}
                >
                  {PROJECT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-budget"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400"
                >
                  Estimated Budget (Optional)
                </label>
                <select
                  id="contact-budget"
                  value={form.projectBudget}
                  onChange={(e) =>
                    setForm({ ...form, projectBudget: e.target.value })
                  }
                  className={inputClass}
                >
                  <option value="">Select budget range</option>
                  {PROJECT_BUDGETS.map((budget) => (
                    <option key={budget} value={budget}>
                      {budget}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400"
              >
                Subject *
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Brief summary of your inquiry"
                className={inputClass}
              />
              {fieldErrors.subject ? (
                <p className="mt-1 text-xs text-rose-500">
                  {fieldErrors.subject}
                </p>
              ) : null}
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your goals, timeline, and technical requirements..."
                className={inputClass}
              />
              {fieldErrors.message ? (
                <p className="mt-1 text-xs text-rose-500">
                  {fieldErrors.message}
                </p>
              ) : null}
            </div>

            {statusMessage ? (
              <div
                className={`mt-4 rounded-xl border px-4 py-3 text-sm ${
                  statusMessage.type === "success"
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                    : "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300"
                }`}
              >
                {statusMessage.text}
              </div>
            ) : null}

            <div className="mt-6">
              <Button
                type="submit"
                size="lg"
                disabled={submitting}
                className="w-full sm:w-auto"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
