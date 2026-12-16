// ===== Music manager =====
// Har section ka apna gaana. Jo gaana file maujood na ho, us ki jagah piano chalta rehta hai.
// Gaane badalte waqt awaz aahista se kam/zyada hoti hai (crossfade).

import { wedding } from "./data/wedding";

const BG = "piano";
const MAX_VOLUME = { piano: 0.35, song: 0.6 };
const FADE_MS = 1200;

const tracks = {};      // key -> HTMLAudioElement
const broken = new Set(); // jo files nahi milin
let current = null;
let started = false;
let muted = false;
const listeners = new Set();

function makeTrack(key, src) {
  const audio = new Audio(src);
  audio.loop = true;
  audio.preload = key === BG ? "auto" : "none";
  audio.volume = 0;
  audio.addEventListener("error", () => {
    broken.add(key);
    if (current === key) play(BG); // file nahi mili to piano par wapas
  });
  tracks[key] = audio;
}

makeTrack(BG, "/audio/piano.mp3");
wedding.events.forEach((ev) => ev.song && makeTrack(ev.key, ev.song));

function fade(audio, to, onDone) {
  clearInterval(audio._fade);
  const from = audio.volume;
  const steps = 24;
  let i = 0;
  audio._fade = setInterval(() => {
    i++;
    audio.volume = Math.min(1, Math.max(0, from + ((to - from) * i) / steps));
    if (i >= steps) {
      clearInterval(audio._fade);
      onDone && onDone();
    }
  }, FADE_MS / steps);
}

function targetVolume(key) {
  if (muted) return 0;
  return key === BG ? MAX_VOLUME.piano : MAX_VOLUME.song;
}

// kisi section ka gaana chalao (na mile to piano)
export function play(key) {
  if (!tracks[key] || broken.has(key)) key = BG;
  if (!started || key === current) return;

  const prev = current;
  current = key;

  if (prev) {
    const old = tracks[prev];
    fade(old, 0, () => old.pause());
  }

  const next = tracks[key];
  next.play().catch((err) => {
    // file na mile ya chal na sake to piano par wapas
    if (err.name !== "NotAllowedError" && key !== BG) {
      broken.add(key);
      if (current === key) play(BG);
    }
  });
  fade(next, targetVolume(key));
  emit();
}

// envelope par click hote hi music shuru (browser sirf click ke baad awaz chalane deta hai)
export function startMusic() {
  if (started) return;
  started = true;
  play(BG);
}

export function toggleMute() {
  muted = !muted;
  if (current) fade(tracks[current], targetVolume(current));
  emit();
  return muted;
}

export function isMuted() {
  return muted;
}

export function onChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
function emit() {
  listeners.forEach((fn) => fn({ muted, current }));
}
