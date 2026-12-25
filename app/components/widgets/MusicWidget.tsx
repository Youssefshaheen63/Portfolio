"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { FaSpotify } from "react-icons/fa6";

type Track = {
  isPlaying: boolean;
  title: string | null;
  artist?: string;
  cover?: string;
  url?: string;
};

export default function MusicWidget() {
  const [track, setTrack] = useState<Track | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch("/api/now-playing");
        const data: Track = await res.json();
        if (!cancelled) setTrack(data);
      } catch {
        // network hiccup: keep showing the previous track
      }
    }

    load();
    const id = setInterval(load, 20_000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  const label = track?.isPlaying ? "Listening to" : "Last played";

  return (
    <section className="rounded-2xl bg-ink-800/70 p-4 text-ink-100 backdrop-blur">
      <p className="flex items-center gap-1.5 text-xs font-semibold text-ink-500">
        <FaSpotify /> {track?.title ? label : "Spotify"}
      </p>

      {!track && <p className="mt-3 text-sm text-ink-500">Loading…</p>}
      {track && !track.title && (
        <p className="mt-3 text-sm text-ink-500">Nothing playing</p>
      )}

      {track?.title && (
        <a
          href={track.url}
          target="_blank"
          rel="noreferrer"
          className="mt-3 block"
        >
          {track.cover && (
            <div className="relative aspect-square w-full overflow-hidden rounded-xl">
              <Image
                src={track.cover}
                alt=""
                fill
                sizes="200px"
                className="object-cover"
              />
            </div>
          )}
          <span className="mt-3 block truncate text-sm font-semibold">
            {track.title}
          </span>
          <span className="block truncate text-xs text-ink-400">
            {track.artist}
          </span>
        </a>
      )}
    </section>
  );
}
