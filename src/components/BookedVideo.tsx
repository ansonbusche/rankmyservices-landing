"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";

// 9:16 video with a big tap-to-play button. Starting playback from a tap means it plays with
// sound on phones (browsers only block autoplay *with* sound). After that, native controls take over.
export function BookedVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const start = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = false;
    v.play().catch(() => {});
    setStarted(true);
  };

  return (
    <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[28px] border border-white/10 bg-black shadow-[0_30px_80px_rgba(0,0,0,0.55),0_0_60px_rgba(255,75,46,0.18)]">
      <video
        ref={ref}
        src={src}
        poster={poster}
        controls={started}
        playsInline
        preload="metadata"
        className="absolute inset-0 size-full object-cover"
        onPlay={() => setStarted(true)}
      />
      {!started && (
        <button
          type="button"
          onClick={start}
          aria-label="Play video with sound"
          className="group absolute inset-0 flex flex-col items-center justify-end bg-gradient-to-t from-black/70 via-black/10 to-transparent pb-10"
        >
          <span className="flex size-20 items-center justify-center rounded-full bg-signal text-white shadow-[0_10px_40px_rgba(255,75,46,0.55)] transition-transform group-hover:scale-105 group-active:scale-95">
            <Play className="ml-1 size-9" fill="currentColor" aria-hidden />
          </span>
          <span className="mt-4 text-[0.95rem] font-semibold text-white">Tap to play &middot; 1:44</span>
        </button>
      )}
    </div>
  );
}
