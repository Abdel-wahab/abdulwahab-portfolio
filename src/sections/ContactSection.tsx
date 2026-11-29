import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  MessageCircle,
  MapPin,
  ArrowUpRight,
  Send,
  Linkedin,
} from 'lucide-react';
import { DESIGNER_INFO } from '../data/portfolioData';
import { AnimatedText } from '../components/AnimatedText';
import './ContactSection.css';

function BehanceIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M9.7 11.2c.8-.4 1.3-1.2 1.3-2.2 0-1.9-1.4-2.9-3.7-2.9H2v11.8h5.6c2.4 0 4-1.2 4-3.4 0-1.5-.7-2.7-1.9-3.3zM4.4 8.2h2.7c1 0 1.6.4 1.6 1.2s-.6 1.3-1.6 1.3H4.4V8.2zm2.9 7.6H4.4v-2.9h2.9c1.2 0 1.8.5 1.8 1.5s-.6 1.4-1.8 1.4zM19.8 7.5h-4.6v1.4h4.6V7.5zm-2.3 2.5c-2.6 0-4.4 1.9-4.4 4.5 0 2.7 1.7 4.4 4.4 4.4 2 0 3.5-1 4.1-2.6h-2.1c-.3.6-.9.9-1.9.9-1.2 0-2-.7-2.2-2h6.3c.1-.3.1-.7.1-1.1 0-2.4-1.7-4.1-4.3-4.1zm-2.1 3.5c.2-1.1 1-1.8 2.1-1.8 1.1 0 1.9.7 2 1.8h-4.1z" />
    </svg>
  );
}

export function ContactSection() {
  const [senderName, setSenderName] = useState('');
  const [messageText, setMessageText] = useState('');

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      senderName.trim()
        ? `Portfolio Inquiry from ${senderName.trim()}`
        : 'Portfolio Inquiry'
    );
    const body = encodeURIComponent(messageText.trim());
    return `mailto:${DESIGNER_INFO.email}?subject=${subject}&body=${body}`;
  };

  const buildWhatsappHref = () => {
    const prefix = senderName.trim() ? `Hi Abdul-wahab, I'm ${senderName.trim()}. ` : 'Hi Abdul-wahab, ';
    const text = encodeURIComponent(
      messageText.trim() ? `${prefix}${messageText.trim()}` : 'Hi Abdul-wahab, I visited your portfolio and would love to connect.'
    );
    return `${DESIGNER_INFO.whatsappUrl}?text=${text}`;
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info-col">
            <span className="section-eyebrow">Get In Touch</span>
            <AnimatedText
              as="h2"
              text="Have a project in mind? Let's create something meaningful."
              accentWord="meaningful."
              className="contact-headline"
            />

            <div className="contact-channels">
              <a
                href={`mailto:${DESIGNER_INFO.email}`}
                className="contact-channel"
              >
                <span className="contact-channel-icon">
                  <Mail size={18} />
                </span>
                <div>
                  <span className="contact-channel-label">Email</span>
                  <span className="contact-channel-value">{DESIGNER_INFO.email}</span>
                </div>
                <ArrowUpRight size={16} className="contact-channel-arrow" />
              </a>

              <a
                href={DESIGNER_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel"
              >
                <span className="contact-channel-icon">
                  <MessageCircle size={18} />
                </span>
                <div>
                  <span className="contact-channel-label">Phone / WhatsApp</span>
                  <span className="contact-channel-value">{DESIGNER_INFO.phoneDisplay}</span>
                </div>
                <ArrowUpRight size={16} className="contact-channel-arrow" />
              </a>

              <div className="contact-channel is-static">
                <span className="contact-channel-icon">
                  <MapPin size={18} />
                </span>
                <div>
                  <span className="contact-channel-label">Location</span>
                  <span className="contact-channel-value">{DESIGNER_INFO.location}</span>
                </div>
              </div>
            </div>

            <div className="contact-socials">
              <a
                href={DESIGNER_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                <Linkedin size={16} />
                <span>LinkedIn</span>
                <ArrowUpRight size={14} />
              </a>

              <a
                href={DESIGNER_INFO.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                <BehanceIcon />
                <span>Behance</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <motion.div
            className="contact-composer-card"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="composer-title">Start a Conversation</h3>
            <p className="composer-subtitle">
              Write your message below and open it directly in your email app or WhatsApp.
            </p>

            <div className="composer-field">
              <label htmlFor="contact-name" className="composer-label">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                className="composer-input"
                placeholder="e.g. Omar Hassan"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
              />
            </div>

            <div className="composer-field">
              <label htmlFor="contact-message" className="composer-label">
                Project or Inquiry Details
              </label>
              <textarea
                id="contact-message"
                rows={4}
                className="composer-textarea"
                placeholder="Tell me about your product, timeline, or design goals..."
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
              />
            </div>

            <div className="composer-actions">
              <a href={buildMailtoHref()} className="btn-primary composer-btn">
                <Mail size={16} />
                <span>Open in Email App</span>
              </a>

              <a
                href={buildWhatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary composer-btn"
              >
                <Send size={16} />
                <span>Send via WhatsApp</span>
              </a>
            </div>
          </motion.div>
        </div>

        <footer className="site-footer">
          <p>
            © {new Date().getFullYear()} {DESIGNER_INFO.name}. {DESIGNER_INFO.title}.
          </p>
          <p className="footer-loc">{DESIGNER_INFO.location}</p>
        </footer>
      </div>
    </section>
  );
}
