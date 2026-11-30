import { cn } from "@/lib/utils";

const shapes = {
  rounded: "rounded-[1.75rem]",
  blob: "rounded-[42%_58%_48%_52%/46%_42%_58%_54%]",
  arch: "rounded-t-[12rem] rounded-b-[1.75rem]",
} as const;

export function ImageFrame({
  children,
  className,
  shape = "rounded",
}: {
  children: React.ReactNode;
  className?: string;
  shape?: keyof typeof shapes;
}) {
  return (
    <div className={cn("overflow-hidden bg-white shadow-card ring-4 ring-white", shapes[shape], className)}>
      {children}
    </div>
  );
}
