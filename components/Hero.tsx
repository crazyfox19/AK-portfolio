import Image from "next/image";
import { profile, nav, highlight } from "@/lib/content";
import { Sparkle, Squiggle, ArrowUpRight, DownloadIcon } from "./icons";

export default function Hero() {
  return (
    <section className="hero">
      <nav className="nav" aria-label="Main">
        <a href="#" className="brand">
          <span className="brand-mark">{profile.initials}</span>
          <span className="brand-sub">— {profile.name} / {profile.role}</span>
        </a>
        <div className="nav-links">
          {nav.map((n) => (
            <a key={n.href} href={n.href}>{n.label}</a>
          ))}
        </div>
        <a href="#contact" className="btn btn-cobalt btn-sm">
          Hire Me<span className="btn-dot"><ArrowUpRight /></span>
        </a>
      </nav>

      <div className="hero-grid">
        <div className="hero-copy">
          <div className="pill"><span className="pill-dot" />{profile.availability}</div>
          <h1>
            Leads found, calls made, calendars <em>kept full.</em>
          </h1>
          <Squiggle color="#8FAEFF" width={150} />
          <p className="hero-lead">{profile.summary}</p>
          <div className="btn-row">
            <a href={profile.resume} download className="btn btn-cobalt">
              Download Resume<span className="btn-dot"><DownloadIcon /></span>
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="portrait">
            <Image
              src="/portrait.jpg"
              alt={`Portrait of ${profile.name}`}
              fill
              priority
              sizes="(max-width: 900px) 80vw, 380px"
              style={{ objectFit: "cover", objectPosition: "center 20%" }}
            />
          </div>
          <Sparkle size={40} color="#8FAEFF" className="spark spark-a" />
          <Sparkle size={22} color="#C9545C" className="spark spark-b" />

          <div className="hero-stack">
            <div className="badge" aria-hidden="true">
              <svg className="badge-ring" viewBox="0 0 120 120" width="120" height="120">
                <defs>
                  <path id="badge-circle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
                </defs>
                <text>
                  <textPath href="#badge-circle" textLength="274" lengthAdjust="spacing">ADMIN ✦ SALES ✦ LEADS ✦ </textPath>
                </text>
              </svg>
              <Sparkle size={22} color="#FFFFFF" className="badge-star" />
            </div>

            <div className="highlight">
              <div className="eyebrow eyebrow-red">Profile Highlight</div>
              <div>
                <div className="highlight-name">{profile.name}</div>
                <div className="muted small">{profile.tagline}</div>
              </div>
              <div className="highlight-stats">
                {highlight.stats.map((s) => (
                  <div key={s.label}>
                    <div className="serif-num">{s.value}</div>
                    <div className="muted tiny">{s.label}</div>
                  </div>
                ))}
              </div>
              <div className="highlight-prev">
                <div className="highlight-prev-label">Previously</div>
                <ul>
                  {highlight.previously.map((p) => (
                    <li key={p} className="muted tiny">{p}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
