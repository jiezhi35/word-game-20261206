// Seeded randomness for Wordbrew: tile order shuffles the same way for a given
// seed, so a screenshot run (?shot=...&seed=N) is reproducible, while a normal
// game shuffles from a fresh seed every level.

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Fisher-Yates shuffle of a copy, driven by the given random function.
export function shuffled(list, rand) {
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = out[i];
    out[i] = out[j];
    out[j] = tmp;
  }
  return out;
}

// A seed from the clock for ordinary play (gameplay only — never scoring).
export function freshSeed() {
  return (Date.now() % 2147483647) | 1;
}
