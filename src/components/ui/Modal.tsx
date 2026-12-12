"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

interface ModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  imageOnly?: boolean;
}

export function Modal({ open, title, onClose, children, imageOnly = false }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-label={title}
      className={
        imageOnly
          ? "fixed inset-0 m-0 h-dvh w-screen max-h-none max-w-none overflow-hidden border-0 bg-transparent p-0 text-white backdrop:bg-navy/90"
          : "fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[min(100%-2rem,40rem)] overflow-y-auto rounded-3xl bg-white p-0 text-navy shadow-card backdrop:bg-navy/50"
      }
    >
      {imageOnly ? (
        <div className="relative flex h-full w-full items-center justify-center p-4 sm:p-8">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image"
            className="absolute right-4 top-4 z-10 inline-flex size-11 items-center justify-center rounded-full bg-white text-navy shadow-card sm:right-6 sm:top-6"
          >
            <X className="size-5" aria-hidden />
          </button>
          {children}
        </div>
      ) : (
        <>
          <div className="flex items-start justify-between gap-4 border-b border-mint px-5 py-4">
            <h2 className="font-heading text-2xl font-semibold">{title}</h2>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex size-11 items-center justify-center rounded-full bg-mint text-navy"
            >
              <X className="size-5" aria-hidden />
              <span className="sr-only">Close</span>
            </button>
          </div>
          <div className="p-5">{children}</div>
        </>
      )}
    </dialog>
  );
}
