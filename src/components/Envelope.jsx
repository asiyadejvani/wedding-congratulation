import { useState } from "react";
import { wedding } from "../data/wedding";
import Sparkles from "./Sparkles";
import { startMusic } from "../music";
import "./Envelope.css";

// Pinterest wala idea: ivory "gatefold" card, beech mein motiyon ki patti aur wax seal.
// Click par seal toot-ti hai aur dono darwaze khul jate hain.
export default function Envelope({ onOpen }) {
  const [opening, setOpening] = useState(false);

  const handleClick = () => {
    if (opening) return;
    setOpening(true);
    startMusic(); // click ke saath hi piano shuru
    setTimeout(onOpen, 2400);
  };

  return (
    <div className={`envelope-screen ${opening ? "fade-out" : ""}`}>
      <Sparkles />

      <div className="env-head">
        <p className="env-eyebrow">A special message for you</p>
        <p className="script env-names">
          {wedding.bride} <span>&amp;</span> {wedding.groom}
        </p>
      </div>

      <div
        className={`gatefold ${opening ? "open" : ""}`}
        onClick={handleClick}
        role="button"
        tabIndex={0}
        aria-label="Open the invitation"
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleClick()}
      >
        {/* andar ka hissa jo darwaze khulne par nazar aata hai */}
        <div className="gf-inside">
          <span className="gf-glow" />
          <span className="script gf-text">Mubarak Ho</span>
        </div>

        <div className="gf-door left">
          <span className="gf-pearls" />
        </div>
        <div className="gf-door right">
          <span className="gf-pearls" />
        </div>

        <div className="wax-seal">
          <span className="script">Z&amp;K</span>
        </div>
      </div>

      <p className="tap">Tap the seal to open</p>
    </div>
  );
}
