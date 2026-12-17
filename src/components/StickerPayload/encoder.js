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

// fPort 2 telemetry as firmware groups (priority order), each a list of [field, bytes].
function telemetryGroups(d) {
  const G = [];
  const f = (n, v) => { const o = []; fv(o, n, v); return [n, o]; };
  const add = (items) => { items = items.filter(Boolean); if (items.length) G.push(items); };
  add([d.voltage != null && f(1, r(d.voltage * 50)), f(2, (d.boot ? 1 : 0) | ((d.alarm_status || 0) << 1)),
    d.record_seq != null && f(32, d.record_seq)]);
  add([d.temperature != null && f(3, zz(r(d.temperature * 100))), d.humidity != null && f(4, r(d.humidity * 2))]);
  add([d.pressure != null && f(5, r(d.pressure * 10)), d.altitude != null && f(6, zz(r(d.altitude * 10)))]);
  add([d.illuminance != null && f(7, r(d.illuminance / 2))]);
  add([d.orientation != null && f(8, d.orientation), d.accel_motion_count != null && f(26, d.accel_motion_count)]);
  add([d.motion_count != null && f(9, d.motion_count)]);
  [['hall_left', 18], ['hall_right', 20], ['input_a', 22, 30], ['input_b', 24, 31]].forEach(([k, n, vf]) => add([
    d[k + '_count'] != null && f(n, d[k + '_count']),
    d[k + '_is_active'] != null && f(n + 1, d[k + '_is_active'] ? 4 : 0),
    vf && d[k + '_voltage'] != null && f(vf, r(d[k + '_voltage'] * 1000)),
  ]));
  return G;
}
function w1Item(s) {
  const m = [];
  fv(m, 1, s.slot); fv(m, 2, s.type);
  let valid = 0; const p = [];
  s.raw.forEach((v, i) => { if (v != null) { valid |= 1 << i; varint(p, zz(v)); } });
  fv(m, 11, valid >>> 0); fb(m, 12, p);
  const o = []; fb(o, 27, m); return [27, o];
}
function telemetryMsg(items, pi, pc) {
  const o = [];
  items.slice().sort((x, y) => x[0] - y[0]).forEach((it) => o.push(...it[1]));
  if (pc != null) { fv(o, 28, pi); fv(o, 29, pc); }
  return o;
}
// Returns frames [{port, bytes}] for payload budget `budget` (LoRaWAN max app payload).
export function encodeTelemetryFrames(d, budget = 242) {
  if (budget < 20) return encodeCompact(d).map((b) => ({ port: 11, bytes: b }));
  const cap = Math.min(242, budget) - 1;
  let groups = telemetryGroups(d);
  let w1 = (d._w1 || []).map(w1Item);
  const all = [...groups.flat(), ...w1];
  if (telemetryMsg(all).length <= cap) return [{ port: 2, bytes: [1, ...telemetryMsg(all)] }];
  const fits = (items) => telemetryMsg(items, 127, 127).length <= cap;
  const pages = [];
  while (groups.length || w1.length) {
    const page = []; const rest = [];
    for (const g of groups) { if (fits([...page, ...g])) page.push(...g); else rest.push(g); }
    groups = rest;
    while (w1.length && fits([...page, w1[0]])) page.push(w1.shift());
    if (!page.length) {
      if (groups.length) {
        const g = groups.shift(); const left = [];
        for (const it of g) { if (fits([...page, it])) page.push(it); else if (fits([it])) left.push(it); }
        if (left.length) groups.unshift(left);
      } else if (w1.length) { w1.shift(); continue; }
    }
    if (page.length) pages.push(page);
  }
  return pages.map((p, i) => ({ port: 2, bytes: [1, ...telemetryMsg(p, i, pages.length)] }));
}
export const encodeTelemetry = (d) => encodeTelemetryFrames(d)[0].bytes;

