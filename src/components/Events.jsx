import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { wedding } from "../data/wedding";
import Reveal from "./Reveal";
import LoopVideo from "./LoopVideo";
import { play } from "../music";
import "./Events.css";

gsap.registerPlugin(ScrollTrigger);

export default function Events() {
  const root = useRef(null);

  useLayoutEffect(() => {
    // gsap.context: component hatne par saari animations khud saaf ho jati hain
    const ctx = gsap.context(() => {
      // music: events section se bahar nikalte hi wapas halka piano
      ScrollTrigger.create({
        trigger: ".event-list",
        start: "top center",
        end: "bottom center",
        onLeave: () => play("piano"),
        onLeaveBack: () => play("piano"),
      });

      gsap.utils.toArray(".event").forEach((ev) => {
        // music: event screen ke beech mein aaye to us ka gaana
        ScrollTrigger.create({
          trigger: ev,
          start: "top center",
          end: "bottom center",
          onEnter: () => play(ev.dataset.key),
          onEnterBack: () => play(ev.dataset.key),
        });

        const flipped = ev.classList.contains("flipped");
        const frame = ev.querySelector(".frame");
        const win = ev.querySelector(".frame-window");
        const media = ev.querySelector(".frame-media");

        const tl = gsap.timeline({
          scrollTrigger: { trigger: ev, start: "top 75%" },
        });

        tl
          // 1. gold frame upar uthta hua aata hai
          .from(frame, { y: 60, opacity: 0, duration: 1, ease: "power3.out" })
          // 2. andar tasveer neeche se upar "khulti" hai (parda uthne jaisa)
          .from(win, {
            clipPath: "inset(100% 0% 0% 0% round 999px 999px 6px 6px)",
            duration: 1.4,
            ease: "power4.inOut",
          }, "<0.3")
          // 3. tasveer/video andar se zoom-out hoti hai
          .from(media, { scale: 1.4, duration: 1.8, ease: "power3.out" }, "<0.15")
          // 4. peeche wala gold outline side se aata hai
          .from(ev.querySelector(".outline"), {
            x: flipped ? -40 : 40,
            opacity: 0,
            duration: 1,
            ease: "power2.out",
          }, "<0.4")
          // 5. number badge ghoom kar aata hai
          .from(ev.querySelector(".badge"), {
            scale: 0,
            rotate: -180,
            duration: 0.8,
            ease: "back.out(2)",
          }, "<0.2")
          // 6. text ki har line baari baari upar aati hai
          .from(ev.querySelectorAll(".event-text > *"), {
            y: 40,
            opacity: 0,
            stagger: 0.12,
            duration: 0.8,
            ease: "power3.out",
          }, "<");

        // scroll karte waqt tasveer frame ke andar halki si hilti hai (parallax)
        gsap.to(media, {
          yPercent: -8,
          ease: "none",
          scrollTrigger: { trigger: ev, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="events" ref={root}>
      <Reveal className="section-head">
        <p className="section-eyebrow">Every Ritual, A Memory</p>
        <h2 className="script section-title">The Celebrations</h2>
        <div className="ornament">❖</div>
      </Reveal>

      <div className="event-list">
        {wedding.events.map((ev, i) => {
          const number = String(i + 1).padStart(2, "0");
          const flipped = i % 2 === 1;

          return (
            <article className={`event ${flipped ? "flipped" : ""}`} key={ev.key} data-key={ev.key}>
              <div className="event-media">
                <span className="outline" aria-hidden="true" />
                <div className="frame">
                  <div className="frame-window">
                    {ev.video ? (
                      <LoopVideo className="frame-media" src={ev.video} poster={ev.image} />
                    ) : (
                      <img className="frame-media" src={ev.image} alt={`${ev.title} celebration`} />
                    )}
                  </div>
                </div>
                <span className="badge">{number}</span>
              </div>

              <div className="event-text">
                <span className="event-number" aria-hidden="true">{number}</span>
                <p className="urdu event-urdu" lang="ur" dir="rtl">{ev.urdu}</p>
                <h3 className="event-title">{ev.title}</h3>
                <p className="script event-tagline">{ev.tagline}</p>
                <p className="event-desc">{ev.text}</p>
                <span className="event-line" aria-hidden="true" />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
