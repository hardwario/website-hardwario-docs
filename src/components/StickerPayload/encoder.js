// Minimal STICKER v2.1 uplink encoders for the docs examples.
// Mirror of the firmware wire format; verified by round-trip through app/decoder/decoder.js.

function varint(out, v) {
  v = Math.floor(v);
  while (v > 127) { out.push((v % 128) + 128); v = Math.floor(v / 128); }
  out.push(v);
}
const zz = (n) => (n >= 0 ? n * 2 : -n * 2 - 1);
function fv(out, f, v) { varint(out, f * 8); varint(out, v); }
function fb(out, f, bytes) { varint(out, f * 8 + 2); varint(out, bytes.length); out.push(...bytes); }
const r = Math.round;

export const toHex = (b) => b.map((x) => x.toString(16).padStart(2, '0')).join('');

// fPort 2 telemetry. w1 sensors: {slot, type, raw: [scaled ints or null per channel]}
export function encodeTelemetry(d) {
  const o = [];
  if (d.voltage != null) fv(o, 1, r(d.voltage * 50));
  fv(o, 2, (d.boot ? 1 : 0) | ((d.alarm_status || 0) << 1));
  if (d.temperature != null) fv(o, 3, zz(r(d.temperature * 100)));
  if (d.humidity != null) fv(o, 4, r(d.humidity * 2));
  if (d.pressure != null) fv(o, 5, r(d.pressure * 10));
  if (d.altitude != null) fv(o, 6, zz(r(d.altitude * 10)));
  if (d.illuminance != null) fv(o, 7, r(d.illuminance / 2));
  if (d.orientation != null) fv(o, 8, d.orientation);
  if (d.motion_count != null) fv(o, 9, d.motion_count);
  const pairs = [['hall_left', 18], ['hall_right', 20], ['input_a', 22], ['input_b', 24]];
  for (const [k, f] of pairs) {
    if (d[k + '_count'] != null) fv(o, f, d[k + '_count']);
    if (d[k + '_is_active'] != null) fv(o, f + 1, d[k + '_is_active'] ? 4 : 0);
  }
  if (d.accel_motion_count != null) fv(o, 26, d.accel_motion_count);
  for (const s of d._w1 || []) {
    const m = [];
    fv(m, 1, s.slot); fv(m, 2, s.type);
    let valid = 0; const raw = [];
    s.raw.forEach((v, i) => { if (v != null) { valid |= 1 << i; raw.push(zz(v)); } });
    fv(m, 11, valid >>> 0);
    const p = []; raw.forEach((v) => varint(p, v));
    fb(m, 12, p);
    fb(o, 27, m);
  }
  if (d.input_a_voltage != null) fv(o, 30, r(d.input_a_voltage * 1000));
  if (d.input_b_voltage != null) fv(o, 31, r(d.input_b_voltage * 1000));
  if (d.record_seq != null) fv(o, 32, d.record_seq);
  return [1, ...o];
}

// Alarm batch body (fPort 3, fPort 4 full / compact). ev: {slot, edge, rel, raw, rule, type, ch, stype, seq}
function batch(h, evs, compact) {
  const o = [];
  fv(o, 1, h.base); fv(o, 2, evs.length);
  for (const e of evs) {
    const m = [];
    if (!compact) { fv(m, 1, e.slot || 0); }
    fv(m, 2, e.edge); fv(m, 4, e.rel);
    if (!compact && e.raw != null) fv(m, 5, zz(e.raw));
    fv(m, 7, e.rule);
    if (!compact) { fv(m, 9, e.type); fv(m, 10, e.ch); if (e.stype != null) fv(m, 11, e.stype); }
    if (e.seq != null) fv(m, 12, e.seq);
    fb(o, 3, m);
  }
  fv(o, 4, h.synced ? 1 : 0);
  if (h.first_seq != null) fv(o, 7, h.first_seq);
  if (h.replay != null) fv(o, 8, h.replay ? 1 : 0);
  return o;
}
export const encodeAlarm = (h, evs) => [1, ...batch(h, evs, false)];
export const encodeEventsFull = (h, evs) => [1, ...batch(h, evs, false)];
export const encodeEventsCompact = (h, evs) => [2, ...batch(h, evs, true)];

