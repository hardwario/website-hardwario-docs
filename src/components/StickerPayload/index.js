import React, {createContext, useContext, useEffect, useMemo, useState} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import Details from '@theme/Details';
import CodeBlock from '@theme/CodeBlock';
import decoderModule from './decoder';
import * as E from './encoder';
import styles from './styles.module.css';

const decoder = decoderModule.decodeUplink ? decoderModule : decoderModule.default;
const decode = (fPort, bytes) => decoder.decodeUplink({fPort, bytes}).data;

// ---------- texts ----------
const T = {
  en: {
    bytes: 'B', frames: 'frames', decoded: 'Decoded',
    gen: 'The hex is generated from your choice with the firmware wire format and decoded by the official decoder (v2.1). Values are illustrative.',
    onboard: 'Onboard sensors', gp: 'Connected sensors – GP pin mode',
    none: 'None', inputs: 'Inputs A/B', pir: 'PIR', w1: '1-Wire',
    hint: {none: 'GP pins unused.', inputs: 'Inputs share the GP pins – 1-Wire is not available in this mode.', pir: 'PIR motion detector on the GP pins.', w1: 'Up to 4 probes per family share the bus; two slots are shown here.'},
    off: 'none', digital: 'digital', analog: 'analog 0–24 V', pulse: 'pulses (S0)', empty: 'empty',
    s: {th: 'Temperature / humidity', baro: 'Barometer', light: 'Light', accel: 'Accelerometer', hl: 'Hall left', hr: 'Hall right'},
    sum: {telemetry: 'Telemetry example', compact: 'Compact telemetry example', alarm: 'Alarm report example', events: 'Event log example', info: 'Info example', settings: 'Settings example', history: 'History replay example'},
    intro: {
      telemetry: 'Pick the onboard sensors and what is connected to the GP pins; the report (fPort 2) follows your choice.',
      compact: 'The same report at the 11 B budget (fPort 11): every group goes in its own frame.',
      alarm: 'One alarm change (fPort 3). Pick the source, the rule and the edge.',
      events: 'A live event log upload (fPort 4) in the format set by event-format.',
      info: 'The answer to get_info (fPort 85). Tick what the device has to report.',
      settings: 'The answer to get_settings (fPort 85). Tick the configuration groups to include.',
      history: 'One frame of the answer to req_history (fPort 85). Pick the stored channels and the number of records.',
    },
    src: 'Source', rule: 'Rule', edge: 'Event', high: 'above threshold', low: 'below threshold',
    srcs: {temperature: 'Temperature', humidity: 'Humidity', hall: 'Hall left', ina: 'Input A (voltage)', accel: 'Motion', w1: '1-Wire s1 (DS18B20)'},
    format: 'Format', count: 'Events', synced: 'Time synchronized', lowbat: 'Low battery event',
    info_o: {boot: 'Just booted (reset cause)', fault: 'Last fault', alarm: 'Active alarm', w1: '1-Wire slots', debug: 'Debug build', time: 'Time known'},
    set_o: {lorawan: 'Radio (region, ADR, DR)', app: 'Application (intervals)', sens: 'Sensors (cap-*)', ev: 'Event log', w1: '1-Wire slots'},
    hist_o: {temperature: 'Temperature', humidity: 'Humidity', pressure: 'Pressure', illuminance: 'Light', hall: 'Hall left count', s1: '1-Wire s1 (DS18B20)'},
    records: 'Records', msg: 'Message', payload: 'Payload example',
    names: {telemetry: 'Telemetry (fPort 2)', compact: 'Compact telemetry (fPort 11)', alarm: 'Alarm report (fPort 3)', events: 'Event log (fPort 4)', info: 'Info (fPort 85)', settings: 'Settings (fPort 85)', history: 'History replay (fPort 85)'},
    region: 'Region', dr: 'DR', budget: 'max payload', alarms: 'Alarms',
    nofit: 'Nothing fits this budget: the frame is not sent (alarm state rides in the telemetry flags).',
    nofit_ev: 'No event fits this budget: the upload waits for a higher DR.',
    split: 'Split by the payload budget of the chosen DR (no MAC commands in FOpts).',
  },
  cs: {
    bytes: 'B', frames: 'rámců', decoded: 'Dekódováno',
    gen: 'Hex se skládá z vaší volby podle formátu firmwaru a dekóduje ho oficiální dekodér (v2.1). Hodnoty jsou ilustrativní.',
    onboard: 'Čidla na desce', gp: 'Připojené senzory – režim GP pinů',
    none: 'Nic', inputs: 'Vstupy A/B', pir: 'PIR', w1: '1-Wire',
    hint: {none: 'GP piny nejsou využity.', inputs: 'Vstupy sdílí GP piny – 1-Wire v tomto režimu není k dispozici.', pir: 'PIR detektor pohybu na GP pinech.', w1: 'Sběrnice unese až 4 sondy na rodinu; zde jsou zobrazeny dva sloty.'},
    off: 'nic', digital: 'digitální', analog: 'analog 0–24 V', pulse: 'pulzy (S0)', empty: 'prázdný',
    s: {th: 'Teplota / vlhkost', baro: 'Barometr', light: 'Světlo', accel: 'Akcelerometr', hl: 'Hall vlevo', hr: 'Hall vpravo'},
    sum: {telemetry: 'Příklad telemetrie', compact: 'Příklad kompaktní telemetrie', alarm: 'Příklad alarmu', events: 'Příklad event logu', info: 'Příklad Info', settings: 'Příklad Settings', history: 'Příklad historie'},
    intro: {
      telemetry: 'Vyberte čidla na desce a co je připojeno na GP piny; report (fPort 2) se podle výběru mění.',
      compact: 'Stejný report při budgetu 11 B (fPort 11): každá skupina jde ve vlastním rámci.',
      alarm: 'Jedna změna alarmu (fPort 3). Vyberte zdroj, pravidlo a hranu.',
      events: 'Živé odeslání event logu (fPort 4) ve formátu podle event-format.',
      info: 'Odpověď na get_info (fPort 85). Zaškrtněte, co má zařízení hlásit.',
      settings: 'Odpověď na get_settings (fPort 85). Zaškrtněte skupiny konfigurace.',
      history: 'Jeden rámec odpovědi na req_history (fPort 85). Vyberte ukládané kanály a počet záznamů.',
    },
    src: 'Zdroj', rule: 'Pravidlo', edge: 'Událost', high: 'nad prahem', low: 'pod prahem',
    srcs: {temperature: 'Teplota', humidity: 'Vlhkost', hall: 'Hall vlevo', ina: 'Vstup A (napětí)', accel: 'Pohyb', w1: '1-Wire s1 (DS18B20)'},
    format: 'Formát', count: 'Událostí', synced: 'Čas synchronizován', lowbat: 'Vybitá baterie',
    info_o: {boot: 'Po bootu (reset cause)', fault: 'Poslední fault', alarm: 'Aktivní alarm', w1: '1-Wire sloty', debug: 'Debug build', time: 'Čas známý'},
    set_o: {lorawan: 'Rádio (region, ADR, DR)', app: 'Aplikace (intervaly)', sens: 'Senzory (cap-*)', ev: 'Event log', w1: '1-Wire sloty'},
    hist_o: {temperature: 'Teplota', humidity: 'Vlhkost', pressure: 'Tlak', illuminance: 'Světlo', hall: 'Hall vlevo – čítač', s1: '1-Wire s1 (DS18B20)'},
    records: 'Záznamů', msg: 'Zpráva', payload: 'Příklad payloadu',
    names: {telemetry: 'Telemetrie (fPort 2)', compact: 'Kompaktní telemetrie (fPort 11)', alarm: 'Hlášení alarmu (fPort 3)', events: 'Log událostí (fPort 4)', info: 'Info (fPort 85)', settings: 'Nastavení (fPort 85)', history: 'Přehrání historie (fPort 85)'},
    region: 'Region', dr: 'DR', budget: 'max. payload', alarms: 'Alarmů',
    nofit: 'Do tohoto budgetu se nic nevejde: rámec se neodešle (stav alarmu nese telemetrie ve flags).',
    nofit_ev: 'Do tohoto budgetu se nevejde ani jedna událost: odeslání počká na vyšší DR.',
    split: 'Rozdělení podle payload budgetu zvoleného DR (bez MAC příkazů ve FOpts).',
  },
};
function useT() {
  const {i18n: {currentLocale}} = useDocusaurusContext();
  return T[currentLocale] || T.en;
}

