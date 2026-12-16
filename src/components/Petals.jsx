import "./Petals.css";

const COLORS = ["#8b1e2d", "#a52a3a", "#6e1423", "#c9a55c"];

// pattiyon ki random settings component ke bahar ek hi dafa banti hain
function createPetals(count) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    size: 10 + Math.random() * 14,
    fallTime: 10 + Math.random() * 9,
    delay: -Math.random() * 19,
    swayTime: 2 + Math.random() * 3,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    opacity: 0.45 + Math.random() * 0.45,
  }));
}

const petals = createPetals(22);

export default function Petals() {
  return (
    <div className="petals" aria-hidden="true">
      {petals.map((p) => (
        <span
          key={p.id}
          className="petal-fall"
          style={{
            left: `${p.left}%`,
            animationDuration: `${p.fallTime}s`,
            animationDelay: `${p.delay}s`,
          }}
        >
          <span
            className="petal"
            style={{
              width: p.size,
              height: p.size,
              background: p.color,
              opacity: p.opacity,
              animationDuration: `${p.swayTime}s`,
            }}
          />
        </span>
      ))}
    </div>
  );
}
