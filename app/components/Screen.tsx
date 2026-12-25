"use client";

import { useState } from "react";
import { AnimatePresence } from "motion/react";
import HomeScreen from "./HomeScreen";
import LockScreen from "./LockScreen";
import Image from "next/image";
import StatusBar from "./StatusBar";

export default function Screen() {
  const [locked, setLocked] = useState(true);

  return (
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_15%,var(--color-ink-700),var(--color-ink-900)_65%)]">
      <Image
        src="/me-cutout.png"
        alt=""
        fill
        sizes="1024px"
        className="pointer-events-none object-contain object-bottom opacity-[0.06] blur-[2px] grayscale"
      />
      <StatusBar showTime={!locked} />
      <HomeScreen />
      <AnimatePresence>
        {locked && <LockScreen onUnlock={() => setLocked(false)} />}
      </AnimatePresence>
    </div>
  );
}
