import { cn } from "@/lib/utils";

// Text placeholder until the Event Gurus logo artwork is added.
export function Logo({ className, dark }: { className?: string; dark?: boolean }) {
  return (
    <span
      className={cn(
        "text-lg font-bold tracking-tight",
        dark ? "text-white" : "text-foreground",
        className
      )}
    >
      Event <span className="text-gold">Gurus</span>
    </span>
  );
}
