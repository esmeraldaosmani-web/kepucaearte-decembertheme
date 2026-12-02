import "./christmasBanner.css";
export default function ChristmasBanner() {
  return (
    <div className="christmas-banner">
      <div className="christmas-track">
        {Array.from({ length: 4 }).map((_, i) => (
          <span key={i}>
            ❄ MERRY CHRISTMAS ✦ HAPPY HOLIDAYS ✦
          </span>
        ))}
      </div>
    </div>
  );
}
