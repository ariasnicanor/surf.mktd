import { CalendarDays, ArrowRight } from "lucide-react";
import { MEETING_URL } from "./meeting";

export function MeetingButton({ label = "Agendar una reunión", className = "" }: { label?: string; className?: string }) {
  const external = MEETING_URL.startsWith("http");
  return (
    <a
      href={MEETING_URL}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className={`group inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-4 text-sm font-medium text-brand-foreground transition-all hover:-translate-y-0.5 hover:shadow-brand ${className}`}
    >
      <CalendarDays className="h-4 w-4" />
      {label}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </a>
  );
}
