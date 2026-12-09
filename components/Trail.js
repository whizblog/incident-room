'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
const key = 'whiz-incident-trail-v1';
export default function Trail({ slug, title, start }) {
  const [trail, setTrail] = useState([]);
  const [notes, setNotes] = useState('');
  useEffect(() => {
    try {
      setNotes(localStorage.getItem('incident-room:scratchpad') || '');
    } catch {}
  }, []);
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
          <li key={`${i}-${p.slug}`}>
            <Link href={'/scenes/' + p.slug}>{p.title}</Link>
          </li>
        ))}
      </ol>
      <label className="scratchpad">
        Investigation notes
        <textarea
          rows="8"
          value={notes}
          onChange={(e) => {
            setNotes(e.target.value);
            try {
              localStorage.setItem('incident-room:scratchpad', e.target.value);
            } catch {}
          }}
        />
      </label>
      <button onClick={reset}>Restart decision trail</button>
      <p>Recorded only in this browser. No real systems are changed.</p>
    </aside>
  );
}
