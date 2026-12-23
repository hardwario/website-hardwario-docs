import React from 'react';
import Link from '@docusaurus/Link';
import ThemedImage from '@theme/ThemedImage';
import { translate } from '@docusaurus/Translate';
import styles from './HomepageFeatures.module.css';

// Product names are never translated (see scripts/i18n-glossary.md), so only
// the subtitle and the description of each card go through translate(). The ids
// are explicit and stable: a card's wording can be reworded without silently
// orphaning its Czech translation, which is what happens when the id is
// generated from the English text.

const OurProducts = [
  {
    title: 'CHESTER',
    subtitle: translate({ id: 'home.chester.subtitle', message: 'Configurable IoT Platform' }),
    link: '/chester/',
    src: '/img/chester.webp',
    aspect: 1.343,
    description: translate({
      id: 'home.chester.description',
      message: 'Extensible IoT platform with NB-IoT, LTE-M, LoRaWAN, BLE, and GNSS radio technologies.',
    }),
  },
  {
    title: 'STICKER',
    subtitle: translate({ id: 'home.sticker.subtitle', message: 'LoRaWAN Sensor Platform' }),
    link: '/sticker/',
    src: '/img/sticker.webp',
    aspect: 1.295,
    description: translate({
      id: 'home.sticker.description',
      message: 'STM32WL-based compact, low-power LoRaWAN module for long-lifetime sensor applications.',
    }),
  },
  {
    title: 'EMBER',
    subtitle: translate({ id: 'home.ember.subtitle', message: 'LoRaWAN IoT Hotspot' }),
    link: '/ember/',
    src: '/img/ember.webp',
    aspect: 1.333,
    description: translate({
      id: 'home.ember.description',
      message: 'Industrial waterproof LoRaWAN gateway with integrated LTE for sensors and actuators.',
    }),
  },
  {
    title: 'FIBER',
    subtitle: translate({ id: 'home.fiber.subtitle', message: 'Sensor IoT Monitor' }),
    link: '/fiber/',
    src: '/img/fiber.webp',
    aspect: 1.356,
    description: translate({
      id: 'home.fiber.description',
      message: 'Industrial temperature monitoring with 1-Wire and 868/915 MHz wireless sensors; Ethernet, Wi-Fi, or optional LTE.',
    }),
  },
  {
    title: 'GAUGER',
    subtitle: translate({ id: 'home.gauger.subtitle', message: 'Wi-Fi/LAN Input Module' }),
    link: '/gauger/',
    src: '/img/gauger.webp',
    aspect: 1.0,
    description: translate({
      id: 'home.gauger.description',
      message: 'Industrial Wi-Fi/Ethernet device counting pulses from production lines; counters readable via Modbus TCP and HTTP API.',
    }),
  },
  {
    title: 'GLIDER',
    subtitle: translate({ id: 'home.glider.subtitle', message: 'Cellular IoT Controller' }),
    link: '/glider/',
    src: '/img/glider.webp',
    aspect: 1.216,
    description: translate({
      id: 'home.glider.description',
      message: 'Industrial LTE-M controller with isolated inputs, RS-485 and 1-Wire, extended by add-on modules.',
    }),
  },
  {
    title: 'TAPPER',
    subtitle: translate({ id: 'home.tapper.subtitle', message: 'NFC Tag Reader' }),
    link: '/tapper/',
    src: '/img/tapper-product.webp',
    aspect: 0.586,
    description: translate({
      id: 'home.tapper.description',
      message: 'NFC tag reader using Raspberry Pi Zero 2 W and PN532 for secure tag verification over MQTT.',
    }),
  },
  {
    title: 'TOWER',
    subtitle: translate({ id: 'home.tower.subtitle', message: 'Pluggable IoT Platform' }),
    link: '/tower/',
    src: '/img/tower.webp',
    aspect: 0.716,
    description: translate({
      id: 'home.tower.description',
      message: 'Open-source IoT platform for rapid deployment with sub-GHz radio and ultra-low power consumption.',
    }),
  },
];

