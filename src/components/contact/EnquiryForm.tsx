"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { school } from "@/data/school";
import { enquiryOptions } from "@/data/home/contact";
import { dayCareOptions } from "@/data/day-care/care-options";
import { tuitionPrograms } from "@/data/tuition/programs";
import { enquirySchema, type EnquiryValues } from "@/lib/enquiry";

const fields: Array<{
  name: keyof Pick<EnquiryValues, "parentName" | "email" | "phone" | "childAge">;
  label: string;
  type: string;
  autoComplete: string;
  placeholder: string;
  inputMode?: "numeric" | "email" | "text";
  maxLength?: number;
}> = [
  {
    name: "parentName",
    label: "Your name",
    type: "text",
    autoComplete: "name",
    placeholder: "Parent / guardian name",
  },
  {
    name: "email",
    label: "Email address",
    type: "email",
    autoComplete: "email",
    placeholder: "you@example.com",
    inputMode: "email",
  },
  {
    name: "phone",
    label: "Mobile number",
    type: "tel",
    autoComplete: "tel",
    placeholder: "10-digit mobile number",
    inputMode: "numeric",
    maxLength: 10,
  },
  {
    name: "childAge",
    label: "Child's age",
    type: "text",
    autoComplete: "off",
    placeholder: "e.g. 2.5 years",
  },
];

type SubmissionState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; referenceId: string; sentTo: string }
  | { status: "error"; message: string };

export function EnquiryForm({
  defaultProgram,
  source = "Website Enquiry Form",
}: {
  defaultProgram?: string;
  source?: string;
}) {
  const [submission, setSubmission] = useState<SubmissionState>({ status: "idle" });
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<EnquiryValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      parentName: "",
      email: "",
      phone: "",
      childAge: "",
      program: defaultProgram ?? "",
      message: "",
      website: "",
    },
  });

  useEffect(() => {
    if (defaultProgram && enquiryOptions().includes(defaultProgram)) {
      setValue("program", defaultProgram);
    }
  }, [defaultProgram, setValue]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requestedProgram = params.get("program");
    const requestedCareType = params.get("careType");
    const requestedTuitionType = params.get("tuitionType");

    if (requestedProgram && enquiryOptions().includes(requestedProgram)) {
      setValue("program", requestedProgram);
    }

    if (requestedProgram === dayCareOptions.enquiryProgram) {
      const selectedCare = dayCareOptions.items.find(
        (option) => option.enquiryType === requestedCareType,
      );
      if (selectedCare) setValue("message", `I'm interested in ${selectedCare.title}.`);
    }

    if (requestedProgram === tuitionPrograms.enquiryProgram) {
      const selectedTuition = tuitionPrograms.items.find(
        (option) => option.enquiryType === requestedTuitionType,
      );
      if (selectedTuition) {
        setValue("message", `I'm interested in ${selectedTuition.enquiryType}.`);
      }
    }
  }, [setValue]);

  async function onSubmit(values: EnquiryValues) {
    setSubmission({ status: "submitting" });

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, source }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        referenceId?: string;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        setSubmission({
          status: "error",
          message:
            payload.error ||
            "We could not send your enquiry right now. Please call us directly.",
        });
        return;
      }

      const sentTo = values.email;
      const referenceId = payload.referenceId ?? "HB-SENT";
      reset({
        parentName: "",
        email: "",
        phone: "",
        childAge: "",
        program: defaultProgram ?? "",
        message: "",
        website: "",
      });
      setSubmission({ status: "success", referenceId, sentTo });
    } catch {
      setSubmission({
        status: "error",
        message: "Network error while sending your enquiry. Please check your connection or call us directly.",
      });
    }
  }

  const isSubmitting = submission.status === "submitting";

  return (
    <form
      className="rounded-[1.75rem] bg-white p-5 shadow-card ring-1 ring-mint sm:p-8"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      {/* Honeypot field to filter automated spam */}
      <div className="sr-only" aria-hidden="true">
        <label>
          Website
          <input
            {...register("website")}
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <label key={field.name} className="block text-sm font-semibold text-navy">
            {field.label}
            <input
              {...register(field.name)}
              type={field.type}
              inputMode={field.inputMode}
              maxLength={field.maxLength}
              placeholder={field.placeholder}
              autoComplete={field.autoComplete}
              aria-invalid={Boolean(errors[field.name])}
              aria-describedby={errors[field.name] ? `${field.name}-error` : undefined}
              className="mt-1 min-h-12 w-full rounded-2xl border border-mint bg-cream px-4 font-normal text-navy placeholder:text-body/60"
            />
            {errors[field.name] ? (
              <span id={`${field.name}-error`} className="mt-1 block font-medium text-pink">
                {errors[field.name]?.message}
              </span>
            ) : null}
          </label>
        ))}

        <label className="block text-sm font-semibold text-navy sm:col-span-2">
          Program
          <select
            {...register("program")}
            aria-invalid={Boolean(errors.program)}
            aria-describedby={errors.program ? "program-error" : undefined}
            className="mt-1 min-h-12 w-full cursor-pointer rounded-2xl border border-mint bg-cream px-4 font-normal text-navy"
          >
            <option value="" disabled>
              Choose a program
            </option>
            {enquiryOptions().map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.program ? (
            <span id="program-error" className="mt-1 block font-medium text-pink">
              {errors.program.message}
            </span>
          ) : null}
        </label>
      </div>

      <label className="mt-4 block text-sm font-semibold text-navy">
        Message <span className="font-medium text-body">(optional)</span>
        <textarea
          {...register("message")}
          rows={4}
          placeholder="Preferred visit time, questions about timings, day care, or tuition..."
          aria-invalid={Boolean(errors.message)}
          className="mt-1 w-full rounded-2xl border border-mint bg-cream px-4 py-3 font-normal text-navy placeholder:text-body/60"
        />
        {errors.message ? <span className="mt-1 block font-medium text-pink">{errors.message.message}</span> : null}
      </label>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-5 inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full bg-sun px-6 font-heading font-semibold text-navy transition-colors hover:bg-sun/90 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            Sending Enquiry...
          </>
        ) : (
          "Submit Enquiry"
        )}
      </button>

      {submission.status === "success" ? (
        <div
          className="mt-4 flex items-start gap-3 rounded-2xl border border-primary/20 bg-mint p-4 text-sm leading-6 text-navy"
          role="status"
        >
          <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
          <div>
            <p className="font-bold text-deep">
              Enquiry sent! (Ref: {submission.referenceId})
            </p>
            <p className="mt-1">
              We have sent a confirmation email to{" "}
              <span className="font-semibold text-navy">{submission.sentTo}</span>. Our team will reach out shortly, or you can call{" "}
              <a className="font-semibold text-primary underline-offset-4 hover:underline" href={`tel:${school.phoneTel}`}>
                {school.phoneDisplay}
              </a>{" "}
              anytime.
            </p>
          </div>
        </div>
      ) : null}

      {submission.status === "error" ? (
        <p className="mt-4 rounded-2xl border border-pink/30 bg-blush p-4 text-sm leading-6 text-navy" role="alert">
          {submission.message}{" "}
          <a className="font-semibold text-primary underline-offset-4 hover:underline" href={`tel:${school.phoneTel}`}>
            Call {school.phoneDisplay}
          </a>
          .
        </p>
      ) : null}
    </form>
  );
}
