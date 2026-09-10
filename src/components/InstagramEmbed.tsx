import React, { useEffect } from 'react';

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

/** Load Instagram's embed.js once per page load; process on every call. */
const ensureInstagramEmbeds = () => {
  if (typeof window === 'undefined') return;
  if (window.instgrm) {
    window.instgrm.Embeds.process();
    return;
  }
  if (!document.getElementById('instagram-embed-js')) {
    const script = document.createElement('script');
    script.id = 'instagram-embed-js';
    script.async = true;
    script.src = 'https://www.instagram.com/embed.js';
    script.onload = () => window.instgrm?.Embeds.process();
    document.body.appendChild(script);
  }
};

interface InstagramEmbedProps {
  /** Full Instagram post/reel URL, e.g. https://www.instagram.com/reel/DYruKiGERvT/ */
  permalink: string;
  /** Accessible label when the embed fails to load. */
  label?: string;
}

/**
 * Official Instagram blockquote embed, safe for a SPA: the embed script is
 * injected once and (re)processed after mount. Falls back to a plain link
 * if third-party scripts are blocked.
 */
const InstagramEmbed: React.FC<InstagramEmbedProps> = ({ permalink, label }) => {
  const containerRef = React.useRef<HTMLElement>(null);

  useEffect(() => {
    ensureInstagramEmbeds();

    const root = containerRef.current;
    if (!root) return;

    // Instagram's embed.js injects its iframe without a title attribute,
    // which fails WCAG 4.1.2 (axe: frame-title). Title them as they appear.
    const titleFrames = () => {
      root.querySelectorAll('iframe:not([title])').forEach((frame) => {
        frame.setAttribute('title', label ?? 'Instagram post embed');
      });
    };

    titleFrames();
    const observer = new MutationObserver(titleFrames);
    observer.observe(root, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [permalink, label]);

  return (
    <figure ref={containerRef} className="overflow-hidden rounded-lg border border-stone-200 bg-white">
      <blockquote
        className="instagram-media mx-auto"
        data-instgrm-permalink={permalink}
        data-instgrm-version="14"
        data-instgrm-caption-digit
        style={{
          background: '#FFF',
          border: 0,
          margin: '1px',
          maxWidth: '540px',
          minWidth: '328px',
          padding: 0,
          width: 'calc(100% - 2px)',
        }}
      >
        <a
          href={permalink}
          target="_blank"
          rel="noopener noreferrer"
          style={{ display: 'block', padding: '2rem 1.5rem', textAlign: 'center' }}
          className="text-sm text-stone-600 underline underline-offset-4 hover:text-yellow-800"
        >
          {label ?? 'View this post on Instagram'}
        </a>
      </blockquote>
    </figure>
  );
};

export default InstagramEmbed;
