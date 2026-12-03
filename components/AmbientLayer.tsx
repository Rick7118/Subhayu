export function AmbientLayer() {
  return (
    <div id="ambient-layer" className="ambient-layer" aria-hidden="true">
      <div className="ambient-glow" />
      {Array.from({ length: 22 }, (_, index) => (
        <span
          key={index}
          className={`ambient-particle ambient-particle--${index + 1}`}
        />
      ))}
    </div>
  );
}