const SmartDevices = [
  {
    title: 'Milesight',
    subtitle: translate({ id: 'home.milesight.subtitle', message: 'LoRaWAN Sensors & Gateways' }),
    link: '/smart-devices/milesight',
    src: '/img/milesight-icon.png',
    icon: true,
    description: translate({
      id: 'home.milesight.description',
      message: 'Wide range of LoRaWAN sensors and gateways for industrial and smart-building deployments.',
    }),
  },
  {
    title: 'RAKwireless',
    subtitle: translate({ id: 'home.rakwireless.subtitle', message: 'LoRaWAN Gateways' }),
    link: '/smart-devices/rakwireless',
    src: '/img/rakwireless-icon.svg',
    icon: true,
    description: translate({
      id: 'home.rakwireless.description',
      message: 'Industrial LoRaWAN gateways and modules for building robust, scalable IoT networks.',
    }),
  },
  {
    title: 'OnLogic',
    subtitle: translate({ id: 'home.onlogic.subtitle', message: 'Industrial Computers' }),
    link: '/smart-devices/onlogic',
    src: '/img/onlogic.png',
    icon: true,
    description: translate({
      id: 'home.onlogic.description',
      message: 'Fanless industrial computers engineered for edge computing in harsh environments.',
    }),
  },
  {
    title: 'Raspberry Pi',
    subtitle: translate({ id: 'home.raspberrypi.subtitle', message: 'Computing Modules' }),
    link: '/smart-devices/raspberry-pi',
    src: '/img/raspberry-pi.webp',
    icon: true,
    description: translate({
      id: 'home.raspberrypi.description',
      message: 'Compact computing modules for IoT gateways, edge processing, and custom hardware.',
    }),
  },
  {
    title: 'MikroTik',
    subtitle: translate({ id: 'home.mikrotik.subtitle', message: 'LoRaWAN Networking' }),
    link: '/smart-devices/mikrotik',
    src: '/img/mikrotik-icon.png',
    icon: true,
    invertDark: true,
    description: translate({
      id: 'home.mikrotik.description',
      message: 'RouterBOARD-based LoRaWAN gateways and networking equipment for IoT infrastructure.',
    }),
  },
  {
    title: 'Carlo Gavazzi',
    subtitle: translate({ id: 'home.carlogavazzi.subtitle', message: 'Energy Meters' }),
    link: '/smart-devices/carlo-gavazzi',
    src: '/img/carlo-gavazzi.svg',
    description: translate({
      id: 'home.carlogavazzi.description',
      message: 'Certified single-phase and three-phase energy meters with Modbus RTU for industrial metering.',
    }),
  },
  {
    title: 'Nexelec',
    subtitle: translate({ id: 'home.nexelec.subtitle', message: 'IoT Safety Sensors' }),
    link: '/smart-devices/nexelec',
    src: '/img/nexelec.svg',
    invertDark: true,
    description: translate({
      id: 'home.nexelec.description',
      message: 'LoRaWAN-connected fire and CO detection sensors compliant with European safety standards.',
    }),
  },
];

const CloudAndApps = [
  {
    title: 'CLOUD',
    subtitle: translate({ id: 'home.cloud.subtitle', message: 'Middleware IoT Service' }),
    link: '/cloud/',
    src: '/img/cloud.webp',
    description: translate({
      id: 'home.cloud.description',
      message: 'Device and data management platform with REST API, webhook connectors, and firmware updates over the air.',
    }),
  },
  {
    title: 'HARDWARIO Manager',
    subtitle: translate({ id: 'home.manager.subtitle', message: 'NFC & Bluetooth Setup App' }),
    link: '/apps/hardwario-manager',
    src: '/img/hardwario-mark.svg',
    description: translate({
      id: 'home.manager.description',
      message: 'Mobile app for Android and iOS: configure STICKER over NFC and CHESTER over Bluetooth, with saved device keys, templates, terminal, and firmware updates.',
    }),
  },
  {
    title: 'ThingsBoard',
    subtitle: translate({ id: 'home.thingsboard.subtitle', message: 'Data Visualization Platform' }),
    link: '/apps/thingsboard/index',
    src: '/img/thingsboard-icon.svg',
    srcDark: '/img/thingsboard-icon-dark.svg',
    icon: true,
    description: translate({
      id: 'home.thingsboard.description',
      message: 'Live dashboards, charts, shared links and alerts for the data from your HARDWARIO devices.',
    }),
  },
  {
    title: 'ChirpStack',
    subtitle: translate({ id: 'home.chirpstack.subtitle', message: 'LoRaWAN Network Server' }),
    link: '/apps/chirpstack/index',
    src: '/img/chirpstack-icon.png',
    icon: true,
    invertDark: true,
    description: translate({
      id: 'home.chirpstack.description',
      message: 'Open-source LoRaWAN Network Server for connecting and managing LoRaWAN devices.',
    }),
  },
  {
    title: 'The Things Stack',
    subtitle: translate({ id: 'home.tts.subtitle', message: 'LoRaWAN Network Solution' }),
    link: '/apps/the-things-stack/index',
    src: '/img/the-things-stack-icon.svg',
    icon: true,
    description: translate({
      id: 'home.tts.description',
      message: 'Enterprise LoRaWAN network server for connecting IoT devices at scale.',
    }),
  },
];

