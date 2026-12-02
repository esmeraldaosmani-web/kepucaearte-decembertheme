import "./Snowfall.css";

const snowflakes = Array.from({ length: 35 }, (_, i) => ({
  id: i,
  left: `${(i * 37) % 100}%`,
  delay: `${-(i % 12)}s`,
  duration: `${8 + (i % 8)}s`,
  size: `${10 + (i % 10)}px`,
  opacity: 0.4 + (i % 6) * 0.1,
}));

export default function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {snowflakes.map((flake) => (
        <span
          key={flake.id}
          className="snowflake"
          style={{
            left: flake.left,
            animationDelay: flake.delay,
            animationDuration: flake.duration,
            fontSize: flake.size,
            opacity: flake.opacity,
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}