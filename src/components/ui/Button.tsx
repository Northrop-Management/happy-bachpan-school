import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const variants = {
  primary: "bg-sun text-navy hover:brightness-95",
  secondary: "bg-white text-primary ring-2 ring-inset ring-primary hover:bg-mint",
  deep: "bg-primary text-white hover:bg-deep",
  light: "bg-white text-navy hover:bg-butter",
} as const;

type Variant = keyof typeof variants;

type Shared = {
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  showArrow?: boolean;
};

type LinkButton = Shared & { href: string };
type NativeButton = Shared &
  React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

function classes(variant: Variant, className?: string) {
  return cn(
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-center font-heading text-base font-semibold motion-safe:transition motion-safe:hover:-translate-y-0.5",
    variants[variant],
    className,
  );
}

function Content({ children, showArrow }: { children: React.ReactNode; showArrow?: boolean }) {
  return (
    <>
      {children}
      {showArrow ? <ArrowRight className="size-4" aria-hidden /> : null}
    </>
  );
}

export function Button(props: LinkButton | NativeButton) {
  const { children, variant = "primary", className, showArrow } = props;
  const style = classes(variant, className);

  if ("href" in props && props.href) {
    const external = /^(tel:|mailto:|https?:)/.test(props.href);
    const content = <Content showArrow={showArrow}>{children}</Content>;
    if (external) {
      return (
        <a href={props.href} className={style}>
          {content}
        </a>
      );
    }
    return (
      <Link href={props.href} className={style}>
        {content}
      </Link>
    );
  }

  const { variant: _variant, className: _className, showArrow: _showArrow, children: _children, ...buttonProps } =
    props;

  return (
    <button className={style} {...buttonProps}>
      <Content showArrow={showArrow}>{children}</Content>
    </button>
  );
}
