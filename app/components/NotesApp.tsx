import { FaChevronLeft } from "react-icons/fa6";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import AppShell from "./AppShell";

type Props = { onClose: () => void; onOpenGallery: () => void };

export default function NotesApp({ onClose, onOpenGallery }: Props) {
  const [heading, ...intro] = profile.about;
  const links = [
    { label: "GitHub", href: profile.github },
    { label: "LinkedIn", href: profile.linkedin },
    { label: "Mail", href: `mailto:${profile.email}` },
    { label: "Call", href: `tel:${profile.phone}` },
  ];

  return (
    <AppShell onClose={onClose}>
      <article className="mx-auto max-w-[620px]">
        <div className="relative flex items-center justify-center">
          <button
            onClick={onClose}
            aria-label="Back"
            className="absolute left-0 flex size-10 items-center justify-center rounded-full bg-ink-800 hover:bg-ink-700"
          >
            <FaChevronLeft />
          </button>
          <p className="text-xs text-ink-500">Updated December 2026</p>
        </div>

        <h1 className="mt-8 text-3xl font-bold">{heading}</h1>
        {intro.map((line) => (
          <p key={line} className="mt-3 text-ink-200">
            {line}
          </p>
        ))}

        <h2 className="mt-10 text-xl font-semibold">Work with me</h2>
        <p className="mt-2 text-ink-200">{profile.workWithMe.intro}</p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-ink-200">
          {profile.workWithMe.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-ink-500">{profile.workWithMe.meta}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="rounded-full bg-ink-800 px-4 py-2 text-sm font-medium hover:bg-ink-700"
            >
              {l.label}
            </a>
          ))}
        </div>

        <h2 className="mt-10 text-xl font-semibold">Education</h2>
        <ul className="mt-3 list-disc space-y-3 pl-5 text-ink-200">
          {profile.education.map((e) => (
            <li key={e.school + e.period}>
              <span className="font-semibold text-ink-100">{e.school}</span>
              <span className="block">{e.detail}</span>
              <span className="block text-sm text-ink-500">
                {e.period}
                {e.note ? ` · ${e.note}` : ""}
              </span>
            </li>
          ))}
        </ul>

        <h2 className="mt-10 text-xl font-semibold">Off the screen</h2>
        <p className="mt-2 text-ink-200">{profile.art}</p>
        <button
          onClick={onOpenGallery}
          className="mt-3 rounded-full bg-ink-800 px-4 py-2 text-sm font-medium hover:bg-ink-700"
        >
          Open the gallery →
        </button>

        <h2 className="mt-10 text-xl font-semibold">What&apos;s shipping</h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-ink-200">
          {projects.map((p) => (
            <li key={p.id}>
              <a
                href={p.github}
                target="_blank"
                rel="noreferrer"
                className="text-ink-100 underline"
              >
                {p.name}
              </a>{" "}
              — {p.description}
            </li>
          ))}
        </ul>
      </article>
    </AppShell>
  );
}
