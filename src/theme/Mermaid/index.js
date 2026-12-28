import React, {useEffect, useMemo, useRef, useState} from 'react';
import ErrorBoundary from '@docusaurus/ErrorBoundary';
import {ErrorBoundaryErrorMessageFallback, useColorMode} from '@docusaurus/theme-common';
import {translate} from '@docusaurus/Translate';
import {
  MermaidContainerClassName,
  useMermaidConfig,
  useMermaidRenderResult,
} from '@docusaurus/theme-mermaid/client';
import styles from './styles.module.css';

// Ejected from @docusaurus/theme-mermaid 3.10 for four things: the colours of
// dark mode, the frame of the key node, the wait for the font and the name a
// screen reader says (all below).
// themeConfig.mermaid.options is shared by both modes, so the light palette in
// docusaurus.config.js also painted the dark diagrams (edge labels on light
// boxes, message text dark on the dark page). These values replace the light
// ones in dark mode; the rest of the component is the original.
const DARK_THEME_VARIABLES = {
  // Brand dark mode (proposal): the #16161D ground, Ink nodes with the dark
  // Hairline, Mist zones and notes, White type, light-gray wires.
  darkMode: true,
  background: '#16161d',
  primaryColor: '#252532',
  primaryBorderColor: '#3b3b46',
  primaryTextColor: '#ffffff',
  secondaryColor: '#2e2e3a',
  tertiaryColor: '#16161d',
  lineColor: '#a3a7ae',
  textColor: '#ffffff',
  edgeLabelBackground: '#16161d',
  clusterBkg: '#2e2e3a',
  clusterBorder: '#2e2e3a',
  actorBkg: '#252532',
  actorBorder: '#3b3b46',
  actorTextColor: '#ffffff',
  actorLineColor: '#3b3b46',
  signalColor: '#a3a7ae',
  signalTextColor: '#ffffff',
  labelBoxBkgColor: '#2e2e3a',
  labelBoxBorderColor: '#3b3b46',
  labelTextColor: '#ffffff',
  loopTextColor: '#ffffff',
  noteBkgColor: '#2e2e3a',
  noteBorderColor: '#3b3b46',
  noteTextColor: '#ffffff',
  activationBkgColor: '#2e2e3a',
  activationBorderColor: '#3b3b46',
};

// The key node (`class X hero`) gets the brand's gradient frame, Red to Sky.
// Mermaid cannot fill a stroke with a gradient, so the gradient is added to the
// rendered SVG here and styles.module.css points the hero frame at it. Every
// diagram carries the same definition, so the shared id is harmless.
const KEY_FRAME_DEFS =
  '<defs><linearGradient id="hw-key-frame" x1="0" y1="0" x2="1" y2="0">' +
  '<stop offset="0" stop-color="#e30427"/><stop offset="1" stop-color="#009cfa"/>' +
  '</linearGradient></defs>';

function withKeyFrame(svg) {
  return svg.replace(/(<svg\b[^>]*>)/, `$1${KEY_FRAME_DEFS}`);
}

function useColorModeMermaidConfig() {
  const config = useMermaidConfig();
  const {colorMode} = useColorMode();
  return useMemo(
    () =>
      colorMode === 'dark'
        ? {...config, themeVariables: {...config.themeVariables, ...DARK_THEME_VARIABLES}}
        : config,
    [config, colorMode],
  );
}

// A diagram has no text alternative of its own, so it is named after the section
// it stands in: "Diagram: Permissions". Its labels stay readable one by one.
function diagramName(div) {
  const headings = [...document.querySelectorAll('article :is(h1, h2, h3, h4)')];
  const above = headings.filter((h) => h.compareDocumentPosition(div) & Node.DOCUMENT_POSITION_FOLLOWING).pop();
  const name = translate({id: 'mermaid.diagram', message: 'Diagram', description: 'What a screen reader says for a diagram, before the name of its section'});
  const section = [...(above?.childNodes ?? [])]
    .filter((node) => !node.classList?.contains('hash-link'))
    .map((node) => node.textContent)
    .join('')
    .trim();
  return section ? `${name}: ${section}` : name;
}

function MermaidRenderResult({renderResult}) {
  const ref = useRef(null);
  useEffect(() => {
    const div = ref.current;
    renderResult.bindFunctions?.(div);
    const svg = div.querySelector('svg');
    if (svg && !svg.hasAttribute('aria-labelledby')) svg.setAttribute('aria-label', diagramName(div));
  }, [renderResult]);
  return (
    <div
      ref={ref}
      className={`${MermaidContainerClassName} ${styles.container}`}
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{__html: withKeyFrame(renderResult.svg)}}
    />
  );
}

// Mermaid measures every label in the font the browser has at that moment and
// sizes the boxes from it, once. Until Inter is there it would measure Arial, so
// a diagram waits for the Inter files its own text needs. A file that fails to
// load does not hold it back: the diagram is then drawn, and measured, in Arial.
function useFontReady(text) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let current = true;
    const done = () => current && setReady(true);
    document.fonts.load('16px Inter', text).then(done, done);
    return () => {
      current = false;
    };
  }, [text]);
  return ready;
}

function MermaidRenderer({value}) {
  return useFontReady(value) ? <MermaidDiagram value={value} /> : null;
}

function MermaidDiagram({value}) {
  const config = useColorModeMermaidConfig();
  const renderResult = useMermaidRenderResult({text: value, config});
  if (renderResult === null) {
    return null;
  }
  return <MermaidRenderResult renderResult={renderResult} />;
}

export default function Mermaid(props) {
  return (
    <ErrorBoundary fallback={(params) => <ErrorBoundaryErrorMessageFallback {...params} />}>
      <MermaidRenderer {...props} />
    </ErrorBoundary>
  );
}
