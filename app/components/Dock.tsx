"use client";

import { usePhone } from "./PhoneContext";

import { FaGithub, FaLinkedinIn, FaEnvelope, FaPhone } from "react-icons/fa6";
import { profile } from "@/data/profile";
const links = [
  { label: "GitHub", href: profile.github, Icon: FaGithub },
  { label: "LinkedIn", href: profile.linkedin, Icon: FaLinkedinIn },
  { label: "Email", href: `mailto:${profile.email}`, Icon: FaEnvelope },
  { label: "Phone", href: `tel:${profile.phone}`, Icon: FaPhone },
];

export default function Dock() {
  const phone = usePhone();
  return (
    <nav
      className={`flex rounded-[28px] border border-ink-700 bg-ink-800/60 backdrop-blur ${phone ? "gap-3 p-2.5" : "gap-4 p-3"}`}
    >
      {links.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel="noreferrer"
          className={`flex items-center justify-center rounded-2xl bg-ink-900 text-ink-100 transition-transform hover:-translate-y-1 hover:scale-110 ${phone ? "size-14 text-2xl" : "size-16 text-3xl"}`}
        >
          <Icon />
        </a>
      ))}
    </nav>
  );
}