// fPort 4 raw: 0x03, base u32le, flags, first_seq u32le, {rel u16le, rule|edge<<7, [delta]}
export function encodeEventsRaw(h, evs) {
  const u32 = (v) => [v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255];
  const delta = evs.some((e, i) => i > 0 && e.seq !== evs[i - 1].seq + 1);
  const o = [3, ...u32(h.base), (h.synced ? 1 : 0) | (delta ? 4 : 0), ...u32(h.first_seq)];
  evs.forEach((e, i) => {
    o.push(e.rel & 255, (e.rel >>> 8) & 255, (e.rule & 0x7f) | (e.edge ? 0x80 : 0));
    if (delta) o.push(i ? e.seq - evs[i - 1].seq : 0);
  });
  return o;
}

// ---- fPort 11 compact (LSB-first bitstream) ----
function bitWriter() {
  const b = []; let pos = 0;
  return {
    u(v, bits) { for (let i = 0; i < bits; i++, pos++) { if (!(pos & 7)) b.push(0); if (Math.floor(v / 2 ** i) % 2) b[pos >> 3] |= 1 << (pos & 7); } },
    s(v, bits) { this.u(v < 0 ? v + 2 ** bits : v, bits); },
    bytes: () => b,
  };
}
const ctTemp = (t) => (t == null ? 2047 : Math.round(t * 10 + 550));
function ctLux(lx) {
  if (lx == null) return 255;
  let best = 0, bd = Infinity;
  for (let c = 0; c < 255; c++) {
    const e = c >> 4, m = c & 15;
    let v = e >= 4 ? (16 + m) * 2 ** (e - 4) + (e >= 5 ? 2 ** (e - 5) : 0) : (16 + m) / 2 ** (4 - e);
    const d = Math.abs(Math.round((v - 1) * 2) - lx);
    if (d < bd) { bd = d; best = c; }
  }
  return best;
}
function ctHead(w, type, boot) { w.u(0, 2); w.u(type, 4); w.u(boot ? 1 : 0, 1); w.u(0, 1); }
// d: same keys as telemetry; returns array of frames (byte arrays)
export function encodeCompact(d) {
  const frames = [];
  let w = bitWriter(); ctHead(w, 0, d.boot);
  w.u(d.voltage == null ? 127 : Math.round(d.voltage * 50) - 90, 7);
  const th = d.temperature != null, pr = d.pressure != null, lx = d.illuminance != null, ac = d.orientation != null, pir = d.motion_count != null;
  w.u((th ? 1 : 0) | (pr ? 2 : 0) | (lx ? 4 : 0) | (ac ? 8 : 0) | (pir ? 16 : 0), 5);
  w.u(th ? ctTemp(d.temperature) : 2047, 11); w.u(th ? Math.round(d.humidity * 2) : 255, 8);
  w.u(pr ? Math.round(d.pressure * 10) - 3000 : 8191, 13); w.u(ctLux(lx ? d.illuminance : null), 8);
  w.u(ac ? d.orientation : 7, 3); w.u(ac ? d.accel_motion_count || 0 : 0, 12); w.u(pir ? d.motion_count : 0, 12);
  frames.push(w.bytes());
  const names = ['hall_left', 'hall_right', 'input_a', 'input_b'];
  const cm = names.reduce((m, n, i) => m | (d[n + '_count'] != null ? 1 << i : 0), 0);
  if (cm) {
    w = bitWriter(); ctHead(w, 1, d.boot); w.u(cm, 4);
    w.u(names.reduce((m, n, i) => m | (d[n + '_is_active'] ? 1 << i : 0), 0), 4);
    names.forEach((n) => w.u((d[n + '_count'] || 0) % 65536, 16));
    frames.push(w.bytes());
  }
  if (d.input_a_voltage != null || d.input_b_voltage != null) {
    w = bitWriter(); ctHead(w, 2, d.boot);
    w.u((d.input_a_voltage != null ? 1 : 0) | (d.input_b_voltage != null ? 2 : 0), 2);
    w.u(d.input_a_voltage != null ? Math.round(d.input_a_voltage * 100) : 4095, 12);
    w.u(d.input_b_voltage != null ? Math.round(d.input_b_voltage * 100) : 4095, 12);
    frames.push(w.bytes());
  }
  const w1 = d._w1 || [];
  const dal = w1.filter((s) => s.type === 2);
  if (dal.length) {
    w = bitWriter(); ctHead(w, 3, d.boot);
    w.u(dal.reduce((m, s) => m | (1 << (s.slot - 1)), 0), 4);
    for (let s = 1; s <= 4; s++) { const x = dal.find((q) => q.slot === s); w.u(x ? ctTemp(x.raw[0] / 100) : 2047, 11); }
    frames.push(w.bytes());
  }
  for (const s of w1.filter((q) => q.type === 3)) {
    const v = s.raw;
    w = bitWriter(); ctHead(w, 4, d.boot); w.u(s.slot - 1, 2);
    w.u(ctTemp(v[0] / 100), 11); w.u(v[1], 8); w.u(ctTemp(v[2] / 100), 11); w.u(ctLux(v[3]), 8); w.u(v[5], 2);
    frames.push(w.bytes());
    w = bitWriter(); ctHead(w, 5, d.boot); w.u(s.slot - 1, 2);
    w.s(Math.round(v[4] / 100), 12); [6, 7, 8].forEach((i) => w.s(Math.round(v[i] / 20), 11));
    frames.push(w.bytes());
  }
  return frames;
}

