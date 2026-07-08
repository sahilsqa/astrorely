import { Button } from "@/components/Button";

interface CalendlyButtonProps {
  url: string;
  label: string;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
}

export function CalendlyButton({
  url,
  label,
  variant = "primary",
  className,
}: CalendlyButtonProps) {
  return (
    <Button href={url} external variant={variant} className={className}>
      <CalendarIcon />
      {label}
    </Button>
  );
}

function CalendarIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
      />
    </svg>
  );
}
