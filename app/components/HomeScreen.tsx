"use client";

import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { profile } from "@/data/profile";
import { apps } from "@/data/apps";
import AppIcon from "./AppIcon";
import Dock from "./Dock";
import GalleryApp from "./GalleryApp";
import HomeIndicator from "./HomeIndicator";
import NotesApp from "./NotesApp";
import { usePhone } from "./PhoneContext";
import ResumeApp from "./ResumeApp";
import SkillsApp from "./SkillsApp";
import StatusCard from "./StatusCard";
import ArtWidget from "./widgets/ArtWidget";
import MusicWidget from "./widgets/MusicWidget";
import NotesWidget from "./widgets/NotesWidget";

export default function HomeScreen() {
  const phone = usePhone();
  const [openId, setOpenId] = useState<string | null>(null);
  const close = () => setOpenId(null);

  const icons = apps.map((app) => {
    const { action } = app;
    const shared = {
      name: app.name,
      Glyph: app.Glyph,
      glyphClass: app.glyphClass,
      tile: app.tile,
    };

    if (action.type === "link") {
      return (
        <AppIcon
          key={app.id}
          {...shared}
          href={action.href}
          download={action.download}
        />
      );
    }
    return (
      <AppIcon key={app.id} {...shared} onClick={() => setOpenId(action.id)} />
    );
  });

  return (
    <>
      {phone ? (
        <div className="absolute inset-0 flex flex-col gap-4 overflow-y-auto px-5 pb-40 pt-14">
          <StatusCard {...profile.status} image={profile.avatar} />
          <div className="grid grid-cols-2 gap-4">
            <NotesWidget onOpen={() => setOpenId("notes")} />
            <MusicWidget />
          </div>
          <div className="grid grid-cols-4 gap-y-5 py-2">{icons}</div>
          <ArtWidget wide onOpen={() => setOpenId("gallery")} />
        </div>
      ) : (
        <div className="absolute inset-0 grid grid-cols-[340px_200px_1fr] gap-6 px-10 pb-32 pt-16">
          <div className="flex min-h-0 flex-col gap-4">
            <StatusCard {...profile.status} image={profile.avatar} />
            <NotesWidget onOpen={() => setOpenId("notes")} />
          </div>

          <div className="flex min-h-0 flex-col gap-4">
            <MusicWidget />
            <ArtWidget onOpen={() => setOpenId("gallery")} />
          </div>

          <div className="grid grid-cols-3 content-start gap-y-6 pl-2">
            {icons}
          </div>
        </div>
      )}

      <div className="absolute inset-x-0 bottom-6 flex justify-center">
        <Dock />
      </div>
      <HomeIndicator />

      <AnimatePresence>
        {openId === "notes" && (
          <NotesApp
            key="notes"
            onClose={close}
            onOpenGallery={() => setOpenId("gallery")}
          />
        )}
        {openId === "gallery" && <GalleryApp key="gallery" onClose={close} />}
        {openId === "skills" && <SkillsApp key="skills" onClose={close} />}
        {openId === "resume" && <ResumeApp key="resume" onClose={close} />}
      </AnimatePresence>
    </>
  );
}
