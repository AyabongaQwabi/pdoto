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
        <aside className="fixed inset-x-0 bottom-0 z-50 border-t border-offwhite bg-deep text-offwhite">
          <div className="mx-auto grid max-w-7xl gap-3 px-4 py-3 md:grid-cols-[1fr_auto_auto] md:items-center md:px-8">
            <div>
              <p className="meta text-silver">Preview Player</p>
              <p className="font-serif text-xl">{current.title}</p>
              <p className="text-sm text-silver">{current.releaseTitle}</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="meta min-h-11 border border-offwhite px-3" onClick={() => move(-1)}>Prev</button>
              <button
                className="meta min-h-11 border border-offwhite px-4"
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
              <button className="meta min-h-11 border border-offwhite px-3" onClick={() => move(1)}>Next</button>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-6 w-28 overflow-hidden border border-offwhite">
                <div className="h-full w-full animate-pulse bg-[repeating-linear-gradient(90deg,#F5F4F0_0_1px,transparent_1px_7px)]" />
              </div>
              <ActionButton onClick={() => (window.location.href = `/music/${current.releaseSlug}`)}>Buy</ActionButton>
              <button className="meta min-h-11 border border-offwhite px-3" onClick={() => setCurrent(null)}>Close</button>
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
