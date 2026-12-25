const petals = [
  "#212529",
  "#343a40",
  "#495057",
  "#6c757d",
  "#adb5bd",
  "#6c757d",
  "#495057",
  "#343a40",
];

export default function PhotosGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      {petals.map((color, i) => (
        <ellipse
          key={i}
          cx="50"
          cy="27"
          rx="13"
          ry="23"
          fill={color}
          opacity="0.75"
          transform={`rotate(${i * 45} 50 50)`}
          style={{ mixBlendMode: "multiply" }}
        />
      ))}
    </svg>
  );
}
