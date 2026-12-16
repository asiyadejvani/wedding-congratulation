import { wedding } from "../data/wedding";
import Sparkles from "./Sparkles";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg" aria-hidden="true" />
      <Sparkles />

      <div className="arch">
        <svg className="arch-svg" viewBox="0 0 300 440" aria-hidden="true">
          <path
            className="outer"
            pathLength="1"
            d="M10 440 V190 C10 110 90 70 150 10 C210 70 290 110 290 190 V440"
          />
          <path
            className="inner"
            pathLength="1"
            d="M24 440 V196 C24 124 98 86 150 32 C202 86 276 124 276 196 V440"
          />
        </svg>

        <div className="arch-content">
          <p className="arabic bismillah fade-up" style={{ "--d": "0.6s" }}>
            بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
          </p>

          <p className="hero-eyebrow fade-up" style={{ "--d": "1s" }}>
            Heartiest Congratulations
          </p>

          <h1 className="hero-names">
            <span className="script name" style={{ "--d": "1.4s" }}>{wedding.bride}</span>
            <span className="script amp fade-up" style={{ "--d": "1.8s" }}>&amp;</span>
            <span className="script name" style={{ "--d": "2.1s" }}>{wedding.groom}</span>
          </h1>

          <div className="ornament fade-up" style={{ "--d": "2.5s" }}>❖</div>

          <p className="arabic hero-verse fade-up" lang="ar" dir="rtl" style={{ "--d": "2.8s" }}>
            وَخَلَقْنَاكُمْ أَزْوَاجًا
          </p>
          <p className="hero-line fade-up" style={{ "--d": "3.1s" }}>
            “And We created you in pairs”
            <span>Surah An-Naba · 78:8</span>
          </p>
        </div>
      </div>

      <a href="#dua" className="scroll-down" aria-label="Scroll down">⌄</a>
    </section>
  );
}
