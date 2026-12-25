import React from 'react';
import { useContactForm, honeypotProps } from '../lib/contactForm';
import { CONTACT_HEIGHT } from '../lib/heights';


export default function ContactSection() {
  const { f, set, status, submit, mailto, btnText } = useContactForm();
  return (
    <div style={{ height: CONTACT_HEIGHT, padding: '100px 0 0', textAlign: 'center' }}>
      <h2 className="m-0 font-display" style={{ fontSize: 58, lineHeight: '62px', fontWeight: 800, letterSpacing: '-.02em' }}>Let&rsquo;s talk</h2>
      <p style={{ margin: '16px 0 44px', fontSize: 24, lineHeight: '37px', color: '#444' }}>Have an internship, a project or a question? Send a message and it lands straight in my inbox.</p>

      <form onSubmit={submit} className="contact-form grain">
        <input {...honeypotProps} />
        <div className="contact-three">
          <div>
            <label htmlFor="cf-name">Name *</label>
            <input id="cf-name" name="name" required autoComplete="name" value={f.name} onChange={set('name')} placeholder="Your name" />
          </div>
          <div>
            <label htmlFor="cf-email">Email *</label>
            <input id="cf-email" name="email" required type="email" autoComplete="email" value={f.email} onChange={set('email')} placeholder="you@company.com" />
          </div>
          <div>
            <label htmlFor="cf-phone">Phone</label>
            <input id="cf-phone" name="phone" type="tel" autoComplete="tel" value={f.phone} onChange={set('phone')} placeholder="Optional" />
          </div>
        </div>
        <label htmlFor="cf-msg">Message *</label>
        <textarea id="cf-msg" name="message" required value={f.message} onChange={set('message')} placeholder="Hi Urja, we have an internship opening..." />
        <div className="flex items-center" style={{ marginTop: 26, gap: 24 }}>
          <button type="submit" disabled={status === 'sending'} style={status === 'sent' ? { background: '#2f7d4f' } : undefined}>{btnText}</button>
          <div role="status" aria-live="polite" style={{ fontSize: 19, lineHeight: '26px' }}>
            {status === 'sent' && 'Thanks! Your message reached my inbox. I’ll reply soon.'}
            {status === 'error' && <>Couldn’t send right now. <a href={mailto} className="underline">Email it instead</a>.</>}
          </div>
        </div>
      </form>
    </div>
  );
}
