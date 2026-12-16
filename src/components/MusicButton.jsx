import { useEffect, useState } from "react";
import { toggleMute, isMuted, onChange } from "../music";
import "./MusicButton.css";

// neeche kone mein gol button: music band/chalu, aur chalte gaane ke saath naachti hui lakeerein
export default function MusicButton() {
  const [muted, setMuted] = useState(isMuted());

  useEffect(() => onChange((s) => setMuted(s.muted)), []);

  return (
    <button
      className={`music-btn ${muted ? "is-muted" : ""}`}
      onClick={() => setMuted(toggleMute())}
      aria-label={muted ? "Music chalayein" : "Music band karein"}
      title={muted ? "Music on" : "Music off"}
    >
      <span className="bars" aria-hidden="true">
        <i /><i /><i /><i />
      </span>
    </button>
  );
}
