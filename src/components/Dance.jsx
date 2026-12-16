import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "./Reveal";
import LoopVideo from "./LoopVideo";
import "./Dance.css";

gsap.registerPlugin(ScrollTrigger);

// hawa mein upar uthte music notes
const NOTES = ["♪", "♫", "♬", "♩", "♪", "♫", "♬", "♪"];

export default function Dance() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ".dance-stage", start: "top 75%" },
      });

      tl
        // gol frame ghoomta hua chhote se bada hota hai
        .from(".dance-frame", {
          scale: 0.3,
          rotate: -25,
          opacity: 0,
          duration: 1.4,
          ease: "expo.out",
        })
        // rings baari baari phail kar aate hain
        .from(".dance-ring", {
          scale: 0.6,
          opacity: 0,
          stagger: 0.2,
          duration: 1.2,
          ease: "power3.out",
        }, "<0.3")
        .from(".dance-quote", { y: 30, opacity: 0, duration: 1, ease: "power3.out" }, "<0.4");
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="dance" ref={root}>
      <Reveal className="section-head">
        <p className="section-eyebrow">And So It Begins</p>
        <h2 className="script section-title">A Dance of Forever</h2>
        <div className="ornament">❖</div>
      </Reveal>

      <div className="dance-stage">
        <span className="dance-ring" aria-hidden="true" />
        <span className="dance-ring two" aria-hidden="true" />

        <div className="dance-frame">
          <LoopVideo src="/videos/dance.mp4" poster="/images/dance-poster.jpg" />
        </div>

        <div className="notes" aria-hidden="true">
          {NOTES.map((n, i) => (
            <span key={i} style={{ "--i": i }}>{n}</span>
          ))}
        </div>
      </div>

      <p className="dance-quote">
        Two hearts, one rhythm — may every step of your journey
        move in perfect harmony.
      </p>
    </section>
  );
}
