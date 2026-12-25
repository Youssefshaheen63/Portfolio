"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { FaChevronLeft } from "react-icons/fa6";
import { levelLabels, skillGroups } from "@/data/skills";
import AppShell from "./AppShell";
import { usePhone } from "./PhoneContext";

const SIZE = 380;
const C = SIZE / 2;
const GAUGE = 2 * Math.PI * 18;

const ringRadius = (level: number) => 64 + (5 - level) * 26;
const average = (skills: { level: number }[]) =>
  skills.reduce((sum, s) => sum + s.level, 0) / skills.length;

export default function SkillsApp({ onClose }: { onClose: () => void }) {
  const [activeId, setActiveId] = useState(skillGroups[0].id);
  const [hover, setHover] = useState<string | null>(null);

  const group = skillGroups.find((g) => g.id === activeId) ?? skillGroups[0];
  const skills = [...group.skills].sort((a, b) => b.level - a.level);
  const shown = skills.find((s) => s.name === hover);

  function pick(id: string) {
    setActiveId(id);
    setHover(null);
  }

  const phone = usePhone();
  return (
    <AppShell onClose={onClose}>
      <header className="mb-5 flex items-center gap-4">
        <button
          onClick={onClose}
          aria-label="Back"
          className="flex size-10 items-center justify-center rounded-full bg-ink-800 hover:bg-ink-700"
        >
          <FaChevronLeft />
        </button>
        <div>
          <h1 className="text-2xl font-bold">Skills</h1>
        </div>
      </header>

      <div className={`grid gap-3 ${phone ? "grid-cols-2" : "grid-cols-5"}`}>
        {skillGroups.map((g) => {
          const avg = average(g.skills);
          const active = g.id === activeId;
          return (
            <button
              key={g.id}
              onClick={() => pick(g.id)}
              className={`flex items-center gap-3 rounded-2xl p-3 text-left transition ${
                active
                  ? "bg-ink-700 ring-1 ring-ink-100"
                  : "bg-ink-800 hover:bg-ink-700"
              }`}
            >
              <span className="relative size-14 shrink-0">
                <svg viewBox="0 0 44 44" className="size-full -rotate-90">
                  <circle
                    cx="22"
                    cy="22"
                    r="18"
                    fill="none"
                    strokeWidth="4"
                    className="stroke-ink-900"
                  />
                  <motion.circle
                    cx="22"
                    cy="22"
                    r="18"
                    fill="none"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray={GAUGE}
                    className="stroke-ink-100"
                    initial={{ strokeDashoffset: GAUGE }}
                    animate={{ strokeDashoffset: GAUGE * (1 - avg / 5) }}
                    transition={{ duration: 0.8 }}
                  />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-sm font-semibold">
                  {avg.toFixed(1)}
                </span>
              </span>
              <span>
                <span className="block text-sm font-semibold">{g.label}</span>
                <span className="block text-xs text-ink-400">
                  {g.skills.length} skills
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div
        className={`mt-6 grid gap-8 ${phone ? "grid-cols-1" : "grid-cols-[380px_1fr]"}`}
      >
        <div>
          <svg
            key={group.id}
            viewBox={`0 0 ${SIZE} ${SIZE}`}
            className="w-full"
            role="img"
            aria-label={`${group.label} skills orbit chart`}
          >
            {[1, 2, 3, 4, 5].map((level) => (
              <circle
                key={level}
                cx={C}
                cy={C}
                r={ringRadius(level)}
                fill="none"
                strokeDasharray="3 5"
                className="stroke-ink-700"
              />
            ))}

            <circle
              cx={C}
              cy={C}
              r={40}
              className="fill-ink-800 stroke-ink-600"
            />
            <text
              x={C}
              y={C - 2}
              textAnchor="middle"
              className="fill-ink-100 text-[12px] font-semibold"
            >
              {shown?.name ?? group.label}
            </text>
            <text
              x={C}
              y={C + 14}
              textAnchor="middle"
              className="fill-ink-400 text-[10px]"
            >
              {shown ? levelLabels[shown.level] : `${skills.length} skills`}
            </text>

            {skills.map((s, i) => {
              const angle = (i / skills.length) * Math.PI * 2 - Math.PI / 2;
              const r = ringRadius(s.level);
              const x = +(C + Math.cos(angle) * r).toFixed(1);
              const y = +(C + Math.sin(angle) * r).toFixed(1);
              const on = hover === s.name;

              return (
                <g
                  key={s.name}
                  transform={`translate(${x} ${y})`}
                  onMouseEnter={() => setHover(s.name)}
                  onMouseLeave={() => setHover(null)}
                  className="cursor-pointer"
                >
                  <motion.g
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{
                      delay: i * 0.04,
                      type: "spring",
                      stiffness: 260,
                      damping: 18,
                    }}
                  >
                    <circle
                      r={16}
                      className={
                        on ? "fill-ink-100" : "fill-ink-800 stroke-ink-600"
                      }
                    />
                    <s.Icon
                      x={-9}
                      y={-9}
                      size={18}
                      className={on ? "text-ink-900" : "text-ink-100"}
                    />
                  </motion.g>
                </g>
              );
            })}
          </svg>
          <p className="text-center text-xs text-ink-500">
            Closer to the center = stronger
          </p>
        </div>

        <ul className="space-y-1">
          {skills.map((s) => (
            <li key={s.name}>
              <button
                onMouseEnter={() => setHover(s.name)}
                onMouseLeave={() => setHover(null)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition ${
                  hover === s.name ? "bg-ink-700" : "hover:bg-ink-800"
                }`}
              >
                <s.Icon className="size-5 shrink-0" />
                <span className="flex-1 text-sm">{s.name}</span>
                <span className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <span
                      key={n}
                      className={`size-2 rounded-full ${n <= s.level ? "bg-ink-100" : "bg-ink-700"}`}
                    />
                  ))}
                </span>
                <span className="w-24 text-right text-xs text-ink-400">
                  {levelLabels[s.level]}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </AppShell>
  );
}
