import React, { useState, useEffect } from 'react';
import './CardInside.css';
import Fireworks from './Fireworks';
import Cake from './Cake';
import FlowerDecor from './FlowerDecor';

// ─────────────────────────────────────────────────────────────
// 📸 PHOTO PLACEHOLDER
// Replace the value below with the path to your photo.
// If the image is in /public, use e.g.: "/your-photo.jpg"
// If it's in /src/assets, import it at the top instead:
//   import birthdayPhoto from '../assets/your-photo.jpg';
// then set PHOTO_SRC = birthdayPhoto
// ─────────────────────────────────────────────────────────────
const PHOTO_SRC = '/e7cf814d-5bba-4d8f-ad8c-b824e0e8186b.jpeg';

export default function CardInside() {
  const [visible, setVisible] = useState(false);

  // small delay so animation plays after card opens
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 500);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="ci-root">
      {/* ── LEFT PANEL ── */}
      <div className="ci-left">
        <Fireworks active={visible} />

        <div className="ci-left-content">
          <div className={`ci-cake-wrap ${visible ? 'anim-in' : ''}`}>
            <Cake small />
          </div>
          <p className={`ci-left-tagline ${visible ? 'anim-in delay-1' : ''}`}>
            make a wish ✦
          </p>
          {/* Basketball decoration */}
          <div className={`ci-bball ${visible ? 'anim-in delay-2' : ''}`}>
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <circle cx="24" cy="24" r="22" fill="none" stroke="#c8a0d8" strokeWidth="2.5" />
              <path d="M8 15 Q24 24 40 15" stroke="#c8a0d8" strokeWidth="1.8" fill="none" />
              <path d="M8 33 Q24 24 40 33" stroke="#c8a0d8" strokeWidth="1.8" fill="none" />
              <line x1="24" y1="2" x2="24" y2="46" stroke="#c8a0d8" strokeWidth="1.8" />
              <line x1="2" y1="24" x2="46" y2="24" stroke="#c8a0d8" strokeWidth="1.8" />
            </svg>
            <span>hooper 🏀</span>
          </div>
        </div>

        {/* Flowers on left */}
        <FlowerDecor position="bottom-left" />
      </div>

      {/* Divider */}
      <div className="ci-divider" />

      {/* ── RIGHT PANEL ── */}
      <div className="ci-right">
        <FlowerDecor position="top-right" />
        <FlowerDecor position="bottom-right" />

        <div className="ci-right-content">
          {/* Photo */}
          <div className={`ci-photo-frame ${visible ? 'anim-in' : ''}`}>
            <img
              src={PHOTO_SRC}
              alt="Birthday girl"
              className="ci-photo"
              onError={(e) => {
                // fallback placeholder if image not found
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <div className="ci-photo-placeholder">
              <span>📸</span>
              <small>Add your photo in<br /><code>CardInside.js</code></small>
            </div>
          </div>

          {/* Message */}
          <div className={`ci-message ${visible ? 'anim-in delay-1' : ''}`}>
            <p className="ci-message-main">
              Happy birthday.<br />
              I hope you have a great birthday<br />
              and the bestest of days.
            </p>
            <p className="ci-message-from">
              — From the one and only <em>vikoz</em>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
