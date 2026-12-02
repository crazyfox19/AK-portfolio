"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

type Props = {
  email: string;
  triggerClassName: string;
  children: ReactNode;
};

// mailto: depends on the visitor's default mail handler, which is often unset
// or set to a browser. This menu offers webmail compose links as reliable options.
export default function EmailMenu({ email, triggerClassName, children }: Props) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const to = encodeURIComponent(email);
  const webmail = [
    { label: "Gmail", href: `https://mail.google.com/mail/?view=cm&fs=1&to=${to}` },
    { label: "Outlook", href: `https://outlook.live.com/mail/0/deeplink/compose?to=${to}` },
    { label: "Yahoo Mail", href: `https://compose.mail.yahoo.com/?to=${to}` },
  ];

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const field = document.createElement("textarea");
      field.value = email;
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="email-menu" ref={ref}>
      {/* Real mailto href keeps the link working if JavaScript hasn't loaded */}
      <a
        href={`mailto:${email}`}
        className={triggerClassName}
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={(e) => {
          e.preventDefault();
          setOpen((o) => !o);
        }}
      >
        {children}
      </a>

      {open && (
        <div id={menuId} className="email-pop">
          <div className="email-pop-label">Send with</div>
          {webmail.map((m) => (
            <a key={m.label} href={m.href} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
              {m.label}<span aria-hidden="true">↗</span>
            </a>
          ))}
          <a href={`mailto:${email}`} onClick={() => setOpen(false)}>
            Default mail app<span aria-hidden="true">→</span>
          </a>
          <button type="button" onClick={copyEmail} aria-live="polite">
            {copied ? "Copied!" : "Copy email address"}<span aria-hidden="true">{copied ? "✓" : "⧉"}</span>
          </button>
        </div>
      )}
    </div>
  );
}
