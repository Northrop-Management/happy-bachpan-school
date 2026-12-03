export function ActivityDescription({
  id,
  description,
  isOpen,
  align,
  placement,
}: {
  id: string;
  description: string;
  isOpen: boolean;
  align: "left" | "center" | "right";
  placement: "above" | "below";
}) {
  const alignment =
    align === "left"
      ? "left-0"
      : align === "right"
        ? "right-0"
        : "left-1/2 -translate-x-1/2";
  const vertical =
    placement === "above" ? "bottom-full mb-2" : "top-full mt-2";
  const hiddenOffset =
    placement === "above" ? "-translate-y-1" : "translate-y-1";

  return (
    <>
      <span id={`${id}-accessible`} className="sr-only">
        {description}
      </span>
      <span
        id={id}
        role="tooltip"
        aria-hidden={!isOpen}
        className={`pointer-events-none absolute ${vertical} z-30 w-40 rounded-xl border border-primary/20 bg-white px-3 py-2 text-left text-xs leading-5 text-body shadow-card transition-[opacity,transform] duration-[250ms] motion-reduce:transition-none sm:w-52 sm:text-sm ${alignment} ${
          isOpen
            ? "translate-y-0 opacity-100"
            : `invisible ${hiddenOffset} opacity-0`
        }`}
      >
        {description}
      </span>
    </>
  );
}
