"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Volume2 } from "lucide-react";

// Hero explainer.
//
// Preferred state is muted autoplay on loop, with a prompt to turn sound on.
// But autoplay is not guaranteed: mobile user agents, Android Data Saver and
// iOS Low Power Mode all refuse it even when muted, and prefers-reduced-motion
// is a reason not to move on our own. Verified refused under a mobile UA.
//
// So we ASK to play and react to the answer rather than assuming. If playback
// is refused we fall back to a proper play button — a frozen frame offering
// only "Tap for sound" would be misleading, since nothing is playing.
export function VideoPanel() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      return;
    }
    // Start the 14 MB explainer only after the page itself has finished
    // loading, so it never competes with the headline, fonts and scripts.
    // Until then the poster frame is shown.
    let cancelled = false;
    const start = () => {
      if (cancelled) return;
      video.preload = "auto";
      void video.play().catch(() => {
        // Autoplay refused — the play button below takes over.
      });
    };
    const idle = () =>
      "requestIdleCallback" in window
        ? window.requestIdleCallback(start, { timeout: 2500 })
        : setTimeout(start, 1200);
    if (document.readyState === "complete") idle();
    else window.addEventListener("load", idle, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", idle);
    };
  }, []);

  // Tapping the fallback button is a user gesture, so sound is allowed.
  function playWithSound() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    void video.play();
  }

  function unmute() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    if (video.paused) void video.play();
  }

  return (
    <div className="glow-frame relative aspect-video overflow-hidden rounded-2xl bg-night-soft shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8),0_0_90px_-30px_rgba(255,75,46,0.55)]">
      <video
        ref={videoRef}
        className="size-full"
        aria-label="Rank My Services overview video, 2 minutes 3 seconds"
        src="/video/rms-hero.mp4"
        poster="/video/rms-hero-poster.jpg"
        muted
        loop
        playsInline
        controls
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
      />

      {!playing && (
        <button
          type="button"
          onClick={playWithSound}
          className="group absolute inset-0 flex items-center justify-center bg-night/25 transition-colors hover:bg-night/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
        >
          <span
            aria-hidden
            className="absolute size-16 animate-ping rounded-full bg-signal opacity-40"
          />
          <span className="relative flex size-16 items-center justify-center rounded-full bg-signal-dim text-white shadow-[0_10px_30px_-10px_rgba(255,75,46,0.7)] transition-transform group-hover:scale-105">
            <Play className="ml-1 size-5" fill="currentColor" strokeWidth={0} />
          </span>
          <span className="absolute inset-x-4 bottom-3.5 flex items-center justify-between font-mono text-[0.66rem] tracking-[0.08em] text-cream-on-dark-soft">
            <span>
              <span className="sr-only">Play with sound: </span>WATCH THE OVERVIEW
            </span>
            <span className="font-semibold text-cream-on-dark">2:03</span>
          </span>
        </button>
      )}

      {playing && muted && (
        <button
          type="button"
          onClick={unmute}
          aria-label="Tap for sound: unmute the explainer"
          className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-signal-dim px-4 py-2.5 font-display text-[0.82rem] font-bold tracking-tight text-white shadow-[0_10px_30px_-10px_rgba(255,75,46,0.7)] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <Volume2 className="size-4" />
          Tap for sound
        </button>
      )}
    </div>
  );
}
