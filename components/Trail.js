'use client';
import { useEffect, useState } from 'react';
const key = 'whiz-incident-trail-v1';
export default function Trail({ slug, title, start }) {
  const [trail, setTrail] = useState([]);
  useEffect(() => {
    let previous = [];
    try {
      const value = JSON.parse(localStorage.getItem(key) || '[]');
      if (Array.isArray(value))
        previous = value.filter(
          (p) => p && typeof p.slug === 'string' && typeof p.title === 'string',
        );
    } catch {}
    const next =
      previous.at(-1)?.slug === slug
        ? previous
        : [...previous, { slug, title }].slice(-30);
    setTrail(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {}
  }, [slug, title]);
  function reset() {
    try {
      localStorage.removeItem(key);
    } catch {}
    window.location.assign(
      `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/scenes/${start}/`,
    );
  }
  return (
    <aside className="trail" aria-label="Your decision trail">
      <span className="eyebrow">Your path</span>
      <ol>
        {trail.map((p, i) => (
          <li key={`${i}-${p.slug}`}>{p.title}</li>
        ))}
      </ol>
      <button onClick={reset}>Restart scenario ↺</button>
      <p>Recorded only in this browser. No real systems are changed.</p>
    </aside>
  );
}
