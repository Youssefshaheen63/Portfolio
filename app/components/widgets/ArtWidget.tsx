import Image from "next/image";
import { artworks } from "@/data/artworks";

export default function ArtWidget({
  onOpen,
  wide = false,
}: {
  onOpen: () => void;
  wide?: boolean;
}) {
  const art = artworks[0];
  if (!art) return null;

  return (
    <button
      onClick={onOpen}
      aria-label="Open gallery"
      className={`group relative block w-full overflow-hidden rounded-2xl bg-ink-800 ${wide ? "aspect-[2/1]" : "aspect-square"}`}
    >
      <Image
        src={art.src}
        alt={art.title}
        fill
        sizes="200px"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink-900/90 to-transparent p-3 text-left">
        <span className="block text-[11px] font-semibold text-ink-400">
          Latest drawing
        </span>
        <span className="block truncate text-sm font-semibold text-ink-100">
          {art.title}
        </span>
      </span>
    </button>
  );
}
