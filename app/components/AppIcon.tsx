import type { IconType } from "react-icons";

type Props = {
  name: string;
  Glyph: IconType;
  glyphClass: string;
  tile: string;
  onClick?: () => void;
  href?: string;
  download?: boolean;
};

export default function AppIcon({
  name,
  Glyph,
  glyphClass,
  tile,
  onClick,
  href,
  download,
}: Props) {
  const className = "group flex flex-col items-center gap-2";

  const content = (
    <>
      <span
        className={`flex size-[76px] items-center justify-center rounded-[22.5%] bg-linear-to-b shadow-[inset_0_1px_0_rgb(255_255_255/0.3),0_6px_14px_rgb(0_0_0/0.45)] ring-1 ring-white/10 transition-transform group-hover:scale-110 group-active:scale-95 ${tile}`}
      >
        <Glyph className={glyphClass} />
      </span>
      <span className="text-[13px] text-ink-300">{name}</span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        download={download}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel="noreferrer"
        className={className}
      >
        {content}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={className}>
      {content}
    </button>
  );
}
