import type { Project } from "@/data/projects";

type Props = {
  project: Project;
  onClose: () => void;
};

export default function AppWindow({ project, onClose }: Props) {
  return (
    <div className="absolute inset-0 flex flex-col gap-4 overflow-y-auto bg-[#212529] p-8 text-[#f8f9fa]">
      <button
        onClick={onClose}
        className="self-start text-[#adb5bd] hover:text-white"
      >
        ← Close
      </button>

      <h2 className="text-3xl font-semibold">{project.name}</h2>
      <p className="max-w-xl text-[#ced4da]">{project.description}</p>

      <ul className="flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <li
            key={tech}
            className="rounded-full bg-[#343a40] px-3 py-1 text-sm"
          >
            {tech}
          </li>
        ))}
      </ul>

      <div className="flex gap-3">
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="rounded-lg bg-[#f8f9fa] px-4 py-2 text-[#212529]"
        >
          View code
        </a>
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-[#495057] px-4 py-2"
          >
            Live demo
          </a>
        )}
      </div>
    </div>
  );
}
