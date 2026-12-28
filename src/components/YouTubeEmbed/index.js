import React, {useEffect, useRef, useState} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import ClickToLoad from '@site/src/components/ClickToLoad';
import styles from './styles.module.css';

// A YouTube video behind a click. Nothing is requested from Google until the
// visitor presses play; then the video loads from www.youtube-nocookie.com
// (YouTube's privacy-enhanced mode) and starts at once.
//
// Pages do not use this directly: src/remark/youtube-facade.js turns every
// YouTube <iframe> and <ReactPlayer> into it at build time. Writing
// <YouTubeEmbed id="..." title="..." /> by hand works too (it is registered in
// src/theme/MDXComponents.js); `params` is the embed URL's query string.
//
// Chapter links: a link anywhere on the page to the same video with a time,
// e.g. [1:04](https://youtu.be/ID?t=64), plays this embed from that time
// instead of leaving the page (the click is the visitor's consent, as with
// the play button). Without JavaScript the link simply opens YouTube there.

// A visitor who asked the system for less motion is taken there at once.
const scrollBehavior = () => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');

// Returns the start in seconds when `href` is a YouTube link to video `id`
// with a time (t=64, t=1m4s), else null.
function linkedStart(href, id) {
  let url;
  try {
    url = new URL(href);
  } catch {
    return null;
  }
  const host = url.hostname.toLowerCase().replace(/^(www|m)\./, '');
  const linkId =
    host === 'youtu.be' ? url.pathname.split('/')[1]
    : host === 'youtube.com' && url.pathname === '/watch' ? url.searchParams.get('v')
    : null;
  if (linkId !== id) return null;
  const m = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/.exec(url.searchParams.get('t') || '');
  if (!m || !m[0]) return null;
  return Number(m[1] || 0) * 3600 + Number(m[2] || 0) * 60 + Number(m[3] || 0);
}

const TEXT = {
  en: {
    play: (title) => `Play video: ${title}`,
    untitled: 'YouTube video',
    notice: 'Playing the video loads it from YouTube (Google).',
  },
  cs: {
    play: (title) => `Přehrát video: ${title}`,
    untitled: 'Video z YouTube',
    notice: 'Přehrání načte video ze služby YouTube (Google).',
  },
};

export default function YouTubeEmbed({id, title, params = ''}) {
  const {i18n} = useDocusaurusContext();
  const t = TEXT[i18n.currentLocale] ?? TEXT.en;
  const name = title || t.untitled;
  const [jump, setJump] = useState(null); // {start, n} from a chapter link
  const rootRef = useRef(null);

  useEffect(() => {
    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest?.('a[href]');
      if (!link) return;
      const start = linkedStart(link.href, id);
      if (start === null) return;
      event.preventDefault();
      // Pause any other video on the page, so two never play at once.
      document.querySelectorAll('iframe[src*="youtube-nocookie.com/embed/"]').forEach((frame) => {
        if (rootRef.current?.contains(frame)) return;
        frame.contentWindow?.postMessage(
          JSON.stringify({event: 'command', func: 'pauseVideo', args: []}),
          'https://www.youtube-nocookie.com',
        );
      });
      setJump((prev) => ({start, n: (prev?.n ?? 0) + 1}));
      rootRef.current?.scrollIntoView({behavior: scrollBehavior(), block: 'center'});
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [id]);

  const query = new URLSearchParams(params);
  query.set('autoplay', '1');
  query.set('enablejsapi', '1'); // lets a chapter link pause this player
  if (jump) query.set('start', String(jump.start));
  const src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?${query}`;

  return (
    <div ref={rootRef}>
    <ClickToLoad label={t.play(name)} caption={name} notice={t.notice} open={jump !== null}>
      {() => (
        <iframe
          key={jump?.n ?? 0}
          className={styles.player}
          src={src}
          title={name}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      )}
    </ClickToLoad>
    </div>
  );
}
