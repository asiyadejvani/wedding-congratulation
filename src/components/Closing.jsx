import { wedding } from "../data/wedding";
import Reveal from "./Reveal";
import Sparkles from "./Sparkles";
import LoopVideo from "./LoopVideo";
import "./Closing.css";

export default function Closing() {
  return (
    <section className="closing">
      <LoopVideo className="closing-bg" src="/videos/closing.mp4" poster="/images/closing-poster.jpg" />
      <Sparkles />

      <Reveal className="closing-inner zoom">
        <p className="section-eyebrow">With Love &amp; Duas</p>
        <h2 className="script closing-title">Mubarak Ho!</h2>
        <div className="ornament">❖</div>

        <p className="closing-text">
          Wishing <strong>{wedding.bride}</strong> &amp; <strong>{wedding.groom}</strong> a
          lifetime of love, barakah and happiness. May every day of your journey
          be filled with sukoon and smiles.
        </p>

        <p className="urdu closing-urdu" lang="ur" dir="rtl">
          اللہ آپ دونوں کی جوڑی سلامت رکھے
        </p>

        <p className="closing-from">— From your loved ones —</p>
      </Reveal>

      <footer className="footer">
        <span className="script">{wedding.bride.split(" ").pop()} &amp; {wedding.groom.split(" ").pop()}</span>
        <span className="footer-dot">❦</span>
        <span>
          Made by{" "}
          <a
            className="credit"
            href={wedding.madeBy.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            {wedding.madeBy.name}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" />
            </svg>
          </a>
        </span>
      </footer>
    </section>
  );
}
