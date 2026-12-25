"use client";

import { useNow } from "@/hooks/useNow";
import { usePhone } from "./PhoneContext";

export default function Clock() {
  const phone = usePhone();
  const now = useNow();
  if (!now) return <div className="h-[190px]" />;

  const date = now.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  const time = now.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });

  if (!now) return <div className={phone ? "h-[130px]" : "h-[190px]"} />;
  return (
    <div className="text-center text-ink-100">
      <p className="text-2xl font-medium">{date}</p>
      <p
        className={`font-bold leading-none tabular-nums ${phone ? "text-[84px]" : "text-[150px]"}`}
      >
        {time}
      </p>
    </div>
  );
}