// ---- fPort 85 responses (version byte + Response) ----
export function encodeInfo(i) {
  // proto3: zero values are not on the wire
  const m = []; const nz = (f, v) => { if (v) fv(m, f, v); };
  nz(1, i.fw[0]); nz(2, i.fw[1]); nz(3, i.fw[2]); nz(4, i.build_type);
  nz(5, i.serial_number); nz(6, i.uptime_s); nz(7, i.unix_time);
  nz(8, i.debug ? 1 : 0); nz(10, i.battery); nz(11, i.reset_cause); nz(14, i.device_status);
  for (const a of i.alarms || []) { const s = []; fv(s, 1, a.slot); fv(s, 3, a.type); fv(s, 4, a.ch); fb(m, 15, s); }
  if (i.w1_state) { const p = []; i.w1_state.forEach((v) => varint(p, v)); fb(m, 19, p); }
  if (i.fault) { fv(m, 20, i.fault.reason); fv(m, 21, i.fault.pc); fv(m, 22, i.fault.lr); }
  const o = []; fb(o, 3, m);
  return [1, ...o];
}

// groups: {lorawan:{tag:val}, application:{tag:val}, sensors:{tag:val}, alarms:{tag:val}, w1:[types]}
export function encodeSettings(g) {
  const cd = [];
  const grp = (f, obj) => { if (!obj) return; const m = []; Object.keys(obj).forEach((t) => fv(m, +t, obj[t])); fb(cd, f, m); };
  grp(3, g.lorawan); grp(4, g.application); grp(5, g.sensors); grp(6, g.alarms);
  if (g.w1) { const p = []; g.w1.forEach((v) => varint(p, v)); fb(cd, 7, p); }
  const o = []; fb(o, 4, cd);
  return [1, ...o];
}

// History frame with column channels. cols: [{slot, ch, enc, scale, count}], recs: [[values]]
export function encodeHistory(h) {
  const size = { u8: 1, i16: 2, u16: 2, i32: 4, u32: 4 };
  const s = [];
  for (const rec of h.recs) {
    h.cols.forEach((c, k) => {
      let v = rec[k];
      v = v == null ? { u8: 0xff, i16: 0x7fff, u16: 0xffff, i32: 0x7fffffff, u32: 0xffffffff }[c.enc] : Math.round(c.count ? v : v * c.scale);
      if (v < 0) v += 2 ** (8 * size[c.enc]);
      for (let b = 0; b < size[c.enc]; b++) s.push(Math.floor(v / 256 ** b) & 255);
    });
  }
  const m = [];
  fv(m, 3, h.t0); fb(m, 4, s); fv(m, 6, h.interval); fv(m, 7, h.synced ? 1 : 0);
  fb(m, 10, h.cols.map((c) => c.slot * 32 + c.ch));
  if (h.w1) fb(m, 11, h.w1);
  if (h.first_ord != null) fv(m, 12, h.first_ord);
  const o = []; fb(o, 5, m);
  return [1, ...o];
}
