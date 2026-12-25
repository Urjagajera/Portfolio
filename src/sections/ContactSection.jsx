import React from 'react';
import PostcardForm from '../components/PostcardForm';
import { CONTACT_HEIGHT } from '../lib/heights';


export default function ContactSection() {
  return (
    <div style={{ height: CONTACT_HEIGHT, padding: '100px 0 0', textAlign: 'center' }}>
      <h2 className="m-0 font-display" style={{ fontSize: 58, lineHeight: '62px', fontWeight: 800, letterSpacing: '-.02em' }}>Let&rsquo;s talk</h2>
      <p style={{ margin: '16px 0 44px', fontSize: 24, lineHeight: '37px', color: '#444' }}>Have an internship, a project or a question? Write me a postcard. It lands straight in my inbox.</p>

      <div className="pc-wrap"><PostcardForm id="cf" /></div>
    </div>
  );
}
