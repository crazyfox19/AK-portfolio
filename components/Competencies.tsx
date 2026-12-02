import { competencies } from "@/lib/content";
import { CardIcon, Squiggle } from "./icons";

const iconColor = { cobalt: "#1F4FD8", sand: "#7A1E24", espresso: "#8FAEFF" } as const;

export default function Competencies() {
  return (
    <section id="expertise" className="section">
      <header className="section-head center">
        <div className="eyebrow eyebrow-red">• Core Competencies •</div>
        <h2>
          Remote support that fills your pipeline <em>&amp; keeps the back office running</em>
        </h2>
        <Squiggle />
      </header>
      <div className="cards">
        {competencies.map((c) => (
          <article key={c.title} className={`card card-${c.tone}`}>
            <CardIcon name={c.icon} color={iconColor[c.tone]} />
            <div className="card-body">
              <div className="eyebrow">{c.tag}</div>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
