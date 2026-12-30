import { useEffect, useRef, useState } from 'react';
import { Check, Copy, ExternalLink, RotateCcw, Send } from 'lucide-react';
import { gsap } from '../lib/gsap.js';
import { STUDIO_META } from '../data/studioData.js';
import { SplitHeading } from './SplitHeading.jsx';
import { ScrambleLabel } from './ScrambleLabel.jsx';

export default function ContactPostcard() {
  const stampRef = useRef(null);
  const tickRef = useRef(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const hasDirectEmail = Boolean(STUDIO_META.links.email);

  // Stamp slam + DrawSVG tick when postcard is sent
  useEffect(() => {
    if (!sent || !stampRef.current) return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    gsap.fromTo(
      stampRef.current,
      { scale: 1.75, opacity: 0, rotation: -22 },
      { scale: 1, opacity: 0.94, rotation: -11, duration: 0.42, ease: 'back.out(1.6)' },
    );
    if (tickRef.current) {
      gsap.fromTo(
        tickRef.current,
        { drawSVG: '0%' },
        { drawSVG: '100%', duration: 0.48, delay: 0.14, ease: 'power2.out' },
      );
    }
  }, [sent]);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError('Add your name and a short note before stamping the postcard.');
      return;
    }
    setError('');
    setSent(true);

    if (hasDirectEmail) {
      const subject = encodeURIComponent(`Postcard from ${name.trim()}`);
      const body = encodeURIComponent(
        `${message.trim()}\n\n— ${name.trim()}${email.trim() ? ` (${email.trim()})` : ''}`,
      );
      window.location.href = `mailto:${STUDIO_META.links.email}?subject=${subject}&body=${body}`;
    }
  };

  const copyDraft = async () => {
    const text = `Hi Ameya,\n\n${message.trim() || '(your message)'}\n\n— ${name.trim() || 'Visitor'}${email.trim() ? ` (${email.trim()})` : ''}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="ps-section ps-section--contact" id="contact" aria-labelledby="contact-heading">
      <div className="ps-container">
        <div className="ps-section-head">
          <div>
            <SplitHeading text="Mail a postcard" as="h2" className="ps-heading" id="contact-heading" />
          </div>
          <p className="ps-lede">
            Write a note for internships, collaborations, or feedback, or message me directly on GitHub or LinkedIn.
          </p>
        </div>

        <div className="ps-postcard">
          <div className="ps-postcard__left">
            <form onSubmit={onSubmit} noValidate>
              <div className="ps-field">
                <label htmlFor="pc-name">From (Name)</label>
                <input
                  id="pc-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (sent) setSent(false);
                  }}
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="ps-field">
                <label htmlFor="pc-email">Return Email (optional)</label>
                <input
                  id="pc-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </div>

              <div className="ps-field">
                <label htmlFor="pc-message">Message</label>
                <textarea
                  id="pc-message"
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (sent) setSent(false);
                  }}
                  placeholder="Dear Ameya, I'd love to talk about..."
                  required
                />
              </div>

              {error ? (
                <p role="alert" style={{ fontFamily: 'var(--font-display)', fontSize: '0.8rem', fontWeight: 700, color: '#9e1b32', margin: '0 0 0.85rem' }}>
                  {error}
                </p>
              ) : null}

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                <button type="submit" className="ps-btn ps-btn--primary ps-btn--sm">
                  <Send size={13} aria-hidden="true" />
                  {sent
                    ? hasDirectEmail ? 'Sent' : 'Draft stamped'
                    : hasDirectEmail ? 'Send postcard' : 'Stamp draft'}
                </button>
                <button type="button" className="ps-btn ps-btn--sm" onClick={copyDraft}>
                  {copied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
                  {copied ? 'Draft copied' : 'Copy note'}
                </button>
                {sent ? (
                  <button
                    type="button"
                    className="ps-btn ps-btn--sm"
                    onClick={() => {
                      setSent(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                      setError('');
                    }}
                  >
                    <RotateCcw size={13} aria-hidden="true" />
                    Write another
                  </button>
                ) : null}
              </div>

              <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.72rem', color: 'var(--ink-muted)', margin: '0.7rem 0 0', lineHeight: 1.45 }}>
                {hasDirectEmail
                  ? 'Submitting stamps the postcard and opens your email client pre-addressed to Ameya.'
                  : 'No public email address is wired yet—stamping confirms your draft locally so you can copy and message Ameya on LinkedIn or GitHub.'}
              </p>
            </form>
          </div>

          <div className="ps-postcard__right">
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem' }}>
              <div>
                <p className="ps-kicker" style={{ marginBottom: '0.25rem' }}>Air Mail · Press Post</p>
                <span className="ps-ink-bar" aria-hidden="true"><span /><span /><span /></span>
              </div>
              <div className="ps-postage-stamp" aria-hidden="true">
                <strong>AK</strong>
                <span>Mumbai</span>
                <span>2026</span>
              </div>
            </div>

            <div style={{ fontFamily: 'var(--font-body)', fontSize: '1.02rem', lineHeight: 1.72 }}>
              <div style={{ borderBottom: '1px solid var(--ink-line)', paddingBottom: '0.12rem' }}>
                <strong>To:</strong> {STUDIO_META.name}
              </div>
              <div style={{ borderBottom: '1px solid var(--ink-line)', paddingBottom: '0.12rem' }}>
                {STUDIO_META.location}
              </div>
              <div style={{ borderBottom: '1px solid var(--ink-line)', paddingBottom: '0.12rem' }}>
                BTech · Computer Engineering
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
              <a className="ps-btn ps-btn--sm" href={STUDIO_META.links.github} target="_blank" rel="noreferrer noopener">
                GitHub <ExternalLink size={12} aria-hidden="true" />
              </a>
              <a className="ps-btn ps-btn--sm" href={STUDIO_META.links.linkedin} target="_blank" rel="noreferrer noopener">
                LinkedIn <ExternalLink size={12} aria-hidden="true" />
              </a>
            </div>

            {sent ? (
              <div ref={stampRef} className="ps-sent-stamp" role="status" aria-live="polite">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path ref={tickRef} d="M4 12.5L9.5 18L20 6.5" />
                </svg>
                {hasDirectEmail ? 'SENT' : 'READY'}
              </div>
            ) : null}
          </div>
        </div>

        <footer className="ps-footer">
          <span>© 2026 {STUDIO_META.name}</span>
          <span>Mumbai, India</span>
        </footer>
      </div>
    </section>
  );
}
