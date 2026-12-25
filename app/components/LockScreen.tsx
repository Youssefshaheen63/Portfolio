"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { profile } from "@/data/profile";
import Clock from "./Clock";
import { usePhone } from "./PhoneContext";
import StatusCard from "./StatusCard";

export default function LockScreen({ onUnlock }: { onUnlock: () => void }) {
  const phone = usePhone();

  return (
    <motion.div
      role="button"
      tabIndex={0}
      onClick={onUnlock}
      onWheel={onUnlock}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onUnlock()}
      drag="y"
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={{ top: 0.6, bottom: 0 }}
      onDragEnd={(_, info) => {
        if (info.offset.y < -90 || info.velocity.y < -500) onUnlock();
      }}
      initial={{ y: 0 }}
      exit={{ y: "-100%" }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="absolute inset-0 z-50 cursor-pointer overflow-hidden bg-ink-900"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,var(--color-ink-500),transparent_42%)] opacity-40" />

      <div className={`absolute inset-x-0 z-10 ${phone ? "top-20" : "top-14"}`}>
        <Clock />
      </div>

      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 [mask-image:linear-gradient(to_bottom,black_70%,transparent)] ${
          phone ? "h-[80%]" : "h-[78%]"
        }`}
      >
        <Image
          src="/me-cutout.png"
          alt=""
          fill
          priority
          sizes="1024px"
          className={`grayscale contrast-125 brightness-90 ${
            phone ? "object-cover object-top" : "object-contain object-bottom"
          }`}
        />
      </div>

      <div className="absolute inset-x-0 bottom-10 z-30 flex flex-col items-center gap-3">
        <div className={phone ? "w-[350px]" : "w-[440px]"}>
          <StatusCard {...profile.status} />
        </div>
        <p className="text-sm text-ink-400">
          {phone ? "Swipe up to unlock" : "Click or scroll to unlock"}
        </p>
        <div className="h-1 w-32 rounded-full bg-ink-300" />
      </div>
    </motion.div>
  );
}
