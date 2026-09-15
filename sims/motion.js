// motionlight.ino: light for movement, off 30 s after the last one.
const HOLD_MS = 30000, WARMUP_MS = 30000, PULSE_MS = 3000, WIDTH = 200, HEIGHT = 120;

export default {
  speed: 5,
  note: 'Time runs 5 times faster here. Move the pointer through the room, or let someone walk through.',
  controls: [
    { type: 'buttons', id: 'walk', label: 'Someone', items: [['go', 'Walks through the room']] },
    { type: 'switch', id: 'ldr', label: 'Light sensor connected', value: false },
    { type: 'range', id: 'day', label: 'Daylight', min: 0, max: 100, value: 10, unit: '%' },
  ],
  create: () => ({ uptime: 24000, person: [150, 80], walking: null, movedAt: -1e9, light: false, lastMotion: 0, log: ['Warming up for 30 seconds.'], ready: false, pir: false }),
  step(s, c, dt, now) {
    s.uptime += dt * 1000;
    if (s.walking !== null) {
      s.walking += dt / 14;
      s.person = [-12 + s.walking * (WIDTH + 24), 74 + Math.sin(s.walking * 9) * 10];
      s.movedAt = now;
      if (s.walking >= 1) s.walking = null;
    }
    const inRoom = s.person[0] > 0 && s.person[0] < WIDTH;
    s.pir = inRoom && now - s.movedAt < PULSE_MS;
    if (s.uptime < WARMUP_MS) return;
    if (!s.ready) { s.ready = true; s.log.push('Ready.'); }
    if (s.pir) {
      s.lastMotion = now;
      if (!s.light && (!c.ldr || c.day * 10.23 < 400)) { s.light = true; s.log.push('Movement: light on'); }
    } else if (s.light && now - s.lastMotion >= HOLD_MS) { s.light = false; s.log.push('Quiet: light off'); }
  },
  act: { walk: (s) => { if (s.walking === null) s.walking = 0; } },
  outputs: (s) => [['Motion sensor', s.pir ? 'movement' : 'quiet'], ['Light', s.light, '#e0b13c']],
  mount(stage, { floor, serial }, s, c) {
    const view = floor(stage, WIDTH, HEIGHT, 'A room with a lamp, seen from above');
    const print = serial(stage);
    view.canvas.onpointermove = (event) => { if (s.walking === null) { s.person = view.toWorld(event); s.movedAt = s.clock; } };
    return (now) => {
      s.clock = now;
      while (s.log.length) print(s.log.shift());
      view.draw((g) => {
        const base = 34 + c.day * 1.9;
        g.fillStyle = `rgb(${base},${base + 1},${base + 5})`;
        g.fillRect(0, 0, WIDTH, HEIGHT);
        if (s.light) {
          const glow = g.createRadialGradient(100, 34, 2, 100, 34, 130);
          glow.addColorStop(0, 'rgba(255,236,178,.95)');
          glow.addColorStop(0.4, 'rgba(255,221,140,.55)');
          glow.addColorStop(1, 'rgba(255,214,120,.1)');
          g.fillStyle = glow;
          g.fillRect(0, 0, WIDTH, HEIGHT);
        }
        g.fillStyle = s.light ? '#fff6d8' : '#8a8d94';
        g.beginPath();
        g.arc(100, 34, 5, 0, 7);
        g.fill();
        g.fillStyle = s.light || c.day > 45 ? '#121317' : '#c9ccd3';
        const [x, y] = s.person;
        g.beginPath();
        g.ellipse(x, y, 8, 4.6, 0, 0, 7);
        g.fill();
        g.beginPath();
        g.arc(x, y - 1, 3.6, 0, 7);
        g.fill();
      });
    };
  },
};
