import { experience, education } from "@/lib/content";
import { Sparkle, Squiggle } from "./icons";

export default function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="exp-side">
        <div className="eyebrow eyebrow-red">• Professional Timeline •</div>
        <h2>
          Five+ years of <em>remote support, calls &amp; operations</em>
        </h2>
        <Squiggle />
        <div className="edu">
          <Sparkle size={34} color="#7A1E24" className="edu-spark" />
          <div className="eyebrow eyebrow-blue">Education</div>
          <div className="edu-degree">{education.degree}</div>
          <div className="edu-sub">{education.school}</div>
          <div className="eyebrow eyebrow-blue edu-gap">Tools</div>
          <div className="edu-sub">{education.tools}</div>
        </div>
      </div>

      <ol className="roles">
        {experience.map((r, i) => (
          <li key={r.title + r.dates} className={`role ${i % 2 ? "role-alt" : ""}`}>
            <div className="role-num">{String(i + 1).padStart(2, "0")}</div>
            <div className="role-body">
              <div className="eyebrow eyebrow-red">{r.dates}</div>
              <h3>{r.title}</h3>
              <div className="role-company">{r.company}</div>
              <p>{r.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
