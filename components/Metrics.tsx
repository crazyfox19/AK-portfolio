import { metrics } from "@/lib/content";

export default function Metrics() {
  return (
    <section id="metrics" className="metrics" aria-label="Key numbers">
      {metrics.map((m) => (
        <div key={m.label} className="metric">
          <div className="metric-value">
            {m.value}
            {m.accent && <span className="accent">{m.accent}</span>}
            {m.suffix}
          </div>
          <div className="metric-label">{m.label}</div>
        </div>
      ))}
    </section>
  );
}
