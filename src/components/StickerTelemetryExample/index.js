import React, {useMemo, useState} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './styles.module.css';

// Static UI texts per locale (EN default).
const T = {
  en: {
    onboard: 'Onboard sensors',
    gp: 'Connected sensors – GP pin mode',
    none: 'None', inputs: 'Inputs A/B', pir: 'PIR', w1: '1-Wire',
    hint: {
      none: 'GP pins unused.',
      inputs: 'Inputs share the GP pins – 1-Wire is not available in this mode.',
      pir: 'PIR motion detector on the GP pins.',
      w1: 'Up to 4 probes per family share the bus; two slots are shown here.',
    },
    off: 'none', digital: 'digital', analog: 'analog 0–24 V', pulse: 'pulses (S0)',
    empty: 'empty', fields: 'fields', copy: 'Copy', copied: 'Copied',
    note: 'Illustrative values; field set matches the v2.1.0 decoder output (fPort 2).',
    s: {th: 'Temperature / humidity', baro: 'Barometer', light: 'Light', accel: 'Accelerometer', hl: 'Hall left', hr: 'Hall right'},
  },
  cs: {
    onboard: 'Čidla na desce',
    gp: 'Připojené senzory – režim GP pinů',
    none: 'Nic', inputs: 'Vstupy A/B', pir: 'PIR', w1: '1-Wire',
    hint: {
      none: 'GP piny nejsou využity.',
      inputs: 'Vstupy sdílí GP piny – 1-Wire v tomto režimu není k dispozici.',
      pir: 'PIR detektor pohybu na GP pinech.',
      w1: 'Sběrnice unese až 4 sondy na rodinu; zde jsou zobrazeny dva sloty.',
    },
    off: 'nic', digital: 'digitální', analog: 'analog 0–24 V', pulse: 'pulzy (S0)',
    empty: 'prázdný', fields: 'polí', copy: 'Kopírovat', copied: 'Zkopírováno',
    note: 'Hodnoty jsou ilustrativní; pole odpovídají výstupu dekodéru v2.1.0 (fPort 2).',
    s: {th: 'Teplota / vlhkost', baro: 'Barometr', light: 'Světlo', accel: 'Akcelerometr', hl: 'Hall vlevo', hr: 'Hall vpravo'},
  },
};

const DALLAS = {slot: 0, type: 2, type_name: 'dallas', values: {temperature: 21.5}, units: {temperature: 'degC'}};
const PROBE = {
  slot: 0, type: 3, type_name: 'machine-probe',
  values: {temperature: 23.65, humidity: 54, 'temperature-aux': 23.4, illuminance: 120, 'magnetic-field': 0.12, tilt: 0, 'accel-x': 0.1, 'accel-y': -0.05, 'accel-z': 9.81},
  units: {temperature: 'degC', humidity: '%RH', 'temperature-aux': 'degC', illuminance: 'lx', 'magnetic-field': 'mT', tilt: 'bool', 'accel-x': 'm/s2', 'accel-y': 'm/s2', 'accel-z': 'm/s2'},
};

function inputFields(o, ch, mode) {
  if (mode === 'digital') { o[`input_${ch}_is_active`] = false; o[`input_${ch}_count`] = 3; }
  if (mode === 'analog') o[`input_${ch}_voltage`] = ch === 'a' ? 12.04 : 4.51;
  if (mode === 'pulse') o[`input_${ch}_count`] = 1532;
}

function build(s) {
  const o = {voltage: 3.05, boot: false, alarm_status: 0, alarm_status_flags: []};
  if (s.th) { o.temperature = 22.61; o.humidity = 41.2; }
  if (s.baro) { o.pressure = 98450; o.altitude = 243.5; }
  if (s.light) o.illuminance = 312;
  if (s.accel) { o.orientation = 1; o.accel_motion_count = 0; }
  if (s.hl) { o.hall_left_count = 4; o.hall_left_is_active = false; }
  if (s.hr) { o.hall_right_count = 0; o.hall_right_is_active = false; }
  if (s.gp === 'inputs') { inputFields(o, 'a', s.ia); inputFields(o, 'b', s.ib); }
  if (s.gp === 'pir') o.motion_count = 7;
  if (s.gp === 'w1') {
    const w = [];
    [s.w1, s.w2].forEach((t, i) => {
      if (t === 'dallas') w.push({...DALLAS, slot: i + 1});
      if (t === 'probe') w.push({...PROBE, slot: i + 1});
    });
    if (w.length) o.w1_sensors = w;
  }
  o.record_seq = 1287;
  return o;
}

export default function StickerTelemetryExample() {
  const {i18n: {currentLocale}} = useDocusaurusContext();
  const t = T[currentLocale] || T.en;
  const [s, setS] = useState({th: true, baro: false, light: true, accel: true, hl: false, hr: false,
    gp: 'none', ia: 'digital', ib: 'off', w1: 'dallas', w2: 'off'});
  const [copied, setCopied] = useState(false);
  const set = (k, v) => setS((p) => ({...p, [k]: v}));
  const json = useMemo(() => JSON.stringify(build(s), null, 2), [s]);
  const count = Object.keys(JSON.parse(json)).length;

  const copy = () => {
    navigator.clipboard?.writeText(json);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const sel = (k, opts) => (
    <select className={styles.select} value={s[k]} onChange={(e) => set(k, e.target.value)}>
      {opts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
    </select>
  );
  const inOpts = [['off', t.off], ['digital', t.digital], ['analog', t.analog], ['pulse', t.pulse]];
  const w1Opts = [['off', t.empty], ['dallas', 'DS18B20'], ['probe', 'MACHINE PROBE']];

  return (
    <div className={styles.wrap}>
      <div className={styles.controls}>
        <div className={styles.label}>{t.onboard}</div>
        {Object.keys(t.s).map((k) => (
          <label key={k} className={styles.check}>
            <input type="checkbox" checked={s[k]} onChange={(e) => set(k, e.target.checked)} /> {t.s[k]}
          </label>
        ))}
        <div className={styles.label}>{t.gp}</div>
        {sel('gp', [['none', t.none], ['inputs', t.inputs], ['pir', t.pir], ['w1', t.w1]])}
        <div className={styles.hint}>{t.hint[s.gp]}</div>
        {s.gp === 'inputs' && (
          <div className={styles.sub}>
            <span>Input A</span>{sel('ia', inOpts)}
            <span>Input B</span>{sel('ib', inOpts)}
          </div>
        )}
        {s.gp === 'w1' && (
          <div className={styles.sub}>
            <span>s1</span>{sel('w1', w1Opts)}
            <span>s2</span>{sel('w2', w1Opts)}
          </div>
        )}
      </div>
      <div className={styles.out}>
        <div className={styles.outHead}>
          <span>fPort 2 · {count} {t.fields}</span>
          <button type="button" className={styles.copy} onClick={copy}>{copied ? t.copied : t.copy}</button>
        </div>
        <pre className={styles.pre}>{json}</pre>
        <div className={styles.note}>{t.note}</div>
      </div>
    </div>
  );
}
