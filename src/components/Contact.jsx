import { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Info,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { CONTACT_FORM_CONFIG, PERSONAL_INFO } from '../data/portfolioData';
import { Reveal } from './Reveal';
import './Contact.css';

const INITIAL_FORM = { name: '', email: '', message: '' };

function validateForm(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please write a short message (at least 10 characters).';
  }
  return errors;
}

export function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const isEndpointConfigured = Boolean(
    CONTACT_FORM_CONFIG.formspreeEndpoint?.trim()
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (!isEndpointConfigured) {
      setStatus({
        type: 'info',
        message:
          'Form backend is not connected yet. To receive submissions directly, add your Formspree endpoint in src/data/portfolioData.js (CONTACT_FORM_CONFIG.formspreeEndpoint).',
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      const response = await fetch(CONTACT_FORM_CONFIG.formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        setForm(INITIAL_FORM);
        setStatus({
          type: 'success',
          message: 'Thank you for reaching out! Your message has been sent.',
        });
      } else {
        setStatus({
          type: 'error',
          message:
            'Something went wrong while sending your message. Please try again or reach out via LinkedIn.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        message:
          'Network error — could not send your message. Please check your connection or connect on LinkedIn.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoHref = `mailto:${encodeURIComponent(
    PERSONAL_INFO.email
  )}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${form.name || 'Visitor'}`
  )}&body=${encodeURIComponent(form.message)}`;

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal className="section-header">
          <p className="section-eyebrow">Contact</p>
          <h2 className="section-title">Let&apos;s Build Something Together.</h2>
          <p className="section-subtitle">
            I&apos;m actively looking for Frontend, Full Stack, and Software
            Developer opportunities. Feel free to reach out for collaborations,
            roles, or a quick conversation.
          </p>
        </Reveal>

        <div className="contact__grid">
          <Reveal delay={60} className="contact__info">
            <div className="contact-card">
              <div className="contact-card__icon" aria-hidden="true">
                <Mail size={20} />
              </div>
              <div className="contact-card__body">
                <span className="contact-card__label">Email</span>
                <p
                  className={`contact-card__value ${
                    PERSONAL_INFO.isEmailPlaceholder ? 'is-placeholder' : ''
                  }`}
                >
                  {PERSONAL_INFO.email}
                </p>
                {PERSONAL_INFO.isEmailPlaceholder && (
                  <span className="contact-card__hint">
                    Editable placeholder — update in portfolioData.js
                  </span>
                )}
              </div>
              <button
                type="button"
                className="icon-btn contact-card__action"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                title={copied ? 'Copied!' : 'Copy email'}
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
              </button>
            </div>

            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card contact-card--link"
            >
              <div className="contact-card__icon" aria-hidden="true">
                <Linkedin size={20} />
              </div>
              <div className="contact-card__body">
                <span className="contact-card__label">LinkedIn</span>
                <p className="contact-card__value">in/redishettysanjana</p>
              </div>
            </a>

            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card contact-card--link"
            >
              <div className="contact-card__icon" aria-hidden="true">
                <Github size={20} />
              </div>
              <div className="contact-card__body">
                <span className="contact-card__label">GitHub</span>
                <p className="contact-card__value">@redishettysanjana</p>
              </div>
            </a>

            <div className="contact-card">
              <div className="contact-card__icon" aria-hidden="true">
                <MapPin size={20} />
              </div>
              <div className="contact-card__body">
                <span className="contact-card__label">Location</span>
                <p className="contact-card__value">{PERSONAL_INFO.location}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="contact__form-wrap">
            <form
              className="contact-form"
              onSubmit={handleSubmit}
              noValidate
              aria-label="Contact form"
            >
              <div className="form-group">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'err-name' : undefined}
                />
                {errors.name && (
                  <p id="err-name" className="form-error" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'err-email' : undefined}
                />
                {errors.email && (
                  <p id="err-email" className="form-error" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Tell me about an opportunity, project, or idea..."
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'err-message' : undefined}
                />
                {errors.message && (
                  <p id="err-message" className="form-error" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              {status.type !== 'idle' && (
                <div
                  className={`form-status form-status--${status.type}`}
                  role="status"
                  aria-live="polite"
                >
                  {status.type === 'success' && <CheckCircle2 size={18} />}
                  {status.type === 'error' && <AlertCircle size={18} />}
                  {status.type === 'info' && <Info size={18} />}
                  <span>{status.message}</span>
                </div>
              )}

              <div className="contact-form__actions">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={submitting}
                >
                  <Send size={16} aria-hidden="true" />
                  <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                </button>

                {!PERSONAL_INFO.isEmailPlaceholder && (
                  <a href={mailtoHref} className="btn btn-secondary">
                    <Mail size={16} aria-hidden="true" />
                    <span>Open Email App</span>
                  </a>
                )}
              </div>

              {!isEndpointConfigured && (
                <p className="contact-form__setup-note">
                  <Info size={14} aria-hidden="true" />
                  <span>
                    Direct email delivery is not configured yet. Connect
                    Formspree (or EmailJS) by setting{' '}
                    <code className="inline-code">formspreeEndpoint</code> in{' '}
                    <code className="inline-code">
                      src/data/portfolioData.js
                    </code>
                    . See the README for step-by-step instructions.
                  </span>
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