// ---------- shared UI ----------
// LoRaWAN max application payload per DR (regional parameters, dwell time on for AU915/AS923).
const DR_TABLE = {
  EU868: [51, 51, 51, 115, 242, 242, 242, 242],
  US915: [11, 53, 125, 242, 242],
  AU915: [0, 0, 11, 53, 125, 242, 242],
  AS923: [0, 0, 11, 53, 125, 242, 242, 242],
};
function useDr(initDr = 5) {
  const [r, setR] = useState({region: 'EU868', dr: initDr});
  const sizes = DR_TABLE[r.region];
  const dr = Math.min(r.dr, sizes.length - 1);
  return {region: r.region, dr, budget: sizes[dr], set: setR, sizes};
}
function DrControls({t, d}) {
  return (
    <div className={styles.row}>
      <span>{t.region}</span>
      <Select value={d.region} onChange={(v) => d.set({region: v, dr: Math.min(d.dr, DR_TABLE[v].length - 1)})} opts={Object.keys(DR_TABLE).map((k) => [k, k])} />
      <span>{t.dr}</span>
      <Select value={String(d.dr)} onChange={(v) => d.set({region: d.region, dr: +v})}
        opts={d.sizes.map((n, i) => [String(i), `DR${i} · ${n} ${t.bytes}`]).filter((_, i) => d.sizes[i] > 0)} />
    </div>
  );
}
const PickerCtx = createContext(null);
function Shell({t, kind, children, frames, dr, empty}) {
  const picker = useContext(PickerCtx);
  const total = frames.reduce((n, f) => n + f.bytes.length, 0);
  const n = frames.length;
  return (
    <Details open summary={<summary><b>{picker ? t.payload : t.sum[kind]}</b></summary>}>
      {picker}
      <p>{t.intro[kind]}</p>
      <div className={styles.controls}>{children}{dr && <DrControls t={t} d={dr} />}</div>
      {dr && <p className={styles.hint}>{t.split} {t.budget}: {dr.budget} {t.bytes}</p>}
      {!n && <p className={styles.hint}>{empty || t.nofit}</p>}
      {frames.map((f, i) => (
        <div key={i}>
          <CodeBlock language="text" title={`fPort ${f.port} · ${f.bytes.length} ${t.bytes}` + (n > 1 ? ` · ${i + 1}/${n}` : '')}>
            {E.toHex(f.bytes)}
          </CodeBlock>
          <CodeBlock language="json" title={t.decoded + (n > 1 ? ` · ${i + 1}/${n}` : '')}>
            {JSON.stringify(decode(f.port, f.bytes), null, 2)}
          </CodeBlock>
        </div>
      ))}
      {n > 1 && <p className={styles.hint}>{n} {t.frames}, {total} {t.bytes}</p>}
      <p className={styles.note}>{t.gen}</p>
    </Details>
  );
}
const Check = ({label, checked, onChange}) => (
  <label className={styles.check}><input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} /> {label}</label>
);
const Select = ({value, onChange, opts}) => (
  <select className={styles.select} value={value} onChange={(e) => onChange(e.target.value)}>
    {opts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
  </select>
);
function useState2(init) {
  const [s, setS] = useState(init);
  return [s, (k) => (v) => setS((p) => ({...p, [k]: v}))];
}

// ---------- telemetry (fPort 2 + compact fPort 11) ----------
const PROBE_RAW = [2365, 108, 2340, 120, 120, 0, 10, -5, 981];
function inputFields(o, ch, mode) {
  if (mode === 'digital') { o[`input_${ch}_count`] = 3; o[`input_${ch}_is_active`] = false; }
  if (mode === 'analog') o[`input_${ch}_voltage`] = ch === 'a' ? 12.04 : 4.51;
  if (mode === 'pulse') { o[`input_${ch}_count`] = 1532; o[`input_${ch}_is_active`] = false; }
}
function buildTelemetry(s) {
  const o = {voltage: 3.36, boot: false};
  if (s.th) { o.temperature = 23.65; o.humidity = 54; }
  if (s.baro) { o.pressure = 984.5; o.altitude = 243.5; }
  if (s.light) o.illuminance = 312;
  if (s.accel) o.orientation = 2;
  if (s.hl) { o.hall_left_count = 0; o.hall_left_is_active = true; }
  if (s.hr) { o.hall_right_count = 0; o.hall_right_is_active = true; }
  if (s.gp === 'inputs') { inputFields(o, 'a', s.ia); inputFields(o, 'b', s.ib); }
  if (s.gp === 'pir') o.motion_count = 7;
  if (s.gp === 'w1') {
    o._w1 = [];
    [s.w1, s.w2].forEach((x, i) => {
      if (x === 'dallas') o._w1.push({slot: i + 1, type: 2, raw: [2150]});
      if (x === 'probe') o._w1.push({slot: i + 1, type: 3, raw: PROBE_RAW});
    });
  }
  return o;
}
function SensorControls({t, s, set}) {
  const inOpts = [['off', t.off], ['digital', t.digital], ['analog', t.analog], ['pulse', t.pulse]];
  const w1Opts = [['off', t.empty], ['dallas', 'DS18B20'], ['probe', 'MACHINE PROBE']];
  return (
    <>
      <div className={styles.group}>
        <div className={styles.label}>{t.onboard}</div>
        <div className={styles.checks}>
          {Object.keys(t.s).map((k) => <Check key={k} label={t.s[k]} checked={s[k]} onChange={set(k)} />)}
        </div>
      </div>
      <div className={styles.group}>
        <div className={styles.label}>{t.gp}</div>
        <div className={styles.row}>
          <Select value={s.gp} onChange={set('gp')} opts={[['none', t.none], ['inputs', t.inputs], ['pir', t.pir], ['w1', t.w1]]} />
          {s.gp === 'inputs' && <><span>Input A</span><Select value={s.ia} onChange={set('ia')} opts={inOpts} /><span>Input B</span><Select value={s.ib} onChange={set('ib')} opts={inOpts} /></>}
          {s.gp === 'w1' && <><span>s1</span><Select value={s.w1} onChange={set('w1')} opts={w1Opts} /><span>s2</span><Select value={s.w2} onChange={set('w2')} opts={w1Opts} /></>}
        </div>
        <div className={styles.hint}>{t.hint[s.gp]}</div>
      </div>
    </>
  );
}
const TLM_DEFAULT = {th: true, baro: false, light: false, accel: true, hl: true, hr: true, gp: 'none', ia: 'digital', ib: 'off', w1: 'dallas', w2: 'off'};

export function TelemetryExample() {
  const t = useT(); const [s, set] = useState2(TLM_DEFAULT);
  const dr = useDr();
  const frames = useMemo(() => E.encodeTelemetryFrames(buildTelemetry(s), dr.budget), [s, dr.budget]);
  return <Shell t={t} kind="telemetry" frames={frames} dr={dr}><SensorControls t={t} s={s} set={set} /></Shell>;
}
export function CompactExample() {
  const t = useT(); const [s, set] = useState2({...TLM_DEFAULT, baro: true, light: true, hr: false});
  const frames = useMemo(() => {
    const d = buildTelemetry(s); d.voltage = 3.0;
    return E.encodeCompact(d).map((bytes) => ({port: 11, bytes}));
  }, [s]);
  return <Shell t={t} kind="compact" frames={frames}><SensorControls t={t} s={s} set={set} /></Shell>;
}

// ---------- alarm (fPort 3) ----------
// [slot, channel index, sensor type, scale, value high, value low, state?]
const ALARM_SRC = {
  temperature: [0, 0, null, 100, 2660, 1850, false], humidity: [0, 1, null, 2, 163, 40, false],
  hall: [0, 5, null, 1, 1, 1, true], ina: [0, 11, null, 1000, 18200, 2100, false],
  accel: [0, 17, null, 1, 1, 1, true], w1: [1, 0, 2, 100, 3120, -450, false],
};
export function AlarmExample() {
  const t = useT(); const [s, set] = useState2({src: 'temperature', type: 'high', edge: 'activate', n: '1'});
  const dr = useDr();
  const frames = useMemo(() => {
    const [slot, ch, stype, , hi, lo, state] = ALARM_SRC[s.src];
    const deact = s.edge === 'deactivate';
    const type = state ? 3 : s.type === 'high' ? 2 : 1;
    const raw = state ? (deact ? 0 : 1) : s.type === 'high' ? hi : lo;
    const evs = [];
    for (let i = 0; i < +s.n; i++) evs.push({slot, edge: deact ? 1 : 0, rel: 10 + i * 30, raw, rule: 3 + i, type, ch, stype});
    return E.encodeAlarmFrames({base: 1780000000, synced: true}, evs, dr.budget);
  }, [s, dr.budget]);
  const state = ALARM_SRC[s.src][6];
  return (
    <Shell t={t} kind="alarm" frames={frames} dr={dr}>
      <div className={styles.row}>
        <span>{t.src}</span><Select value={s.src} onChange={set('src')} opts={Object.entries(t.srcs)} />
        {!state && <><span>{t.rule}</span><Select value={s.type} onChange={set('type')} opts={[['high', t.high], ['low', t.low]]} /></>}
        <span>{t.edge}</span><Select value={s.edge} onChange={set('edge')} opts={[['activate', 'activate'], ['deactivate', 'deactivate']]} />
        <span>{t.alarms}</span><Select value={s.n} onChange={set('n')} opts={[['1', '1'], ['2', '2'], ['4', '4']]} />
      </div>
    </Shell>
  );
}

// ---------- event log (fPort 4, live) ----------
export function EventLogExample() {
  const t = useT(); const [s, set] = useState2({fmt: 'full', n: '3', synced: true, lowbat: false});
  const dr = useDr();
  const frames = useMemo(() => {
    const n = +s.n; const raw = s.fmt === 'raw';
    const evs = [];
    for (let i = 0; i < n; i++) evs.push({slot: 0, edge: i % 2, rel: i * 5, raw: i % 2 ? 0 : 1, rule: 0, type: 3, ch: 17, seq: 70 + i});
    if (s.lowbat) evs.push({slot: 0, edge: 0, rel: n * 5, rule: raw ? 126 : 254, type: 3, ch: 255, seq: 70 + n});
    const h = {base: s.synced ? 1780000000 : 10, synced: s.synced, first_seq: 70, replay: false};
    return E.encodeEventFrames(s.fmt, h, evs, dr.budget);
  }, [s, dr.budget]);
  return (
    <Shell t={t} kind="events" frames={frames} dr={dr} empty={t.nofit_ev}>
      <div className={styles.row}>
        <span>{t.format}</span>
        <div className={styles.seg}>
          {['full', 'compact', 'raw'].map((f) => (
            <button key={f} type="button" className={s.fmt === f ? styles.on : ''} onClick={() => set('fmt')(f)}>{f}</button>
          ))}
        </div>
        <span>{t.count}</span><Select value={s.n} onChange={set('n')} opts={[['1', '1'], ['2', '2'], ['3', '3'], ['5', '5'], ['10', '10'], ['20', '20']]} />
        <Check label={t.synced} checked={s.synced} onChange={set('synced')} />
        <Check label={t.lowbat} checked={s.lowbat} onChange={set('lowbat')} />
      </div>
    </Shell>
  );
}

// ---------- info (fPort 85) ----------
export function InfoExample() {
  const t = useT(); const [s, set] = useState2({boot: false, fault: false, alarm: false, w1: false, debug: false, time: true});
  const dr = useDr();
  const frames = useMemo(() => {
    let status = 0;
    if (s.alarm) status |= 3;
    if (!s.time) status |= 1 << 16;
    return E.encodeInfoFrames({
      fw: [2, 1, 0], build_type: 0, debug: s.debug, serial_number: 2162165146,
      uptime_s: s.boot ? 8 : 86400, unix_time: s.time ? 1780000000 : 0, battery: 3062,
      reset_cause: s.boot ? 8 : 0, device_status: status,
      alarms: s.alarm ? [{slot: 0, type: 2, ch: 0}] : [],
      w1_state: s.w1 ? [1, 2, 0, 0] : null,
      fault: s.fault ? {reason: 35, pc: 0x08012a4c, lr: 0x0800f1e3} : null,
    }, dr.budget);
  }, [s, dr.budget]);
  return (
    <Shell t={t} kind="info" frames={frames} dr={dr} empty="BUDGET_TOO_SMALL">
      <div className={styles.checks3}>{Object.keys(t.info_o).map((k) => <Check key={k} label={t.info_o[k]} checked={s[k]} onChange={set(k)} />)}</div>
    </Shell>
  );
}

// ---------- settings (fPort 85) ----------
export function SettingsExample() {
  const t = useT(); const [s, set] = useState2({lorawan: false, app: true, sens: true, ev: false, w1: true});
  const dr = useDr();
  const frames = useMemo(() => E.encodeSettingsFrames({
    lorawan: s.lorawan ? {1: 0, 3: 0, 4: 1, 15: 1, 16: 0} : null,
    application: s.app ? {2: 0, 3: 300, 4: 0} : null,
    sensors: s.sens ? {1: 0, 2: 0, 5: 0, 6: 0, 8: 0, 9: 0, 22: 1, 27: 0, 28: 0, 29: 0} : null,
    alarms: s.ev ? {22: 1, 23: 1, 24: 1, 27: 25, 28: 0, 25: 20, 26: 3600} : null,
    w1: s.w1 ? [0, 0, 0, 0] : null,
  }, dr.budget), [s, dr.budget]);
  return (
    <Shell t={t} kind="settings" frames={frames} dr={dr}>
      <div className={styles.checks3}>{Object.keys(t.set_o).map((k) => <Check key={k} label={t.set_o[k]} checked={s[k]} onChange={set(k)} />)}</div>
    </Shell>
  );
}

// ---------- history (fPort 85) ----------
// [slot, ch, enc, scale, count, values per record]
const HIST_CH = {
  temperature: [0, 0, 'i16', 100, false, [23.5, 23.6, 23.4, 23.2, 23.1, 23.3, 23.6, 23.8]],
  humidity: [0, 1, 'u8', 2, false, [41, 41.5, 42, 42.5, 43, 42.5, 42, 41.5]],
  pressure: [0, 2, 'u16', 10, false, [984.5, 984.4, 984.6, 984.7, 984.5, 984.3, 984.2, 984.4]],
  illuminance: [0, 3, 'u16', 0.5, false, [312, 310, 296, 280, 0, 0, 120, 312]],
  hall: [0, 6, 'u32', 1, true, [4, 4, 5, 7, 7, 8, 8, 9]],
  s1: [1, 0, 'i16', 100, false, [21.5, 21.5, 21.4, null, 21.3, 21.3, 21.2, 21.2]],
};
export function HistoryExample() {
  const t = useT(); const [s, set] = useState2({temperature: true, humidity: true, pressure: false, illuminance: false, hall: false, s1: false, n: '2', synced: true});
  const dr = useDr();
  const frames = useMemo(() => {
    const keys = Object.keys(HIST_CH).filter((k) => s[k]);
    if (!keys.length) keys.push('temperature');
    const cols = keys.map((k) => { const [slot, ch, enc, scale, count] = HIST_CH[k]; return {slot, ch, enc, scale, count}; });
    const recs = [];
    for (let j = 0; j < +s.n; j++) recs.push(keys.map((k) => HIST_CH[k][5][j]));
    return E.encodeHistoryFrames({t0: 1780000000, interval: 300, synced: s.synced, first_ord: 120, cols, recs, w1: s.s1 ? [2, 0, 0, 0] : null}, dr.budget);
  }, [s, dr.budget]);
  return (
    <Shell t={t} kind="history" frames={frames} dr={dr}>
      <div className={styles.checks3}>{Object.keys(t.hist_o).map((k) => <Check key={k} label={t.hist_o[k]} checked={s[k]} onChange={set(k)} />)}</div>
      <div className={styles.row}>
        <span>{t.records}</span><Select value={s.n} onChange={set('n')} opts={[['1', '1'], ['2', '2'], ['4', '4'], ['8', '8']]} />
        <Check label={t.synced} checked={s.synced} onChange={set('synced')} />
      </div>
    </Shell>
  );
}

// ---------- one explorer for all message types ----------
const EXAMPLES = [
  ['telemetry', 'example-telemetry', TelemetryExample],
  ['compact', 'example-compact', CompactExample],
  ['alarm', 'example-alarm', AlarmExample],
  ['events', 'example-event-log', EventLogExample],
  ['info', 'example-info', InfoExample],
  ['settings', 'example-settings', SettingsExample],
  ['history', 'example-history', HistoryExample],
];
export function PayloadExplorer() {
  const t = useT();
  const links = useBrokenLinks();
  EXAMPLES.forEach(([, id]) => links.collectAnchor(id));
  const [kind, setKind] = useState('telemetry');
  useEffect(() => {
    // Links like #example-alarm (the message table) pick the example.
    const pick = () => {
      const e = EXAMPLES.find(([, id]) => '#' + id === window.location.hash);
      if (e) setKind(e[0]);
    };
    pick();
    window.addEventListener('hashchange', pick);
    return () => window.removeEventListener('hashchange', pick);
  }, []);
  const Cur = EXAMPLES.find(([k]) => k === kind)[2];
  const picker = (
    <div className={styles.row}>
      <span><b>{t.msg}</b></span>
      <Select value={kind} onChange={setKind} opts={EXAMPLES.map(([k]) => [k, t.names[k]])} />
    </div>
  );
  return (
    <div>
      {EXAMPLES.map(([, id]) => <span key={id} id={id} />)}
      <PickerCtx.Provider value={picker}><Cur key={kind} /></PickerCtx.Provider>
    </div>
  );
}
