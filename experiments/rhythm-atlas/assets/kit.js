/* General MIDI percussion on channel 10. Sound and file share a 480 PPQ score. */
const rhythmKit = (() => {
  const ppq = 480;
  const endTick = 16 * ppq;
  const notes = {kick:36, snare:38, hat:42, open:46, rim:37};
  const rate = 24000;
  const tau = 2 * Math.PI;
  const samples = new Map();

  function score(pattern) {
    const hits = pattern.hits.filter(h => Object.hasOwn(notes, h.drum) &&
      Number.isFinite(h.beat) && h.beat >= 0 && h.beat < 16).map(h => {
      const start = Math.min(endTick - 1, Math.round(h.beat * ppq));
      const length = Math.max(1, Math.round((h.len > 0 ? h.len : .20) * ppq));
      return {drum:h.drum, note:notes[h.drum], start,
        end:Math.min(endTick, start + length), vel:Math.min(127, Math.max(1, Math.round(h.vel || 80)))};
    }).sort((a,b) => a.start - b.start || a.note - b.note);

    // Truncate overlapping strikes of the same voice. A simultaneous closed hat
    // owns the choke group. Hanging notes are released on the loop seam.
    const closed = new Set(hits.filter(h => h.drum === 'hat').map(h => h.start));
    const nextNote = new Map();
    let nextClosed = endTick;
    for (let i = hits.length - 1; i >= 0; i--) {
      const h = hits[i];
      h.end = Math.min(h.end, nextNote.get(h.note) ?? endTick);
      if (h.drum === 'hat') nextClosed = h.start;
      if (h.drum === 'open') h.end = Math.min(h.end, closed.has(h.start) ? h.start : nextClosed);
      nextNote.set(h.note, h.start);
    }
    return hits.filter(h => h.end > h.start);
  }

  function voice(drum, layer) {
    const key = drum + layer;
    if (samples.has(key)) return samples.get(key);
    const length = {kick:.52, snare:.38, hat:.12, open:1.20, rim:.19}[drum];
    const out = new Float32Array(Math.ceil(length * rate));
    let random = 29729 + notes[drum] * 479 + layer * 101, previous = 0, band = 0;
    for (let n = 0; n < out.length; n++) {
      const t = n / rate;
      random = (Math.imul(random, 1664525) + 1013904223) >>> 0;
      const white = random / 2147483648 - 1;
      const high = .5 * (white - previous);
      previous = white;
      band += .48 * (white - band);
      let value;
      if (drum === 'kick') {
        const sweep = 47 * t + (3.2 + layer * .48) * (1 - Math.exp(-39 * t));
        value = .66 * Math.sin(tau * sweep) * Math.exp(-10.5*t) +
          .22 * high * Math.exp(-160*t);
      } else if (drum === 'snare') {
        const body = Math.sin(tau * (168*t + .61*(1-Math.exp(-55*t))));
        value = .26 * body * Math.exp(-22*t) +
          (.44+.055*layer) * (band + high) * Math.exp(-15*t);
      } else if (drum === 'rim') {
        value = (.34*Math.sin(tau*622*t) + .23*Math.sin(tau*1475*t)) *
          Math.exp(-52*t) + .26*high*Math.exp(-132*t);
      } else {
        const metal = Math.sin(tau*4361*t) * Math.sin(tau*2843*t);
        const decay = drum === 'open' ? 4.6 : 58;
        value = (.48*high + (.11 + layer*.017)*metal) * Math.exp(-decay*t);
      }
      out[n] = value * Math.min(1, n/9, (out.length-n)/72);
    }
    samples.set(key, out);
    return out;
  }

  function render(ctx, pattern, bpm) {
    if (!(bpm > 0 && Number.isFinite(bpm))) throw Error('BPMが不正です');
    const samplesPerTick = 60 * rate / (bpm * ppq);
    const out = ctx.createBuffer(1, Math.round(endTick * samplesPerTick), rate);
    const data = out.getChannelData(0);
    for (const hit of score(pattern)) {
      const start = Math.round(hit.start * samplesPerTick);
      const wave = voice(hit.drum, hit.vel < 52 ? 0 : hit.vel < 93 ? 1 : 2);
      const count = Math.min(wave.length, data.length-start, Math.round(hit.end*samplesPerTick)-start);
      const level = .80 * Math.pow(hit.vel/127, 1.20);
      for (let n = 0; n < count; n++) data[start+n] += wave[n]*level*Math.min(1,(count-n)/65);
    }
    return out;
  }

  function variable(n) {
    const bytes = [n & 127];
    for (n >>>= 7; n; n >>>= 7) bytes.unshift((n & 127) | 128);
    return bytes;
  }

  function midi(pattern,bpm) {
    const tempo = Math.round(60000000/bpm);
    if (!(tempo >= 1 && tempo <= 0xffffff)) throw Error('MIDIに記録できないBPMです');
    const track = [0,255,81,3,tempo>>>16,(tempo>>>8)&255,tempo&255,0,255,88,4,4,2,24,8];
    const events = [];
    for (const h of score(pattern)) {
      events.push([h.start,0x99,h.note,h.vel],[h.end,0x89,h.note,0]);
    }
    events.sort((a,b)=>a[0]-b[0] || a[1]-b[1] || a[2]-b[2]);
    let tick = 0;
    for (const [at,code,note,velocity] of events) {
      track.push(...variable(at-tick),code,note,velocity);
      tick = at;
    }
    track.push(...variable(endTick-tick),255,47,0);
    const n = track.length;
    return new Uint8Array([77,84,104,100,0,0,0,6,0,0,0,1,ppq>>>8,ppq&255,
      77,84,114,107,n>>>24,(n>>>16)&255,(n>>>8)&255,n&255,...track]);
  }
  return {render,midi};
})();

function renderKit(ctx,pattern,bpm){return rhythmKit.render(ctx,pattern,bpm)}
function encodeMidi(pattern,bpm){return rhythmKit.midi(pattern,bpm)}
