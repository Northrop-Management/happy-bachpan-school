"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { Modal } from "@/components/ui/Modal";

const AdmissionEnquiryContext = createContext<(() => void) | null>(null);

export function AdmissionEnquiryProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const openDialog = useCallback(() => setOpen(true), []);
  const closeDialog = useCallback(() => setOpen(false), []);

  return (
    <AdmissionEnquiryContext.Provider value={openDialog}>
      {children}
      <Modal open={open} title="Admission Enquiry" onClose={closeDialog}>
        <p className="mb-4 text-sm leading-6 text-body">
          Share your details and our team can help you with admissions.
        </p>
        <EnquiryForm />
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
