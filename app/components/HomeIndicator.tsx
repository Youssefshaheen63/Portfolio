"use client";

import { motion } from "motion/react";

export default function HomeIndicator({ onClose }: { onClose?: () => void }) {
  if (!onClose) {
    return (
      <div className="pointer-events-none absolute inset-x-0 bottom-2 flex justify-center">
        <span className="h-[5px] w-[170px] rounded-full bg-ink-100/80" />
      </div>
    );
  }

  return (
    <motion.button
      aria-label="Close app"
      onClick={onClose}
      drag="y"
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={0.5}
      onDragEnd={(_, info) => {
        if (info.offset.y < -60) onClose();
      }}
      className="absolute inset-x-0 bottom-0 z-30 mx-auto flex h-8 w-56 cursor-pointer items-end justify-center pb-2"
    >
      <span className="h-[5px] w-[170px] rounded-full bg-ink-100/80" />
    </motion.button>
  );
}
