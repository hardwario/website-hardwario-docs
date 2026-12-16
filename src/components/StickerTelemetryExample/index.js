import React, {useMemo, useState} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Details from '@theme/Details';
import CodeBlock from '@theme/CodeBlock';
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
    summary: 'Telemetry example',
    intro: 'Pick the onboard sensors and what is connected to the GP pins; the decoded report (fPort 2) below follows your choice.',
    real: 'Captured uplink: accelerometer and both Hall sensors on, battery 3.36 V, 23.65 °C, 54 %. The Hall values are sent although both counts are 0, because the sensors are on.',
    synth: 'Illustrative values for this combination; there is no captured hex payload for it. Field names match the v2.1.0 decoder.',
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
    summary: 'Příklad telemetrie',
    intro: 'Vyberte čidla na desce a co je připojeno na GP piny; dekódovaný report (fPort 2) níže se podle výběru mění.',
    real: 'Zachycený uplink: zapnutý akcelerometr a oba Hallovy senzory, baterie 3,36 V, 23,65 °C, 54 %. Hodnoty Hallů se posílají, i když jsou oba čítače 0, protože senzory jsou zapnuté.',
    synth: 'Hodnoty pro tuto kombinaci jsou ilustrativní, zachycený hex payload k ní není. Názvy polí odpovídají dekodéru v2.1.0.',
    s: {th: 'Teplota / vlhkost', baro: 'Barometr', light: 'Světlo', accel: 'Akcelerometr', hl: 'Hall vlevo', hr: 'Hall vpravo'},
  },
};

const DALLAS = {slot: 0, type: 2, type_name: 'dallas', values: {temperature: 21.5}, units: {temperature: 'degC'}};
const PROBE = {
  slot: 0, type: 3, type_name: 'machine-probe',
  values: {temperature: 23.65, humidity: 54, 'temperature-aux': 23.4, illuminance: 120, 'magnetic-field': 0.12, tilt: 0, 'accel-x': 0.1, 'accel-y': -0.05, 'accel-z': 9.81},
  units: {temperature: 'degC', humidity: '%RH', 'temperature-aux': 'degC', illuminance: 'lx', 'magnetic-field': 'mT', tilt: 'bool', 'accel-x': 'm/s2', 'accel-y': 'm/s2', 'accel-z': 'm/s2'},
};

const DEFAULT = {th: true, baro: false, light: false, accel: true, hl: true, hr: true,
  gp: 'none', ia: 'digital', ib: 'off', w1: 'dallas', w2: 'off'};
const HEX = '0108a801100018fa24206c4002900100980104a00100a80104';

function inputFields(o, ch, mode) {
  if (mode === 'digital') { o[`input_${ch}_is_active`] = false; o[`input_${ch}_count`] = 3; }
  if (mode === 'analog') o[`input_${ch}_voltage`] = ch === 'a' ? 12.04 : 4.51;
  if (mode === 'pulse') o[`input_${ch}_count`] = 1532;
}

function build(s) {
  const o = {voltage: 3.36, boot: false, alarm_status: 0, alarm_status_flags: []};
  if (s.th) { o.temperature = 23.65; o.humidity = 54; }
  if (s.baro) { o.pressure = 98450; o.altitude = 243.5; }
  if (s.light) o.illuminance = 312;
  if (s.accel) { o.orientation = 2; }
  if (s.hl) { o.hall_left_count = 0; o.hall_left_is_active = true; }
  if (s.hr) { o.hall_right_count = 0; o.hall_right_is_active = true; }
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
  return o;
}

export default function StickerTelemetryExample() {
  const {i18n: {currentLocale}} = useDocusaurusContext();
  const t = T[currentLocale] || T.en;
  const [s, setS] = useState({...DEFAULT});
  const set = (k, v) => setS((p) => ({...p, [k]: v}));
  const json = useMemo(() => JSON.stringify(build(s), null, 2), [s]);
  const count = Object.keys(JSON.parse(json)).length;

  const sel = (k, opts) => (
    <select className={styles.select} value={s[k]} onChange={(e) => set(k, e.target.value)}>
      {opts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
    </select>
  );
  const inOpts = [['off', t.off], ['digital', t.digital], ['analog', t.analog], ['pulse', t.pulse]];
  const w1Opts = [['off', t.empty], ['dallas', 'DS18B20'], ['probe', 'MACHINE PROBE']];

  const isReal = ['th', 'baro', 'light', 'accel', 'hl', 'hr', 'gp'].every((k) => s[k] === DEFAULT[k]);

  return (
    <Details open summary={<summary><b>{t.summary}</b></summary>}>
      <p>{t.intro}</p>
      <div className={styles.controls}>
        <div className={styles.group}>
          <div className={styles.label}>{t.onboard}</div>
          <div className={styles.checks}>
            {Object.keys(t.s).map((k) => (
              <label key={k} className={styles.check}>
                <input type="checkbox" checked={s[k]} onChange={(e) => set(k, e.target.checked)} /> {t.s[k]}
              </label>
            ))}
          </div>
        </div>
        <div className={styles.group}>
          <div className={styles.label}>{t.gp}</div>
          <div className={styles.row}>
            {sel('gp', [['none', t.none], ['inputs', t.inputs], ['pir', t.pir], ['w1', t.w1]])}
            {s.gp === 'inputs' && (<><span>Input A</span>{sel('ia', inOpts)}<span>Input B</span>{sel('ib', inOpts)}</>)}
            {s.gp === 'w1' && (<><span>s1</span>{sel('w1', w1Opts)}<span>s2</span>{sel('w2', w1Opts)}</>)}
          </div>
          <div className={styles.hint}>{t.hint[s.gp]}</div>
        </div>
      </div>
      <p>{isReal ? t.real : t.synth}</p>
      {isReal && <CodeBlock language="text">{HEX}</CodeBlock>}
      <CodeBlock language="json" title={`fPort 2 · ${count} ${t.fields}`}>{json}</CodeBlock>
    </Details>
  );
}
