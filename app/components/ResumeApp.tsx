"use client";

import Image from "next/image";
import { useState } from "react";
import { FaChevronLeft } from "react-icons/fa6";
import { IoDocumentText } from "react-icons/io5";
import AppShell from "./AppShell";
import { usePhone } from "./PhoneContext";

const PDF = "/youssef_mohamed_resume.pdf";

const stats = [
  { top: "GPA", value: "3.71", bottom: "out of 4.0" },
  { top: "Projects", value: "3", bottom: "built" },
  { top: "Languages", value: "AR · EN", bottom: "native · pro" },
  { top: "Format", value: "PDF", bottom: "1 page" },
];

const info = [
  ["Seller", "Youssef Mohamed"],
  ["Category", "Career"],
  ["Languages", "Arabic, English"],
  ["Age Rating", "4+ · Safe to hire"],
  ["Compatibility", "Works with any ATS"],
  ["Price", "Free"],
];

type Phase = "get" | "loading" | "open";

export default function ResumeApp({ onClose }: { onClose: () => void }) {
  const phone = usePhone();
  const [phase, setPhase] = useState<Phase>("get");
  const pill =
    "flex h-9 w-24 items-center justify-center rounded-full bg-ink-100 text-sm font-bold text-ink-900 hover:bg-ink-200";

  function startDownload() {
    setPhase("loading");
    setTimeout(() => setPhase("open"), 1200);
  }

  const action =
    phase === "open" ? (
      <a href={PDF} target="_blank" rel="noreferrer" className={pill}>
        OPEN
      </a>
    ) : (
      <a href={PDF} download onClick={startDownload} className={pill}>
        {phase === "loading" ? (
          <span className="size-4 animate-spin rounded-full border-2 border-ink-900 border-t-transparent" />
        ) : (
          "GET"
        )}
      </a>
    );

  return (
    <AppShell onClose={onClose}>
      <div className="mx-auto max-w-[780px]">
        <button
          onClick={onClose}
          aria-label="Back"
          className="flex size-10 items-center justify-center rounded-full bg-ink-800 hover:bg-ink-700"
        >
          <FaChevronLeft />
        </button>

        <header
          className={`mt-4 flex items-center ${phone ? "gap-4" : "gap-6"}`}
        >
          <span
            className={`flex shrink-0 items-center justify-center rounded-[22.5%] bg-linear-to-b from-ink-500 to-ink-800 shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_10px_24px_rgb(0_0_0/0.5)] ring-1 ring-white/10 ${
              phone ? "size-24" : "size-32"
            }`}
          >
            <IoDocumentText
              className={
                phone ? "size-12 text-ink-100" : "size-16 text-ink-100"
              }
            />
          </span>
          <div className="min-w-0 flex-1">
            <h1 className={`font-bold ${phone ? "text-2xl" : "text-3xl"}`}>
              Resume
            </h1>
            <p className="text-ink-400">
              {phone
                ? "Software Engineer"
                : "Youssef Mohamed · Software Engineer"}
            </p>
            <div className="mt-3 flex items-center gap-3">
              {action}
              {!phone && (
                <span className="rounded-full bg-ink-800 px-4 py-2 text-sm font-semibold text-ink-300">
                  Updated Dec 2026
                </span>
              )}
            </div>
          </div>
        </header>

        <hr className="mt-6 border-ink-800" />
        <dl className="grid grid-cols-4 divide-x divide-ink-800 py-4 text-center">
          {stats.map((s) => (
            <div key={s.top} className="px-1">
              <dt className="text-[10px] font-semibold uppercase tracking-wide text-ink-500">
                {s.top}
              </dt>
              <dd className={`font-semibold ${phone ? "text-lg" : "text-xl"}`}>
                {s.value}
              </dd>
              <dd className="text-xs text-ink-500">{s.bottom}</dd>
            </div>
          ))}
        </dl>
        <hr className="border-ink-800" />

        <p className="mt-6 font-bold">
          A backend-minded full-stack engineer, ready to ship.
        </p>
        <p className="mt-2 text-[15px] text-ink-300">
          NestJS, PostgreSQL, Redis and React: from database design and REST
          APIs to AI pipelines and Docker deployment. Tap GET to download the
          one-page PDF.
        </p>

        <hr className="mt-6 border-ink-800" />
        <h2 className="mt-6 text-xl font-semibold">Preview</h2>
        <a
          href={PDF}
          target="_blank"
          rel="noreferrer"
          className={`mt-3 block ${phone ? "" : "w-fit"}`}
        >
          <Image
            src="/resume-preview.png"
            alt="Resume, page 1"
            width={1445}
            height={1870}
            unoptimized
            className={`h-auto rounded-xl ring-1 ring-ink-700 ${phone ? "w-full" : "w-[300px]"}`}
          />
        </a>

        <hr className="mt-6 border-ink-800" />
        <h2 className="mt-6 text-xl font-semibold">What&apos;s New</h2>
        <p className="text-sm text-ink-500">
          Version 2026.12 · Updated Dec 2026
        </p>
        <p className="mt-2 text-[15px] text-ink-300">
          Added StockSavvy, an AI-augmented inventory platform built with
          NestJS, PostgreSQL and Redis queues.
        </p>

        <hr className="mt-6 border-ink-800" />
        <h2 className="mt-6 text-xl font-semibold">Information</h2>
        <dl className="mt-2">
          {info.map(([label, value]) => (
            <div
              key={label}
              className="flex justify-between border-b border-ink-800 py-2.5 text-sm"
            >
              <dt className="text-ink-500">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </AppShell>
  );
}
