"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { school } from "@/data/school";
import { enquiryOptions } from "@/data/home/contact";
import { dayCareOptions } from "@/data/day-care/care-options";
import { tuitionPrograms } from "@/data/tuition/programs";
import { enquirySchema, type EnquiryValues } from "@/lib/enquiry";

const fields: Array<{ name: keyof EnquiryValues; label: string; autoComplete: string }> = [
  { name: "parentName", label: "Your name", autoComplete: "name" },
  { name: "phone", label: "Mobile number", autoComplete: "tel" },
  { name: "childAge", label: "Child's age", autoComplete: "off" },
];

export function EnquiryForm() {
  const [checked, setChecked] = useState(false);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<EnquiryValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { parentName: "", phone: "", childAge: "", program: "", message: "" },
  });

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

  return (
    <form
      className="rounded-[1.75rem] bg-white p-5 shadow-card ring-1 ring-mint sm:p-8"
      onSubmit={handleSubmit(() => setChecked(true))}
      noValidate
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <label key={field.name} className="block text-sm font-semibold text-navy">
            {field.label}
            <input
              {...register(field.name)}
              autoComplete={field.autoComplete}
              aria-invalid={Boolean(errors[field.name])}
              aria-describedby={errors[field.name] ? `${field.name}-error` : undefined}
              className="mt-1 min-h-12 w-full rounded-2xl border border-mint bg-cream px-4 font-normal text-navy"
            />
            {errors[field.name] ? (
              <span id={`${field.name}-error`} className="mt-1 block font-medium text-pink">
                {errors[field.name]?.message}
              </span>
            ) : null}
          </label>
        ))}
        <label className="block text-sm font-semibold text-navy">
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
          aria-invalid={Boolean(errors.message)}
          className="mt-1 w-full rounded-2xl border border-mint bg-cream px-4 py-3 font-normal text-navy"
        />
        {errors.message ? <span className="mt-1 block font-medium text-pink">{errors.message.message}</span> : null}
      </label>
      <button type="submit" className="mt-5 inline-flex min-h-12 cursor-pointer items-center rounded-full bg-sun px-6 font-heading font-semibold text-navy">
        Check my details
      </button>
      {checked ? (
        <p className="mt-4 rounded-2xl bg-mint p-4 text-sm leading-6 text-navy" role="status">
          These details look complete. This form is not connected to the school yet, so nothing has been sent. Please call{" "}
          <a className="font-semibold text-primary" href={`tel:${school.phoneTel}`}>
            {school.phoneDisplay}
          </a>{" "}
          to enquire.
        </p>
      ) : null}
    </form>
  );
}
