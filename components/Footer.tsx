import { profile, nav, ticker, stickers } from "@/lib/content";
import { ArrowUpRight, MailIcon, PhoneIcon } from "./icons";

function TickerRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="ticker-row" aria-hidden={hidden || undefined}>
      {ticker.map((t) => (
        <span key={t.text} className="ticker-item">
          {t.italic ? <em>{t.text}</em> : <span>{t.text.toUpperCase()}</span>}
          <span className="ticker-star">✦</span>
        </span>
      ))}
    </div>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer id="contact" className="footer">
      <div className="ticker">
        <div className="ticker-track">
          <TickerRow />
          <TickerRow hidden />
        </div>
      </div>

      <div className="footer-grid">
        <div className="footer-cta">
          <p>
            Need more booked calls and <em>less admin on your plate?</em> Let&apos;s talk.
          </p>
          <a href={`mailto:${profile.email}`} className="btn btn-cobalt">
            Email Farouk<span className="btn-dot"><ArrowUpRight /></span>
          </a>
        </div>

        <div className="footer-col">
          <div className="eyebrow eyebrow-light">Quick Links</div>
          {nav.filter((n) => n.href !== "#contact").map((n) => (
            <a key={n.href} href={n.href}>{n.label}</a>
          ))}
          <a href={profile.resume} download>Resume (PDF)</a>
        </div>

        <div className="footer-col">
          <div className="eyebrow eyebrow-light">Get in Touch</div>
          <a href={`mailto:${profile.email}`} className="contact-row"><span className="chip"><MailIcon /></span>{profile.email}</a>
          <a href={profile.phoneHref} className="contact-row"><span className="chip"><PhoneIcon /></span>{profile.phone}</a>
          <a href={profile.linkedinHref} target="_blank" rel="noopener noreferrer" className="contact-row"><span className="chip chip-text">in</span>{profile.linkedin}</a>
        </div>
      </div>

      <div className="wordmark-wrap">
        <div className="wordmark" aria-hidden="true">{profile.name}</div>
        {stickers.map((s) => (
          <span key={s.label} className={`sticker sticker-${s.tone} ${s.pos}`}>{s.label}</span>
        ))}
      </div>

      <div className="footer-bottom">
        <span>© {year} {profile.name} · {profile.location}</span>
        <a href="#">Back to top ↑</a>
      </div>
    </footer>
  );
}
