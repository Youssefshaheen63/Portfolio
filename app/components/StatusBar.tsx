"use client";

import { FaWifi, FaBatteryFull } from "react-icons/fa6";
import { useNow } from "@/hooks/useNow";
import { usePhone } from "./PhoneContext";

export default function StatusBar({ showTime }: { showTime: boolean }) {
  const now = useNow(30_000);
  const time = now?.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });
  const date = now?.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });

  const phone = usePhone();
  return (
    <div
      className={`pointer-events-none absolute inset-x-0 top-0 z-[60] flex items-center justify-between ${phone ? "px-6" : "px-10"} pt-4 text-sm font-semibold text-ink-100`}
    >
      <span>{showTime && `${time ?? ""} ${date ?? ""}`}</span>
      <span className="flex items-center gap-2">
        <FaWifi /> 100% <FaBatteryFull />
      </span>
    </div>
  );
}
