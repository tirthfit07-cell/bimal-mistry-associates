"use client";

import { AlertCircle, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { getActiveServices, getContent } from "@/content/site";
import {
  consultationEnquirySchema,
  type EnquiryFormValues,
} from "@/lib/validation";

interface EnquiryFormProps {
  mode: "contact" | "consultation";
  defaultService?: string;
}

const zodEnquiryResolver: Resolver<EnquiryFormValues> = async (values) => {
  const parsed = consultationEnquirySchema.safeParse(values);
  if (parsed.success) {
    return { values: parsed.data, errors: {} };
  }

  const fieldErrors: Record<string, { type: string; message: string }> = {};
  for (const issue of parsed.error.issues) {
    const fieldName = String(issue.path[0] ?? "root");
    if (!fieldErrors[fieldName]) {
      fieldErrors[fieldName] = {
        type: issue.code,
        message: issue.message,
      };
    }
  }
  return { values: {}, errors: fieldErrors };
};

export function EnquiryForm({ mode, defaultService = "" }: EnquiryFormProps) {
  const content = getContent("en");
  const services = getActiveServices("en");
  const [submitState, setSubmitState] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [serverError, setServerError] = useState<string>("");

  const todayIso = new Date().toISOString().split("T")[0];

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodEnquiryResolver,
    defaultValues: {
      mode,
      name: "",
      mobile: "",
      email: "",
      service: defaultService,
      preferredDate: "",
      preferredTime: "",
      message: "",
      consent: false,
      website: "",
    },
  });

  async function onSubmit(data: EnquiryFormValues) {
    setSubmitState("idle");
    setServerError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        setSubmitState("error");
        setServerError(payload.error || content.forms.errorGeneric);
        return;
      }

      setSubmitState("success");
      reset({
        mode,
        name: "",
        mobile: "",
        email: "",
        service: "",
        preferredDate: "",
        preferredTime: "",
        message: "",
        consent: false,
        website: "",
      });
    } catch {
      setSubmitState("error");
      setServerError(content.forms.errorGeneric);
    }
  }

  const inputBase =
    "mt-1.5 w-full rounded-sm border border-[#E5DFD3] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#1A1A1A] placeholder:text-[#4A4A4A]/65 focus:border-[#C6A15B]";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5"
      aria-label={
        mode === "consultation"
          ? "Book consultation enquiry form"
          : "Contact enquiry form"
      }
    >
      <input type="hidden" {...register("mode")} />

      {/* Honeypot field for spam mitigation */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
      >
        <label htmlFor={`website-${mode}`}>Leave this field empty</label>
        <input
          id={`website-${mode}`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      {submitState === "success" && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-sm border border-emerald-700/30 bg-emerald-50 p-4 text-sm text-emerald-950"
        >
          <CheckCircle2
            aria-hidden="true"
            className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
          />
          <div>
            <p className="font-semibold">{content.forms.successTitle}</p>
            <p className="mt-1 leading-relaxed">
              {mode === "consultation"
                ? content.forms.successMessageConsultation
                : content.forms.successMessageContact}
            </p>
          </div>
        </div>
      )}

      {submitState === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-sm border border-red-700/30 bg-red-50 p-4 text-sm text-red-950"
        >
          <AlertCircle
            aria-hidden="true"
            className="mt-0.5 h-5 w-5 shrink-0 text-red-700"
          />
          <p>{serverError || content.forms.errorGeneric}</p>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`name-${mode}`}
            className="block text-sm font-medium text-[#1A1A1A]"
          >
            {content.forms.labels.name} <span className="text-red-700">*</span>
          </label>
          <input
            id={`name-${mode}`}
            type="text"
            autoComplete="name"
            placeholder={content.forms.placeholders.name}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `name-err-${mode}` : undefined}
            className={inputBase}
            {...register("name")}
          />
          {errors.name && (
            <p id={`name-err-${mode}`} className="mt-1 text-xs text-red-700">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`mobile-${mode}`}
            className="block text-sm font-medium text-[#1A1A1A]"
          >
            {content.forms.labels.mobile}{" "}
            <span className="text-red-700">*</span>
          </label>
          <input
            id={`mobile-${mode}`}
            type="tel"
            autoComplete="tel"
            placeholder={content.forms.placeholders.mobile}
            aria-invalid={Boolean(errors.mobile)}
            aria-describedby={errors.mobile ? `mobile-err-${mode}` : undefined}
            className={inputBase}
            {...register("mobile")}
          />
          {errors.mobile && (
            <p id={`mobile-err-${mode}`} className="mt-1 text-xs text-red-700">
              {errors.mobile.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`email-${mode}`}
            className="block text-sm font-medium text-[#1A1A1A]"
          >
            {content.forms.labels.email} <span className="text-red-700">*</span>
          </label>
          <input
            id={`email-${mode}`}
            type="email"
            autoComplete="email"
            placeholder={content.forms.placeholders.email}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `email-err-${mode}` : undefined}
            className={inputBase}
            {...register("email")}
          />
          {errors.email && (
            <p id={`email-err-${mode}`} className="mt-1 text-xs text-red-700">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`service-${mode}`}
            className="block text-sm font-medium text-[#1A1A1A]"
          >
            {content.forms.labels.service}{" "}
            <span className="text-red-700">*</span>
          </label>
          <select
            id={`service-${mode}`}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={
              errors.service ? `service-err-${mode}` : undefined
            }
            className={inputBase}
            {...register("service")}
          >
            <option value="">{content.forms.placeholders.service}</option>
            {services.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.title}
              </option>
            ))}
            <option value="General Enquiry">General Enquiry</option>
          </select>
          {errors.service && (
            <p
              id={`service-err-${mode}`}
              className="mt-1 text-xs text-red-700"
            >
              {errors.service.message}
            </p>
          )}
        </div>
      </div>

      {mode === "consultation" && (
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="preferredDate"
              className="block text-sm font-medium text-[#1A1A1A]"
            >
              {content.forms.labels.preferredDate}{" "}
              <span className="text-red-700">*</span>
            </label>
            <input
              id="preferredDate"
              type="date"
              min={todayIso}
              aria-invalid={Boolean(errors.preferredDate)}
              aria-describedby={
                errors.preferredDate ? "preferredDate-err" : undefined
              }
              className={inputBase}
              {...register("preferredDate")}
            />
            {errors.preferredDate && (
              <p id="preferredDate-err" className="mt-1 text-xs text-red-700">
                {errors.preferredDate.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="preferredTime"
              className="block text-sm font-medium text-[#1A1A1A]"
            >
              {content.forms.labels.preferredTime}{" "}
              <span className="text-red-700">*</span>
            </label>
            <select
              id="preferredTime"
              aria-invalid={Boolean(errors.preferredTime)}
              aria-describedby={
                errors.preferredTime ? "preferredTime-err" : undefined
              }
              className={inputBase}
              {...register("preferredTime")}
            >
              <option value="">
                {content.forms.placeholders.preferredTime}
              </option>
              {content.forms.timeSlots.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
            {errors.preferredTime && (
              <p id="preferredTime-err" className="mt-1 text-xs text-red-700">
                {errors.preferredTime.message}
              </p>
            )}
          </div>
        </div>
      )}

      <div>
        <label
          htmlFor={`message-${mode}`}
          className="block text-sm font-medium text-[#1A1A1A]"
        >
          {mode === "consultation"
            ? content.forms.labels.description
            : content.forms.labels.message}{" "}
          <span className="text-red-700">*</span>
        </label>
        <textarea
          id={`message-${mode}`}
          rows={4}
          placeholder={
            mode === "consultation"
              ? content.forms.placeholders.description
              : content.forms.placeholders.message
          }
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `message-err-${mode}` : undefined}
          className={inputBase}
          {...register("message")}
        />
        {errors.message && (
          <p id={`message-err-${mode}`} className="mt-1 text-xs text-red-700">
            {errors.message.message}
          </p>
        )}
      </div>

      <div>
        <label className="flex items-start gap-3 text-xs leading-relaxed text-[#4A4A4A] sm:text-sm">
          <input
            type="checkbox"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={
              errors.consent ? `consent-err-${mode}` : undefined
            }
            className="mt-1 h-4 w-4 shrink-0 rounded-sm border-[#E5DFD3] accent-[#151515]"
            {...register("consent")}
          />
          <span>
            {content.forms.labels.consent}{" "}
            <span className="text-red-700">*</span>
          </span>
        </label>
        {errors.consent && (
          <p id={`consent-err-${mode}`} className="mt-1 text-xs text-red-700">
            {errors.consent.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center rounded-sm bg-[#C6A15B] px-6 py-3.5 text-sm font-semibold tracking-wide text-[#151515] transition-colors hover:bg-[#A8843F] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {isSubmitting
          ? content.forms.labels.submitting
          : mode === "consultation"
          ? content.forms.labels.submitConsultation
          : content.forms.labels.submitContact}
      </button>
    </form>
  );
}
