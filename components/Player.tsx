"use client";

import { createContext, useContext, useMemo, useRef, useState } from "react";
import { ActionButton } from "./Buttons";

export type PlayerTrack = {
  title: string;
  releaseTitle: string;
  releaseSlug: string;
  url: string;
  priceZAR: number;
};

type PlayerContextValue = {
  playTrack: (track: PlayerTrack, queue?: PlayerTrack[]) => void;
};

const PlayerContext = createContext<PlayerContextValue | null>(null);

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [current, setCurrent] = useState<PlayerTrack | null>(null);
  const [queue, setQueue] = useState<PlayerTrack[]>([]);
  const [playing, setPlaying] = useState(false);

  const value = useMemo<PlayerContextValue>(() => ({
    playTrack(track, nextQueue = [track]) {
      setCurrent(track);
      setQueue(nextQueue);
      requestAnimationFrame(() => {
        if (audioRef.current) {
          audioRef.current.src = track.url;
          audioRef.current.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
        }
      });
    }
  }), []);

  function move(direction: 1 | -1) {
    if (!current || queue.length < 2) return;
    const index = queue.findIndex((item) => item.title === current.title && item.releaseSlug === current.releaseSlug);
    const next = queue[(index + direction + queue.length) % queue.length];
    value.playTrack(next, queue);
  }

  return (
    <PlayerContext.Provider value={value}>
      {children}
      <audio ref={audioRef} onEnded={() => setPlaying(false)} />
      {current ? (
        <aside aria-label="Music preview player" className="fixed inset-x-3 bottom-3 z-50 border border-offwhite/30 bg-deep text-offwhite shadow-2xl md:inset-x-6">
          <div className="grid gap-4 px-4 py-4 sm:grid-cols-[1fr_auto] sm:items-center lg:grid-cols-[1fr_auto_1fr] lg:px-6">
            <div className="min-w-0">
              <p className="meta text-silver">Now previewing / {current.releaseTitle}</p>
              <p className="mt-1 truncate font-serif text-2xl leading-none">{current.title}</p>
            </div>
            <div className="flex items-center justify-center gap-1">
              <button className="meta min-h-11 px-3 transition-colors hover:text-silver" onClick={() => move(-1)} aria-label="Previous track">← Prev</button>
              <button
                className="meta min-h-12 min-w-24 border border-offwhite px-5 transition-colors hover:bg-offwhite hover:text-deep"
                onClick={() => {
                  if (!audioRef.current) return;
                  if (playing) {
                    audioRef.current.pause();
                    setPlaying(false);
                  } else {
                    audioRef.current.play().then(() => setPlaying(true));
                  }
                }}
              >
                {playing ? "Pause" : "Play"}
              </button>
              <button className="meta min-h-11 px-3 transition-colors hover:text-silver" onClick={() => move(1)} aria-label="Next track">Next →</button>
            </div>
            <div className="hidden items-center justify-end gap-3 lg:flex">
              <div className="flex h-7 w-28 items-center justify-center gap-[3px] overflow-hidden border-x hairline-inverse" aria-hidden="true">
                {[45, 75, 35, 90, 55, 65, 30, 80, 50, 70, 40, 85].map((height, index) => (
                  <span key={index} className="w-px animate-pulse bg-offwhite" style={{ height: `${height}%`, animationDelay: `${index * 70}ms` }} />
                ))}
              </div>
              <ActionButton onClick={() => (window.location.href = `/music/${current.releaseSlug}`)}>Buy</ActionButton>
              <button className="meta min-h-11 px-2 text-silver transition-colors hover:text-offwhite" onClick={() => setCurrent(null)} aria-label="Close music player">Close</button>
            </div>
          </div>
        </aside>
      ) : null}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const context = useContext(PlayerContext);
  if (!context) throw new Error("usePlayer must be used inside PlayerProvider");
  return context;
}
