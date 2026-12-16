import { useState, useEffect } from "react";
import { wedding } from "../data/wedding";
import "./Countdown.css";

// target date tak kitna waqt bacha hai, wo nikalta hai
function getTimeLeft(target) {
  const diff = new Date(target) - new Date(); // milliseconds mein farq
  if (diff <= 0) return null;                 // waqt guzar chuka hai

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor(diff / (1000 * 60 * 60)) % 24,
    minutes: Math.floor(diff / (1000 * 60)) % 60,
    seconds: Math.floor(diff / 1000) % 60,
  };
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(wedding.date));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft(wedding.date));
    }, 1000);

    return () => clearInterval(timer); // component hatne par timer band
  }, []);

  if (!timeLeft) {
    return (
      <section className="countdown">
        <h2 className="script section-title">Nikah Mubarak!</h2>
        <p className="celebrate">🤲 Allah is rishtay ko hamesha khush rakhe 🤍</p>
      </section>
    );
  }

  const units = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <section className="countdown">
      <h2 className="script section-title">Counting the Moments</h2>
      <p className="section-sub">Nikah mein baqi waqt</p>

      <div className="timer">
        {units.map((u) => (
          <div className="time-box" key={u.label}>
            <span className="time-value" key={u.value}>
              {String(u.value).padStart(2, "0")}
            </span>
            <span className="time-label">{u.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}