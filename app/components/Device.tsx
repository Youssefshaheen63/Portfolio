"use client";

import { useEffect, useState } from "react";
import { PhoneProvider } from "./PhoneContext";

const DESKTOP_W = 1024;
const DESKTOP_H = 768;
const PHONE_W = 390;
const BORDER = 12;

type Layout = {
  phone: boolean;
  w: number;
  h: number;
  scale: number;
  frameW: number;
  frameH: number;
};

function measure(): Layout {
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  if (vw < 768) {
    const scale = vw / PHONE_W;
    return {
      phone: true,
      w: PHONE_W,
      h: vh / scale,
      scale,
      frameW: vw,
      frameH: vh,
    };
  }

  const frameW = Math.min(vw * 0.92, vh * 0.9 * (4 / 3));
  const scale = (frameW - BORDER * 2) / DESKTOP_W;
  return {
    phone: false,
    w: DESKTOP_W,
    h: DESKTOP_H,
    scale,
    frameW,
    frameH: DESKTOP_H * scale + BORDER * 2,
  };
}

export default function Device({ children }: { children: React.ReactNode }) {
  const [layout, setLayout] = useState<Layout | null>(null);

  useEffect(() => {
    const update = () => setLayout(measure());
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  if (!layout) return null;
  const { phone, w, h, scale, frameW, frameH } = layout;

  return (
    <div
      className={
        phone
          ? "fixed inset-0 overflow-hidden bg-ink-900"
          : "relative overflow-hidden rounded-[2.5rem] border-12 border-ink-700 bg-ink-900"
      }
      style={phone ? undefined : { width: frameW, height: frameH }}
    >
      <div
        className="absolute left-0 top-0"
        style={{
          width: w,
          height: h,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
      >
        <PhoneProvider value={phone}>{children}</PhoneProvider>
      </div>
    </div>
  );
}
