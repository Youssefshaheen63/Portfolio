"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { motion } from "motion/react";
import { FaChevronLeft, FaChevronRight, FaXmark } from "react-icons/fa6";
import { artworks } from "@/data/artworks";
import AppShell from "./AppShell";
import { usePhone } from "./PhoneContext";

export default function GalleryApp({ onClose }: { onClose: () => void }) {
  const phone = usePhone();
  const [index, setIndex] = useState<number | null>(null);
  const count = artworks.length;

  const go = useCallback(
    (step: number) =>
      setIndex((i) => (i === null ? null : (i + step + count) % count)),
    [count],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, go]);

  const current = index === null ? null : artworks[index];

  const viewer = current && (
    <div className="absolute inset-0 z-20 flex flex-col bg-ink-900/95 pb-12 pt-14 backdrop-blur">
      <button
        onClick={() => setIndex(null)}
        aria-label="Close"
        className={`absolute top-14 z-10 flex size-10 items-center justify-center rounded-full bg-ink-800 hover:bg-ink-700 ${
          phone ? "right-4" : "right-10"
        }`}
      >
        <FaXmark />
      </button>

      <motion.div
        key={current.id}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.4}
        onDragEnd={(_, info) => {
          if (info.offset.x < -60) go(1);
          else if (info.offset.x > 60) go(-1);
        }}
        className={`relative min-h-0 flex-1 ${phone ? "mx-3" : "mx-20"}`}
      >
        <Image
          src={current.src}
          alt={current.title}
          fill
          sizes="100vw"
          quality={90}
          priority
          draggable={false}
          className="object-contain"
        />
      </motion.div>

      <div className="mt-4 text-center">
        <p className="text-lg font-semibold">{current.title}</p>
        <p className="text-sm text-ink-400">
          {current.medium} · {current.year}
        </p>
        {phone && (
          <p className="mt-1 text-xs text-ink-500">Swipe left or right</p>
        )}
      </div>

      {!phone && (
        <>
          <button
            onClick={() => go(-1)}
            aria-label="Previous"
            className="absolute left-6 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-ink-800 hover:bg-ink-700"
          >
            <FaChevronLeft />
          </button>
          <button
            onClick={() => go(1)}
            aria-label="Next"
            className="absolute right-6 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-ink-800 hover:bg-ink-700"
          >
            <FaChevronRight />
          </button>
        </>
      )}
    </div>
  );

  return (
    <AppShell onClose={onClose} overlay={viewer}>
      <header className="mb-6 flex items-center gap-4">
        <button
          onClick={onClose}
          aria-label="Back"
          className="flex size-10 items-center justify-center rounded-full bg-ink-800 hover:bg-ink-700"
        >
          <FaChevronLeft />
        </button>
        <div>
          <h1 className="text-2xl font-bold">Gallery</h1>
          <p className="text-sm text-ink-500">
            {count} pieces · drawn on paper
          </p>
        </div>
      </header>

      <ul className={`grid gap-3 ${phone ? "grid-cols-2" : "grid-cols-4"}`}>
        {artworks.map((art, i) => (
          <li key={art.id}>
            <button
              onClick={() => setIndex(i)}
              className="group relative block aspect-[4/5] w-full overflow-hidden rounded-xl bg-ink-800"
            >
              <Image
                src={art.src}
                alt={art.title}
                fill
                sizes="240px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>
    </AppShell>
  );
}
