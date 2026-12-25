import { NextResponse } from "next/server";

type SpotifyTrack = {
  name: string;
  artists: { name: string }[];
  album: { images: { url: string }[] };
  external_urls: { spotify: string };
};

function shape(track: SpotifyTrack) {
  return {
    title: track.name,
    artist: track.artists.map((a) => a.name).join(", "),
    cover: track.album.images[1]?.url ?? track.album.images[0]?.url,
    url: track.external_urls.spotify,
  };
}

async function getAccessToken() {
  const { SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN } =
    process.env;

  const res = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization:
        "Basic " +
        Buffer.from(`${SPOTIFY_CLIENT_ID}:${SPOTIFY_CLIENT_SECRET}`).toString(
          "base64",
        ),
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: SPOTIFY_REFRESH_TOKEN ?? "",
    }),
    cache: "no-store",
  });

  const data = await res.json();
  return data.access_token as string | undefined;
}

export async function GET() {
  const empty = { isPlaying: false, title: null };

  const token = await getAccessToken();
  if (!token) return NextResponse.json(empty);
  const headers = { Authorization: `Bearer ${token}` };

  const nowRes = await fetch(
    "https://api.spotify.com/v1/me/player/currently-playing",
    {
      headers,
      cache: "no-store",
    },
  );
  if (nowRes.status === 200) {
    const now = await nowRes.json();
    if (now.item && now.currently_playing_type === "track") {
      return NextResponse.json({
        isPlaying: now.is_playing,
        ...shape(now.item),
      });
    }
  }

  const recentRes = await fetch(
    "https://api.spotify.com/v1/me/player/recently-played?limit=1",
    { headers, cache: "no-store" },
  );
  if (recentRes.ok) {
    const recent = await recentRes.json();
    const item = recent.items?.[0]?.track;
    if (item) return NextResponse.json({ isPlaying: false, ...shape(item) });
  }

  return NextResponse.json(empty);
}
