import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Check, Copy, ExternalLink, RotateCcw, Send } from 'lucide-react';
import { STUDIO_META } from '../data/studioData.js';
import { SplitHeading } from './SplitHeading.jsx';

export default function PostcardContact() {
  const reduced = useReducedMotion();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const hasDirectEmail = Boolean(STUDIO_META.links.email);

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

  const resetCard = () => {
    setSent(false);
    setName('');
    setEmail('');
    setMessage('');
    setError('');
  };

  return (
    <section className="ps-section ps-section--contact" id="contact" aria-labelledby="contact-heading">
      <div className="ps-container">
        <div className="ps-section-head">
          <div>
            <p className="ps-kicker">
              <span className="ps-kicker-dot" style={{ background: 'var(--riso-pink)' }} />
              05 · Contact
            </p>
            <SplitHeading text="Mail a postcard" as="h2" className="ps-heading" id="contact-heading" />
          </div>
          <p className="ps-lede">
            Write a quick note for internships, collaborations, game jams, or feedback—or reach out directly on GitHub and LinkedIn.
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
                <p
                  role="alert"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    color: '#a81260',
                    margin: '0 0 0.85rem',
                  }}
                >
                  {error}
                </p>
              ) : null}

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', alignItems: 'center' }}>
                <button type="submit" className="ps-btn ps-btn--primary ps-btn--sm">
                  <Send size={13} aria-hidden="true" />
                  {sent ? 'Stamped!' : 'Stamp & send card'}
                </button>
                <button type="button" className="ps-btn ps-btn--sm" onClick={copyDraft}>
                  {copied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
                  {copied ? 'Draft copied' : 'Copy note'}
                </button>
                {sent ? (
                  <button type="button" className="ps-btn ps-btn--sm" onClick={resetCard}>
                    <RotateCcw size={13} aria-hidden="true" />
                    Write another
                  </button>
                ) : null}
              </div>

              <p className="ps-postcard-note">
                {hasDirectEmail
                  ? 'Submitting stamps the postcard and opens your email client pre-addressed to Ameya.'
                  : 'No public email address is wired yet—stamping confirms your draft locally so you can copy and message Ameya on LinkedIn or GitHub.'}
              </p>
            </form>
          </div>

          <div className="ps-postcard__right">
            <div className="ps-postage-row">
              <div>
                <p className="ps-kicker" style={{ marginBottom: '0.25rem' }}>
                  Air Mail · Riso Press
                </p>
                <span className="ps-ink-bar" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                </span>
              </div>
              <div className="ps-postage-stamp" aria-hidden="true">
                <strong>AK</strong>
                <span>Mumbai</span>
                <span>2026</span>
              </div>
            </div>

            <div className="ps-address-lines" aria-label="Recipient details">
              <div>
                <strong>To:</strong> {STUDIO_META.name}
              </div>
              <div>{STUDIO_META.location}</div>
              <div>BTech · Computer Engineering</div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
              <a
                className="ps-btn ps-btn--sm"
                href={STUDIO_META.links.github}
                target="_blank"
                rel="noreferrer noopener"
              >
                GitHub <ExternalLink size={12} aria-hidden="true" />
              </a>
              <a
                className="ps-btn ps-btn--sm"
                href={STUDIO_META.links.linkedin}
                target="_blank"
                rel="noreferrer noopener"
              >
                LinkedIn <ExternalLink size={12} aria-hidden="true" />
              </a>
            </div>

            <AnimatePresence>
              {sent ? (
                <motion.div
                  className="ps-sent-stamp"
                  role="status"
                  aria-live="polite"
                  initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 1.85, rotate: -22 }}
                  animate={{ opacity: 0.92, scale: 1, rotate: -12 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={reduced ? { duration: 0 } : { duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                >
                  SENT
                </motion.div>
              ) : null}
            </AnimatePresence>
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
