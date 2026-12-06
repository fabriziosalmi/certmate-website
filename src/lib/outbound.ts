// Counts the clicks that leave the site for a CertMate repository on GitHub
// (certmate, certmate-agent, certmate-tools, ...) or the
// live demo, for the Astro pages (BaseLayout.astro) and the static
// documentation (docs-shell.ts) alike. Page views alone cannot say how many
// readers go on to the project, which is what the site is for.
//
// One event per click, named 'github' or 'demo', with where the link was
// ('header', 'footer' or 'page') and, for GitHub, the path it points to.
// Described on /privacy/.
//
// It calls umami.track() and lets the click go on. Umami's own
// data-umami-event attribute would hold a same-tab link until its server
// answered (the tracker awaits the response with no timeout), so a slow Umami
// would slow the way out to GitHub. The tracker sends with keepalive, so the
// event still leaves after the page has changed. With the tracker blocked there
// is no umami.track and nothing happens; opted out (umami.disabled), the
// tracker itself sends nothing.
export const OUTBOUND_INIT =
  "(()=>{const kind=a=>{try{const u=new URL(a.href);" +
  "if(u.hostname==='github.com'&&/^\\/fabriziosalmi\\/certmate(-[a-z]+)?(\\/|$)/.test(u.pathname))return['github',u.pathname];" +
  "if(u.hostname==='demo.certmate.org')return['demo',null]}catch(_){}return null};" +
  "const on=e=>{if(e.type==='auxclick'&&e.button!==1)return;" +
  "const a=e.target&&e.target.closest&&e.target.closest('a[href]');if(!a)return;" +
  "const k=kind(a);if(!k||!window.umami||typeof window.umami.track!=='function')return;" +
  "const place=a.closest('footer')?'footer':a.closest('header,nav')?'header':'page';" +
  "const data=k[1]?{place,path:k[1]}:{place};" +
  "try{window.umami.track(k[0],data)}catch(_){/* never in the way of the link */}};" +
  "document.addEventListener('click',on,true);document.addEventListener('auxclick',on,true)})();";
