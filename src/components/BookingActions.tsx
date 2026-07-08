import { CalendlyButton } from "@/components/CalendlyButton";
import { WhatsAppButton } from "@/components/Button";

interface BookingActionsProps {
  locale: "en" | "hi";
  calendlyUrl: string;
  whatsapp: string;
  whatsappMessage: string;
  bookLabel?: string;
}

export function BookingActions({
  locale,
  calendlyUrl,
  whatsapp,
  whatsappMessage,
  bookLabel,
}: BookingActionsProps) {
  const isHi = locale === "hi";

  return (
    <div className="flex flex-wrap justify-center gap-4">
      <CalendlyButton
        url={calendlyUrl}
        label={bookLabel ?? (isHi ? "Calendly पर बुक करें" : "Book on Calendly")}
      />
      <WhatsAppButton
        locale={locale}
        whatsapp={whatsapp}
        message={whatsappMessage}
      />
    </div>
  );
}
