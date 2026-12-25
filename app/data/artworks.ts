export type Artwork = {
  id: string;
  title: string;
  medium: string;
  year: number;
  src: string;
};

const make = (
  file: string,
  title: string,
  medium: string,
  year: number,
): Artwork => ({
  id: file.split(".")[0],
  title,
  medium,
  year,
  src: `/art/${file}`,
});

export const artworks: Artwork[] = [
  make("05.webp", "Profile study", "Graphite on paper", 2026),
  make("09.jpg", "Eye study", "Ink on paper", 2026),
  make("01.webp", "Untitled", "Graphite on paper", 2026),
  make("02.jpg", "Untitled", "Graphite on paper", 2026),
  make("03.jpg", "Untitled", "Graphite on paper", 2026),
  make("04.jpg", "Untitled", "Graphite on paper", 2026),
  make("06.webp", "Untitled", "Graphite on paper", 2026),
  make("07.jpg", "Untitled", "Graphite on paper", 2026),
  make("08.jpg", "Untitled", "Graphite on paper", 2026),
];
