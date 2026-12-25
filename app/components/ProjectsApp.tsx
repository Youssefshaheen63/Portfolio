import { FaChevronLeft } from "react-icons/fa6";
import { projects } from "@/data/projects";

type Props = { onClose: () => void; onOpenProject: (id: string) => void };

export default function ProjectsApp({ onClose, onOpenProject }: Props) {
  return (
    <div className="absolute inset-0 z-40 overflow-y-auto bg-ink-900 px-10 pb-10 pt-14 text-ink-100">
      <header className="mb-6 flex items-center gap-4">
        <button
          onClick={onClose}
          aria-label="Back"
          className="flex size-10 items-center justify-center rounded-full bg-ink-800 hover:bg-ink-700"
        >
          <FaChevronLeft />
        </button>
        <div>
          <h1 className="text-2xl font-bold">Projects</h1>
          <p className="text-sm text-ink-500">
            {projects.length} projects · tap to open
          </p>
        </div>
      </header>

      <ul className="grid grid-cols-3 gap-4">
        {projects.map((p, i) => (
          <li key={p.id}>
            <button
              onClick={() => onOpenProject(p.id)}
              className="flex h-full min-h-[240px] w-full flex-col rounded-2xl bg-ink-800 p-5 text-left transition hover:bg-ink-700"
            >
              <span className="text-5xl font-bold text-ink-600">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="mt-3 text-lg font-semibold">{p.name}</span>
              <span className="mt-2 line-clamp-3 text-sm text-ink-300">
                {p.description}
              </span>
              <span className="mt-auto flex flex-wrap gap-1.5 pt-4">
                {p.stack.slice(0, 3).map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-ink-900 px-2.5 py-0.5 text-[11px]"
                  >
                    {t}
                  </span>
                ))}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