// Alarm batch body (fPort 3, fPort 4 full / compact). ev: {slot, edge, rel, raw, rule, type, ch, stype, seq}
// Plain proto3 fields are omitted when zero; seq only where the +1 run breaks.
function batch(h, evs, compact, pi, pc) {
  const o = []; const nz = (m, f, v) => { if (v) fv(m, f, v); };
  nz(o, 1, h.base); nz(o, 2, h.total != null ? h.total : evs.length);
  evs.forEach((e, i) => {
    const m = [];
    if (!compact) nz(m, 1, e.slot);
    nz(m, 2, e.edge); nz(m, 4, e.rel);
    if (!compact && e.raw != null) fv(m, 5, zz(e.raw));
    nz(m, 7, e.rule);
    if (!compact) { nz(m, 9, e.type); nz(m, 10, e.ch); if (e.slot && e.stype != null) fv(m, 11, e.stype); }
    if (e.seq != null && i > 0 && e.seq !== evs[i - 1].seq + 1) fv(m, 12, e.seq);
    fb(o, 3, m);
  });
  if (h.synced != null) fv(o, 4, h.synced ? 1 : 0);
  if (pc != null) { fv(o, 5, pi); fv(o, 6, pc); }
  if (evs.length && evs[0].seq != null) fv(o, 7, evs[0].seq);
  if (h.replay) { fv(o, 8, 1); if (h.oldest_seq != null) fv(o, 9, h.oldest_seq); }
  return o;
}
export const encodeAlarm = (h, evs) => [1, ...batch(h, evs, false)];
export const encodeEventsFull = (h, evs) => [1, ...batch({ synced: false, ...h }, evs, false)];
export const encodeEventsCompact = (h, evs) => [2, ...batch({ synced: false, ...h }, evs, true)];

// Greedy event split: as many events per page as fit `cap` (page fields bounded by 127).
function splitEvents(evs, cap, maxPer, enc) {
  if (enc(evs).length <= cap && evs.length <= maxPer) return [enc(evs)];
  const pages = []; let i = 0;
  while (i < evs.length) {
    let k = Math.min(maxPer, evs.length - i);
    while (k > 0 && enc(evs.slice(i, i + k), 127, 127).length > cap) k--;
    if (!k) return pages.length ? pages : null; // nothing fits
    pages.push([i, k]); i += k;
  }
  return pages.map(([s, k], j) => enc(evs.slice(s, s + k), j, pages.length));
}
// fPort 3 alarm detail. Returns frames or [] when no event fits (11 B tier).
export function encodeAlarmFrames(h, evs, budget = 242) {
  const cap = Math.min(64, budget);
  const p = splitEvents(evs, cap, Infinity, (e, pi, pc) => [1, ...batch({ ...h, total: evs.length }, e, false, pi, pc)]);
  return (p || []).map((b) => ({ port: 3, bytes: b }));
}
// fPort 4 event log in `mode` full|compact|raw.
export function encodeEventFrames(mode, h, evs, budget = 242) {
  const cap = Math.min(64, budget);
  let p;
  if (mode === 'raw') {
    const hdr = 10 + (h.replay ? 4 : 0);
    p = [];
    for (let i = 0; i < evs.length;) {
      const per = 3 + (evs.slice(i).some((e, j, a) => j > 0 && e.seq !== a[j - 1].seq + 1) ? 1 : 0);
      let k = Math.min(evs.length - i, Math.floor((cap - hdr) / per));
      while (k > 0 && encodeEventsRaw({ ...h, first_seq: evs[i].seq }, evs.slice(i, i + k)).length > cap) k--;
      if (k <= 0) break;
      p.push(encodeEventsRaw({ ...h, first_seq: evs[i].seq }, evs.slice(i, i + k))); i += k;
    }
  } else {
    const c = mode === 'compact';
    p = splitEvents(evs, cap, 8, (e, pi, pc) => [c ? 2 : 1, ...batch({ synced: false, ...h, total: evs.length }, e, c, pi, pc)]) || [];
  }
  return p.map((b) => ({ port: 4, bytes: b }));
}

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

// ---- fPort 85 responses (version byte + Response), greedy item paging (#425) ----
// Response: seq 1, body, page_index 12, page_count 13. A page fits when 1 + size <= cap.
function response(body, pi, pc) { const o = []; body(o); if (pc != null) { fv(o, 12, pi); fv(o, 13, pc); } return [1, ...o]; }
function pageItems(items, build, budget) {
  const cap = budget;
  if (build(items).length <= cap) return [build(items)];
  const pages = [[]];
  for (const it of items) {
    const cur = pages[pages.length - 1];
    if (build([...cur, it], 127, 127).length <= cap) cur.push(it);
    else if (build([it], 127, 127).length <= cap) pages.push([it]);
  }
  return pages.filter((p) => p.length).map((p, i, a) => build(p, i, a.length));
}

