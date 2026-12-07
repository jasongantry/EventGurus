import Image from "next/image";

import { cn } from "@/lib/utils";

export function Logo({ className, dark }: { className?: string; dark?: boolean }) {
  return (
    <Image
      src={dark ? "/brand/event-gurus-logo-white.png" : "/brand/event-gurus-logo.png"}
      alt="Event Gurus"
      width={1200}
      height={193}
      priority
      className={cn("h-7 w-auto", className)}
    />
  );
}
