import type { IconType } from "react-icons";
import { IoDocumentText, IoStatsChart } from "react-icons/io5";
import PhotosGlyph from "@/components/PhotosGlyph";

export type HomeApp = {
  id: string;
  name: string;
  Glyph: IconType;
  glyphClass: string;
  tile: string;
  action:
    | { type: "open"; id: string }
    | { type: "link"; href: string; download?: boolean };
};

export const apps: HomeApp[] = [
  {
    id: "skills",
    name: "Skills",
    Glyph: IoStatsChart,
    glyphClass: "size-10 text-ink-100",
    tile: "from-ink-600 to-ink-900",
    action: { type: "open", id: "skills" },
  },
  {
    id: "gallery",
    name: "Gallery",
    Glyph: PhotosGlyph,
    glyphClass: "size-[58px]",
    tile: "from-ink-100 to-ink-300",
    action: { type: "open", id: "gallery" },
  },
  {
    id: "resume",
    name: "Resume",
    Glyph: IoDocumentText,
    glyphClass: "size-10 text-ink-100",
    tile: "from-ink-500 to-ink-800",
    action: { type: "open", id: "resume" },
  },
];
