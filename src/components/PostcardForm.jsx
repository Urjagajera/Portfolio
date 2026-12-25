import React, { useRef } from 'react';
import { useContactForm, honeypotProps } from '../lib/contactForm';
import { Postmark, STARTERS, Stamp, Starters } from './PostcardBits';

// The contact form, laid out like the back of a postcard: the message on one side, stamp and address on the other.
// `id` prefixes the field ids; `stacked` is the phone version.
export default function PostcardForm({ id, stacked = false }) {
  const { f, set, status, submit, mailto, btnText } = useContactForm();
  const box = useRef(null);
  // swaps one starter for another, but never throws away what the visitor has written
  const start = (text) => {
    const own = STARTERS.reduce((m, [, t]) => m.replace(t, ''), f.message).trim();
    set('message')({ target: { value: own ? `${text}\n${own}` : text } });
    box.current?.focus({ preventScroll: true });
  };

  const field = (name, label, props) => (
    <div className="pc-field">
      <label htmlFor={`${id}-${name}`}>{label}</label>
      <input id={`${id}-${name}`} name={name} value={f[name]} onChange={set(name)} {...props} />
    </div>
  );
  const address = (
    <>
      <div className="pc-top">
        <p className="pc-to">To<b>Urja Gajera</b></p>
        <Stamp /><Postmark />
      </div>
      {field('name', 'Name *', { required: true, autoComplete: 'name', placeholder: 'Your name' })}
      {field('email', 'Email *', { required: true, type: 'email', autoComplete: 'email', placeholder: 'you@company.com' })}
      {field('phone', 'Phone', { type: 'tel', autoComplete: 'tel', placeholder: 'Optional' })}
    </>
  );
  const message = (
    <>
      <Starters value={f.message} onPick={start} />
      <textarea ref={box} id={`${id}-msg`} name="message" required aria-label="Message (required)" value={f.message} onChange={set('message')} placeholder="Write your message here *" />
      <div className="pc-send">
        <button type="submit" disabled={status === 'sending'} style={status === 'sent' ? { background: '#2f7d4f' } : undefined}>{status === 'idle' ? 'Send it' : btnText}</button>
        <div role="status" aria-live="polite">
          {status === 'sent' && 'Thanks! Your message reached my inbox. I’ll reply soon.'}
          {status === 'error' && <>Couldn’t send right now. <a href={mailto} className="underline">Email it instead</a>.</>}
        </div>
        {status === 'sent' && !stacked && <img className="pc-plane" src="/assets/doodles/plane.svg" alt="" />}
      </div>
    </>
  );

  return (
    <form className="pc" onSubmit={submit}>
      <input {...honeypotProps} />
      {stacked ? <>{address}{message}</> : <><div className="pc-left">{message}</div><i className="pc-line" /><div className="pc-right">{address}</div></>}
    </form>
  );
}
