"use client";

import { profile } from "@/data/profile";
import { usePhone } from "../PhoneContext";

export default function NotesWidget({ onOpen }: { onOpen: () => void }) {
  const phone = usePhone();
  const [heading, ...rest] = profile.about;

  return (
    <section
      className={`relative flex flex-col rounded-2xl bg-ink-800/70 text-ink-100 backdrop-blur transition hover:bg-ink-800 ${
        phone ? "p-4" : "min-h-[200px] p-5"
      }`}
    >
      <button
        onClick={onOpen}
        aria-label="Open notes"
        className="absolute inset-0 rounded-2xl"
      />
      <p className="text-xs font-semibold text-ink-500">📝 Notes</p>
      <h2 className={`mt-2 font-bold ${phone ? "text-lg" : "text-2xl"}`}>
        {heading}
      </h2>
      {rest.map((line) => (
        <p
          key={line}
          className={`mt-2 text-ink-300 ${phone ? "line-clamp-4 text-[13px]" : "text-[15px]"}`}
        >
          {line}
        </p>
      ))}
      <p className="mt-auto pt-3 text-xs text-ink-500">Tap to read more →</p>
    </section>
  );
}
