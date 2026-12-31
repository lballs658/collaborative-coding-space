export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="330 240 602 500" aria-hidden="true" className={className}>
      <path fill="#0087fd" d="M588 247h86l181 343h-50q-2-23-30-23h-30L630 349l-86 159h147l19 38H428z M383 647h72l8 25-34 62h-93z M792 663h95l39 71h-96z" />
      <path fill="none" stroke="#ffffff" strokeWidth={12} strokeLinejoin="round" d="M480 576H773Q799 576 794 604L776 666Q771 684 752 684H672L667 692H587L582 684H498Q481 684 476 666L458 604Q454 576 480 576Z" />
      <path fill="#ffffff" d="M498 600h30v16h-30zM543 600h30v16h-30zM588 600h30v16h-30zM633 600h30v16h-30zM678 600h30v16h-30zM723 600h30v16h-30zM498 641h30v16h-30zM543 641h30v16h-30zM588 641h30v16h-30zM633 641h30v16h-30zM678 641h30v16h-30zM723 641h30v16h-30z" />
    </svg>
  );
}

export function BrandName({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display tracking-tight ${className}`}>
      <span className="font-bold text-primary">Auto Lab</span>{" "}
      <span className="font-medium text-foreground">Solutions</span>
    </span>
  );
}
