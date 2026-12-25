import Image from "next/image";

type Step = { label: string; done: boolean };

type Props = {
  emoji: string;
  image?: string;
  title: string;
  subtitle: string;
  steps: Step[];
};

export default function StatusCard({
  emoji,
  image,
  title,
  subtitle,
  steps,
}: Props) {
  return (
    <div className="w-full rounded-2xl bg-ink-800/70 px-4 py-3 text-ink-100 backdrop-blur">
      <div className="flex items-center gap-3">
        <span className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-ink-900 text-xl">
          {image ? (
            <Image
              src={image}
              alt=""
              fill
              sizes="48px"
              className="object-cover object-top grayscale"
            />
          ) : (
            emoji
          )}
        </span>
        <div>
          <p className="text-sm font-semibold">{title}</p>
          <p className="flex items-center gap-1.5 text-xs text-ink-300">
            <span className="size-1.5 rounded-full bg-ink-100" />
            {subtitle}
          </p>
        </div>
      </div>

      <div className="relative mt-3">
        <div className="absolute left-[12.5%] right-[12.5%] top-[5px] h-px bg-ink-600" />
        <ol className="relative flex">
          {steps.map((s) => (
            <li
              key={s.label}
              className="flex flex-1 flex-col items-center gap-1 text-[10px] text-ink-400"
            >
              <span
                className={`size-2.5 rounded-full ${
                  s.done ? "bg-ink-100" : "border border-ink-500 bg-ink-900"
                }`}
              />
              {s.label}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