// Brand logos are shown as the brand's icon alone where it has one (`icon`);
// the card title already names the brand. Dark single-colour artwork either
// flips in dark mode (`invertDark`) or ships a lighter variant (`srcDark`).
// The first row of the first section is what a visitor sees on arrival: those images load at once
// and with priority (one of them is the page's largest paint). Every other card image waits until
// it comes near the viewport; the wrapper has a fixed height, so nothing moves when it arrives.
// Product photos (cards with `aspect`, the photo's width / height) are sized to the same area,
// so a wide gateway and a tall sensor look equally big; the photos are trimmed to the product.
const PRODUCT_AREA = 150 * 150;
const productWidth = (aspect) => Math.round(Math.min(Math.sqrt(PRODUCT_AREA * aspect), 168 * aspect, 330));

function ProductCard({ title, subtitle, link, src, srcDark, aspect, imageWide, small, icon, invertDark, description, eager }) {
  const loadingProps = eager
    ? { loading: 'eager', fetchPriority: 'high', decoding: 'async' }
    : { loading: 'lazy', decoding: 'async' };
  const imageClass = [
    styles.cardImage,
    imageWide ? styles.cardImageWide : '',
    small ? styles.cardImageSmall : '',
    icon ? styles.cardImageIcon : '',
    invertDark ? styles.cardImageInvertDark : '',
  ].filter(Boolean).join(' ');
  return (
    <Link to={link} className={styles.card}>
      <div className={`${styles.cardImageWrapper}${small ? ' ' + styles.cardImageWrapperSmall : ''}`}>
        {srcDark ? (
          <ThemedImage sources={{ light: src, dark: srcDark }} alt={title} className={imageClass} {...loadingProps} />
        ) : (
          <img src={src} alt={title} className={imageClass} style={aspect ? { width: productWidth(aspect) } : undefined} {...loadingProps} />
        )}
      </div>
      <div className={styles.cardName}>{title}</div>
      <div className={styles.cardSubtitle}>{subtitle}</div>
      <p className={styles.cardDescription}>{description}</p>
    </Link>
  );
}

function Section({ label, items, gridClass, smallImages, eagerCards = 0 }) {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <span className={styles.sectionLabel}>{label}</span>
      </div>
      <div className={`${styles.grid} ${gridClass || ''}`}>
        {items.map((item, idx) => (
          <ProductCard key={idx} {...item} small={smallImages} eager={idx < eagerCards} />
        ))}
      </div>
    </section>
  );
}

export default function HomepageFeatures() {
  return (
    <div className={styles.wrapper}>
      <div className="container">
        <Section
          label={translate({ id: 'home.section.products', message: 'Products' })}
          items={OurProducts}
          eagerCards={4}
        />
        <Section
          label={translate({ id: 'home.section.smartDevices', message: 'Smart Devices' })}
          items={SmartDevices}
          smallImages
        />
        <Section
          label={translate({ id: 'home.section.cloudAndApps', message: 'Cloud & Applications' })}
          items={CloudAndApps}
          gridClass={styles.gridWide}
          smallImages
        />
      </div>
    </div>
  );
}
