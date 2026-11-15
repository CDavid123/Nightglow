// Testing page, not part of the game: flip through every puzzle with its lights, map and fact.
// Keys: arrows or A/D move, space or R picks a random one, S shuffles the order, number jumps (#12 in the address).
// Spoilers by design (it shows the answer); the page is unlisted and noindex.

import {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {PUZZLES} from './data/puzzles';
import {cityById} from './data/cities';

const total = PUZZLES.length;
const fromHash = () => Math.min(Math.max(parseInt(location.hash.slice(1), 10) || 1, 1), total) - 1;
const shuffled = () => {
  const order = PUZZLES.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j]!, order[i]!];
  }
  return order;
};

function Review() {
  const [order, setOrder] = useState(() => PUZZLES.map((_, i) => i));
  const [pos, setPos] = useState(() => order.indexOf(fromHash()));
  const index = order[pos]!;
  const puzzle = PUZZLES[index]!;
  const city = cityById(puzzle.cityId);
  const step = (by: number) => setPos(p => (p + by + total) % total);

  useEffect(() => {
    history.replaceState(null, '', `#${index + 1}`);
    // Warm the next picture so rapid flipping does not wait.
    const next = PUZZLES[order[(pos + 1) % total]!]!;
    for (const src of [next.image, next.map]) if (src) new Image().src = src;
  }, [index, pos, order]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'd') step(1);
      else if (e.key === 'ArrowLeft' || e.key === 'a') step(-1);
      else if (e.key === ' ' || e.key === 'r') { e.preventDefault(); setPos(Math.floor(Math.random() * total)); }
      else if (e.key === 's') { const next = shuffled(); setOrder(next); setPos(0); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const problem = [!puzzle.note && 'no note', !puzzle.source && 'no source', !puzzle.map && 'no map'].filter(Boolean).join(', ');
  const box = {flex: '1 1 320px', minWidth: 0} as const;
  return (
    <div style={{padding: 12, color: '#ddd', font: '16px system-ui, sans-serif'}}>
      <div style={{display: 'flex', gap: 12, alignItems: 'baseline', flexWrap: 'wrap', marginBottom: 8}}>
        <button onClick={() => step(-1)}>Prev</button>
        <button onClick={() => step(1)}>Next</button>
        <button onClick={() => setPos(Math.floor(Math.random() * total))}>Random</button>
        <button onClick={() => { setOrder(shuffled()); setPos(0); }}>Shuffle order</button>
        <b style={{fontSize: 22, color: '#fff'}}>{city.name}</b>
        <span>{city.country} · puzzle {index + 1} of {total} · frame {puzzle.frameKm} km</span>
        {problem && <span style={{color: '#f66'}}>MISSING: {problem}</span>}
      </div>
      <div style={{display: 'flex', gap: 8, flexWrap: 'wrap'}}>
        <img style={{...box, maxHeight: '78vh', objectFit: 'contain'}} src={puzzle.image} alt={`Lights of ${city.name}`} />
        {puzzle.map && <img style={{...box, maxHeight: '78vh', objectFit: 'contain'}} src={puzzle.map} alt={`Map of ${city.name}`} />}
      </div>
      <p style={{maxWidth: '60em'}}>
        {puzzle.note}{' '}
        {puzzle.source && <a style={{color: '#a8d4ff'}} href={puzzle.source} target="_blank" rel="noreferrer">source</a>}
      </p>
      <p style={{color: '#888', fontSize: 13}}>Arrows or A/D: move. Space or R: random. S: shuffle the order. Address #12 jumps to puzzle 12.</p>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<Review />);
