"use client";

import { useEffect, useState } from "react";
import { SITE_CONFIG } from "@/lib/site";

export function LiveClock({ showLocation = false }: { showLocation?: boolean }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: SITE_CONFIG.timezone,
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setTime(formatted);
      } catch {
        setTime(null);
      }
    };

    update();
    const id = window.setInterval(update, 30000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="label-mono text-ink-muted inline-flex items-center gap-2 tabular-nums">
      {showLocation && <span>{SITE_CONFIG.locationShort}</span>}
      {showLocation && time && <span aria-hidden="true">/</span>}
      {time ? <span>{time} WAT</span> : <span>WAT (UTC+1)</span>}
    </span>
  );
}
