import "./Sparkles.css";

// chamakte hue gold zarre (dust). Values ek hi dafa banti hain.
function createSparkles(count) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    size: 2 + Math.random() * 3,
    duration: 2 + Math.random() * 4,
    delay: -Math.random() * 6,
  }));
}

const sparkles = createSparkles(45);

export default function Sparkles() {
  return (
    <div className="sparkles" aria-hidden="true">
      {sparkles.map((s) => (
        <span
          key={s.id}
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
