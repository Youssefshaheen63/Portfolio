import { profile } from "@/data/profile";

export default function SkillsWidget() {
  return (
    <section className="rounded-2xl bg-ink-800/70 p-4 backdrop-blur">
      <p className="mb-3 text-xs font-semibold text-ink-500">⚡ Skills</p>
      <ul className="flex flex-wrap gap-1.5">
        {profile.skills.main.map((s) => (
          <li
            key={s}
            className="rounded-full bg-ink-100 px-2.5 py-0.5 text-[11px] font-medium text-ink-900"
          >
            {s}
          </li>
        ))}
      </ul>
    </section>
  );
}
