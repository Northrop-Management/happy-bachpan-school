"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { Modal } from "@/components/ui/Modal";

const AdmissionEnquiryContext = createContext<((defaultProgram?: string) => void) | null>(null);

export function AdmissionEnquiryProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState<string | undefined>(undefined);

  const openDialog = useCallback((defaultProgram?: string) => {
    setSelectedProgram(defaultProgram);
    setOpen(true);
  }, []);

  const closeDialog = useCallback(() => setOpen(false), []);

  return (
    <AdmissionEnquiryContext.Provider value={openDialog}>
      {children}
      <Modal open={open} title="Admission Enquiry" onClose={closeDialog}>
        <p className="mb-4 text-sm leading-6 text-body">
          Share your details and our admissions team will get in touch with you shortly. You will also receive an instant confirmation email.
        </p>
        <EnquiryForm defaultProgram={selectedProgram} source="Admission Enquiry Modal" />
      </Modal>
    </AdmissionEnquiryContext.Provider>
  );
}

export function useAdmissionEnquiryDialog() {
  const openDialog = useContext(AdmissionEnquiryContext);
  if (!openDialog) {
    throw new Error("useAdmissionEnquiryDialog must be used within AdmissionEnquiryProvider");
  }
  return openDialog;
}
