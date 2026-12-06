// The reader's language, taken from the browser, for the Astro pages
// (BaseLayout.astro) and the static documentation (docs-shell.ts) alike.
//
// It runs in the <head>, before the first paint, and only ever moves a reader
// from an English page to the same page in Italian, never the other way:
// - the page is in English and declares an Italian counterpart
//   (<link rel="alternate" hreflang="it">), so a page that exists only in
//   English is never left;
// - the reader chose a language with the footer control ('lang' in
//   localStorage): 'en' is never redirected, 'it' always is;
// - with no choice, the browser's first language is Italian and the reader
//   arrives from outside the site (an empty or foreign referrer), so a reader
//   who follows a link to an English page inside the site stays on it, and a
//   reader whose storage is blocked is not sent back after choosing English.
//
// Search engines crawl with an English browser, so they read every page where
// it is, and the Italian pages are never redirected at all.
export const LANG_INIT =
  "(()=>{try{if(document.documentElement.lang!=='en')return;" +
  "const alt=document.querySelector('link[rel=\"alternate\"][hreflang=\"it\"]');if(!alt)return;" +
  "let choice=null;try{choice=localStorage.getItem('lang')}catch(_){}" +
  "if(choice==='en')return;" +
  "if(choice!=='it'){" +
  "const first=((navigator.languages&&navigator.languages[0])||navigator.language||'').toLowerCase();" +
  "if(first.slice(0,2)!=='it')return;" +
  "if(document.referrer&&new URL(document.referrer).origin===location.origin)return}" +
  "const to=new URL(alt.getAttribute('href'),location.href);" +
  "if(to.pathname!==location.pathname)location.replace(to.pathname+location.search+location.hash)" +
  "}catch(_){/* the page stays as it is */}})();";

// The footer's language control records the reader's choice, which LANG_INIT
// then follows on every page.
export const LANG_CHOICE_ATTR = 'data-lang-choice';
