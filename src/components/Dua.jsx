import Reveal from "./Reveal";
import "./Dua.css";

export default function Dua() {
  return (
    <section className="dua" id="dua">
      <div className="dua-bg" aria-hidden="true" />

      <Reveal className="zoom">
        <div className="dua-card">
          <span className="corner tl" aria-hidden="true" />
          <span className="corner tr" aria-hidden="true" />
          <span className="corner bl" aria-hidden="true" />
          <span className="corner br" aria-hidden="true" />

          <p className="section-eyebrow">A Heartfelt Dua</p>

          <p className="arabic dua-arabic" lang="ar" dir="rtl">
            بَارَكَ ٱللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
          </p>

          <div className="ornament">❖</div>

          <p className="dua-translation">
            “May Allah bless you both, shower His blessings upon you,
            and unite you both in goodness.”
          </p>
        </div>
      </Reveal>
    </section>
  );
}
