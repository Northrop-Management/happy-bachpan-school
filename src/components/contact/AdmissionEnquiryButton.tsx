"use client";

import { Button } from "@/components/ui/Button";
import { useAdmissionEnquiryDialog } from "@/components/contact/AdmissionEnquiryProvider";

type AdmissionEnquiryButtonProps = {
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "deep" | "light";
  compact?: boolean;
  showArrow?: boolean;
  program?: string;
  onClick?: () => void;
};

export function AdmissionEnquiryButton({
  children,
  className,
  variant,
  compact,
  showArrow,
  program,
  onClick,
}: AdmissionEnquiryButtonProps) {
  const openDialog = useAdmissionEnquiryDialog();

  return (
    <Button
      type="button"
      className={className}
      variant={variant}
      compact={compact}
      showArrow={showArrow}
      onClick={() => {
        openDialog(program);
        onClick?.();
      }}
    >
      {children}
    </Button>
  );
}