function infoItems(i) {
  const it = []; const nz = (f, v) => { if (v) it.push((m) => fv(m, f, v)); };
  nz(1, i.fw[0]); nz(2, i.fw[1]); nz(3, i.fw[2]); nz(4, i.build_type);
  nz(5, i.serial_number); nz(6, i.uptime_s); nz(7, i.unix_time);
  nz(8, i.debug ? 1 : 0); nz(10, i.battery); nz(11, i.reset_cause); nz(14, i.device_status);
  for (const a of i.alarms || []) it.push((m) => { const s = []; fv(s, 1, a.slot); fv(s, 3, a.type); fv(s, 4, a.ch); fb(m, 15, s); });
  if (i.w1_state) it.push((m) => { const p = []; i.w1_state.forEach((v) => varint(p, v)); fb(m, 19, p); });
  if (i.fault) { it.push((m) => fv(m, 20, i.fault.reason)); it.push((m) => fv(m, 21, i.fault.pc)); it.push((m) => fv(m, 22, i.fault.lr)); }
  return it;
}
const infoBuild = (items, pi, pc) => response((o) => { const m = []; items.forEach((f) => f(m)); fb(o, 3, m); }, pi, pc);
export const encodeInfo = (i) => infoBuild(infoItems(i));
export const encodeInfoFrames = (i, budget = 242) => pageItems(infoItems(i), infoBuild, budget).map((b) => ({ port: 85, bytes: b }));

// groups: {lorawan:{tag:val}, application:{tag:val}, sensors:{tag:val}, alarms:{tag:val}, w1:[types]}
const SET_GRP = { lorawan: 3, application: 4, sensors: 5, alarms: 6 };
function settingsItems(g) {
  const it = [];
  Object.keys(SET_GRP).forEach((k) => { if (g[k]) Object.keys(g[k]).forEach((t) => it.push({ f: SET_GRP[k], t: +t, v: g[k][t] })); });
  if (g.w1) it.push({ f: 7, w1: g.w1 });
  return it;
}
const settingsBuild = (items, pi, pc) => response((o) => {
  const cd = [];
  [3, 4, 5, 6].forEach((f) => { const m = []; items.filter((x) => x.f === f).forEach((x) => fv(m, x.t, x.v)); if (items.some((x) => x.f === f)) fb(cd, f, m); });
  const w = items.find((x) => x.f === 7); if (w) { const p = []; w.w1.forEach((v) => varint(p, v)); fb(cd, 7, p); }
  fb(o, 4, cd);
}, pi, pc);
export const encodeSettings = (g) => settingsBuild(settingsItems(g));
export const encodeSettingsFrames = (g, budget = 242) => pageItems(settingsItems(g), settingsBuild, budget).map((b) => ({ port: 85, bytes: b }));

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
  if (h.frame_count > 1) { fv(m, 1, h.frame_index); fv(m, 2, h.frame_count); }
  fv(m, 3, h.t0); fb(m, 4, s); fv(m, 6, h.interval); fv(m, 7, h.synced ? 1 : 0);
  fb(m, 10, h.cols.map((c) => c.slot * 32 + c.ch));
  if (h.w1) fb(m, 11, h.w1);
  if (h.first_ord != null) fv(m, 12, h.first_ord);
  const o = []; fb(o, 5, m);
  return [1, ...o];
}
// Records split over frames: as many whole records per frame as fit the budget.
export function encodeHistoryFrames(h, budget = 242) {
  const n = h.recs.length;
  let k = n;
  while (k > 0 && encodeHistory({ ...h, recs: h.recs.slice(0, k), frame_index: 127, frame_count: k < n ? 127 : 1 }).length > budget) k--;
  if (!k) return [];
  const cnt = Math.ceil(n / k); const out = [];
  for (let j = 0; j < cnt; j++) out.push({ port: 85, bytes: encodeHistory({ ...h, recs: h.recs.slice(j * k, j * k + k),
    t0: h.t0 + j * k * h.interval, first_ord: h.first_ord != null ? h.first_ord + j * k : undefined, frame_index: j, frame_count: cnt }) });
  return out;
}
