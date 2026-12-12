import { ScrollViewStyleReset } from 'expo-router/html';
import { type PropsWithChildren } from 'react';

// Firebase Hosting is the canonical origin; GitHub Pages mirrors it.
// Keep in sync with scripts/canonical.mjs, which writes the per-route URL
// into every exported page.
const CANONICAL_ORIGIN = 'https://ranemmu-lilrab.web.app';

// Web-only root HTML for static export. Runs in Node.js at build time,
// not in the browser. Keep PWA tags here (single source of truth);
// scripts/pwa-head.mjs only backfills pages missing them.
export default function Root({ children }: PropsWithChildren) {
  const base = (process.env.EXPO_BASE_URL || '').replace(/\/$/, '');

  // The static export can only learn the route after parsing the file path
  // (scripts/canonical.mjs does that). This corrects the two cases it cannot:
  // the Pages SPA fallback (404.html boots as the shell) and direct *.html
  // visits. Runs before hydration and only touches the canonical href.
  const canonicalFix = `(function(){var o=${JSON.stringify(CANONICAL_ORIGIN)};var b=${JSON.stringify(base)};var p=window.location.pathname;if(b&&p.indexOf(b)===0)p=p.slice(b.length);if(p.slice(-11)==='/index.html')p=p.slice(0,-10);else if(p.slice(-5)==='.html')p=p.slice(0,-5);if(!p||p.charAt(0)!=='/')p='/'+p;var l=document.querySelector('link[rel="canonical"]');if(l)l.setAttribute('href',o+p);})();`;

  return (
    <html lang="ar" dir="rtl">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />

        {/*
          The document html lang/dir are set dynamically by _layout.tsx on the
          client to enable language switching. This static value is a fallback
          for the pre-rendered HTML. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.lang='ar';document.documentElement.dir='rtl';`,
          }}
        />

        {/*
          Render the app on the client instead of hydrating the pre-rendered
          HTML.

          The static export boots with `__EXPO_ROUTER_HYDRATE__ = true`, and
          React then has to reproduce, byte for byte, a server tree built with
          no viewport, no icon font and no chunk data. Anything that differs
          (window width, icon glyphs, lazily imported hymn bodies) aborts
          hydration with React error #418 and rebuilds the tree anyway. The
          getter below keeps the flag false, so Expo Router does a normal
          client render into #root: same result, no hydration pass, no errors.
          Crawlers still receive the pre-rendered markup.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{Object.defineProperty(globalThis,'__EXPO_ROUTER_HYDRATE__',{configurable:true,get:function(){return false},set:function(){}});}catch(e){}",
          }}
        />

        {/* App Title */}
        <title>رنموا للرب</title>

        {/* Canonical URL: Firebase is the original, GitHub Pages is the mirror */}
        <link rel="canonical" href={`${CANONICAL_ORIGIN}/`} />
        <script dangerouslySetInnerHTML={{ __html: canonicalFix }} />

        {/* PWA */}
        <link rel="manifest" href={`${base}/manifest.json`} />
        <link rel="apple-touch-icon" href={`${base}/icons/apple-touch-icon.png`} />
        <link rel="icon" type="image/png" sizes="192x192" href={`${base}/icons/icon-192.png`} />
        <link rel="icon" type="image/png" sizes="512x512" href={`${base}/icons/icon-512.png`} />
        <meta name="theme-color" content="#184D55" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="رنموا للرب" />

        {/* Umami analytics - shared website ID, filter by Path in dashboard */}
        {process.env.EXPO_PUBLIC_UMAMI_WEBSITE_ID && (
          <script
            defer
            src="https://cloud.umami.is/script.js"
            data-website-id={process.env.EXPO_PUBLIC_UMAMI_WEBSITE_ID}
          />
        )}

        {/* Service worker */}
        <script
          dangerouslySetInnerHTML={{
            __html: `if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('${base}/sw.js',{scope:'${base ? base + '/' : '/'}'});});}`,
          }}
        />

        <ScrollViewStyleReset />
        {/* Keep the WCAG ring for keyboard-focused links and buttons, but not
            for text fields: Chromium treats a mouse click into an input as
            :focus-visible, and this rule's !important used to override the
            noFocusRing token and paint a gold frame around the search bar. */}
        <style
          dangerouslySetInnerHTML={{
            __html: `:focus-visible:not(input):not(textarea):not(select) { outline: 2px solid #A8842E !important; outline-offset: 2px; }
                     input:focus-visible, textarea:focus-visible, select:focus-visible { outline: none !important; }`,
          }}
        />
      </head>
      <body>
        <div
          id="boot-indicator"
          style={{
            position: 'fixed',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#F6F1E7',
            color: '#184D55',
            fontFamily: 'system-ui, sans-serif',
            fontSize: '18px',
            zIndex: 9999,
          }}>
          <span>جاري التحميل…</span>
        </div>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var b=document.getElementById('boot-indicator');if(!b)return;var hide=function(){if(b&&b.parentNode)b.parentNode.removeChild(b);};if(document.readyState==='complete')hide();else window.addEventListener('load',hide,{once:true});setTimeout(hide,8000);})();",
          }}
        />
        {children}
      </body>
    </html>
  );
}
