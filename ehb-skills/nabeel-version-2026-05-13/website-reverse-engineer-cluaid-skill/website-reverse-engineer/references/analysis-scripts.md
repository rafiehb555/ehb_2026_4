# Advanced Analysis Scripts Reference

## Table of Contents
1. [Deep Route Discovery](#deep-route-discovery)
2. [Performance & Loading Analysis](#performance--loading-analysis)
3. [Form & Validation Analysis](#form--validation-analysis)
4. [State Management Deep Dive](#state-management-deep-dive)
5. [Third-Party Integration Detection](#third-party-integration-detection)
6. [SEO & Meta Analysis](#seo--meta-analysis)
7. [Accessibility Audit](#accessibility-audit)

---

## Deep Route Discovery

### Extract routes from JavaScript bundles (Next.js)
```javascript
// Next.js stores route manifest in __BUILD_MANIFEST
if (window.__BUILD_MANIFEST) {
  const routes = Object.keys(window.__BUILD_MANIFEST)
    .filter(k => k !== '__rewrites' && !k.startsWith('_'));
  console.log('Next.js routes:', JSON.stringify(routes, null, 2));
}

// Also check __NEXT_DATA__ for current page props
if (window.__NEXT_DATA__) {
  console.log('Current page:', window.__NEXT_DATA__.page);
  console.log('Build ID:', window.__NEXT_DATA__.buildId);
  console.log('Runtime config:', window.__NEXT_DATA__.runtimeConfig);
  console.log('Page props keys:', Object.keys(window.__NEXT_DATA__.props?.pageProps || {}));
}
```

### Extract routes from React Router
```javascript
// React Router v6 stores routes in fiber
const root = document.getElementById('root') || document.getElementById('__next');
if (root?._reactRootContainer || root?.__react_fiber$) {
  console.log('React app detected — check React DevTools for route config');
}
```

### Sitemap and robots.txt parsing
```javascript
// Fetch and parse sitemap
fetch('/sitemap.xml')
  .then(r => r.text())
  .then(xml => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(xml, 'text/xml');
    const urls = [...doc.querySelectorAll('url loc')].map(el => el.textContent);
    console.log('Sitemap URLs:', JSON.stringify(urls, null, 2));
  })
  .catch(() => console.log('No sitemap.xml found'));

fetch('/robots.txt')
  .then(r => r.text())
  .then(text => console.log('robots.txt:', text))
  .catch(() => console.log('No robots.txt found'));
```

---

## Performance & Loading Analysis

### Measure page load metrics
```javascript
const perf = performance.getEntriesByType('navigation')[0];
console.log('Page Load Metrics:', {
  dns: Math.round(perf.domainLookupEnd - perf.domainLookupStart) + 'ms',
  tcp: Math.round(perf.connectEnd - perf.connectStart) + 'ms',
  ttfb: Math.round(perf.responseStart - perf.requestStart) + 'ms',
  domReady: Math.round(perf.domContentLoadedEventEnd - perf.fetchStart) + 'ms',
  fullLoad: Math.round(perf.loadEventEnd - perf.fetchStart) + 'ms',
  transferSize: Math.round(perf.transferSize / 1024) + 'KB'
});

// Resource breakdown
const resources = performance.getEntriesByType('resource');
const byType = {};
resources.forEach(r => {
  const ext = r.name.split('?')[0].split('.').pop() || 'other';
  if (!byType[ext]) byType[ext] = { count: 0, totalSize: 0 };
  byType[ext].count++;
  byType[ext].totalSize += r.transferSize || 0;
});
Object.entries(byType).forEach(([type, data]) => {
  data.totalSize = Math.round(data.totalSize / 1024) + 'KB';
});
console.log('Resources by type:', JSON.stringify(byType, null, 2));
```

### Detect lazy-loaded images and components
```javascript
// Find images with loading="lazy" or data-src patterns
const lazyImages = [...document.querySelectorAll('img')]
  .filter(img => img.loading === 'lazy' || img.dataset.src || img.classList.toString().includes('lazy'))
  .map(img => ({
    src: img.src || img.dataset.src,
    loading: img.loading,
    classes: img.className.toString().slice(0, 50)
  }));
console.log('Lazy-loaded images:', JSON.stringify(lazyImages, null, 2));

// Find dynamically imported components (Next.js)
const scripts = [...document.querySelectorAll('script[src]')]
  .map(s => s.src)
  .filter(src => src.includes('chunks') || src.includes('pages'));
console.log('Dynamic chunks loaded:', scripts);
```

---

## Form & Validation Analysis

### Extract all forms and their fields
```javascript
const forms = [...document.querySelectorAll('form')].map(form => ({
  action: form.action,
  method: form.method,
  id: form.id,
  fields: [...form.querySelectorAll('input, select, textarea')].map(field => ({
    type: field.type || field.tagName.toLowerCase(),
    name: field.name,
    id: field.id,
    required: field.required,
    pattern: field.pattern || null,
    minLength: field.minLength > 0 ? field.minLength : null,
    maxLength: field.maxLength > 0 ? field.maxLength : null,
    placeholder: field.placeholder || null,
    ariaLabel: field.getAttribute('aria-label'),
    validation: field.getAttribute('data-validation') || null
  }))
}));
console.log('Forms:', JSON.stringify(forms, null, 2));
```

### Monitor form validation events
```javascript
// Intercept form submissions and validation
document.querySelectorAll('form').forEach(form => {
  form.addEventListener('submit', (e) => {
    console.log('[FORM SUBMIT]', {
      formId: form.id,
      action: form.action,
      valid: form.checkValidity(),
      data: Object.fromEntries(new FormData(form))
    });
  }, true);

  form.querySelectorAll('input, select, textarea').forEach(field => {
    ['blur', 'change', 'input', 'invalid'].forEach(event => {
      field.addEventListener(event, (e) => {
        if (!field.validity.valid || event === 'invalid') {
          console.log(`[VALIDATION ${event}]`, {
            field: field.name || field.id,
            valid: field.validity.valid,
            validationMessage: field.validationMessage,
            value: field.value?.slice(0, 20)
          });
        }
      }, true);
    });
  });
});
console.log('Form validation monitoring active');
```

---

## State Management Deep Dive

### Redux store inspection
```javascript
// If Redux DevTools available
if (window.__REDUX_DEVTOOLS_EXTENSION__) {
  // The store is accessible through React fiber
  console.log('Redux detected. Use React DevTools to inspect store shape.');
}

// Alternative: check for Redux-like patterns in window
const storeKeys = Object.keys(window).filter(k =>
  k.includes('store') || k.includes('Store') || k.includes('redux') || k.includes('Redux')
);
if (storeKeys.length) console.log('Possible store globals:', storeKeys);
```

### Local/session storage analysis
```javascript
const storageAnalysis = {
  localStorage: Object.keys(localStorage).map(key => ({
    key,
    valuePreview: localStorage.getItem(key)?.slice(0, 100),
    size: new Blob([localStorage.getItem(key) || '']).size
  })),
  sessionStorage: Object.keys(sessionStorage).map(key => ({
    key,
    valuePreview: sessionStorage.getItem(key)?.slice(0, 100),
    size: new Blob([sessionStorage.getItem(key) || '']).size
  })),
  cookies: document.cookie.split(';').map(c => c.trim().split('=')[0]).filter(Boolean)
};
console.log('Client storage:', JSON.stringify(storageAnalysis, null, 2));
```

### URL-based state detection
```javascript
// Check if the site uses URL params for state
const urlParams = new URLSearchParams(window.location.search);
const hashParams = window.location.hash;
console.log('URL state:', {
  searchParams: Object.fromEntries(urlParams),
  hash: hashParams,
  usesHashRouting: hashParams.includes('/'),
  pathname: window.location.pathname
});
```

---

## Third-Party Integration Detection

### Detect payment providers
```javascript
const payments = {
  stripe: !!window.Stripe || !!document.querySelector('script[src*="stripe"]'),
  paypal: !!document.querySelector('script[src*="paypal"]') || !!document.querySelector('[data-paypal]'),
  square: !!document.querySelector('script[src*="squareup"]'),
  braintree: !!window.braintree || !!document.querySelector('script[src*="braintree"]')
};
console.log('Payment providers:', payments);
```

### Detect authentication providers
```javascript
const auth = {
  auth0: !!document.querySelector('script[src*="auth0"]'),
  firebase: !!window.firebase || !!document.querySelector('script[src*="firebase"]'),
  supabase: !!window.supabase || !!document.querySelector('script[src*="supabase"]'),
  clerk: !!document.querySelector('script[src*="clerk"]'),
  googleOAuth: !!document.querySelector('[data-client_id]') || !!document.querySelector('script[src*="accounts.google"]'),
  githubOAuth: !!document.querySelector('a[href*="github.com/login/oauth"]')
};
console.log('Auth providers:', auth);
```

### Detect CDN and hosting
```javascript
const headers = {};
// Check response headers for hosting clues
fetch(window.location.href, { method: 'HEAD' })
  .then(r => {
    r.headers.forEach((v, k) => headers[k] = v);
    console.log('Response headers:', headers);
    // Common hosting indicators
    const hosting = {
      vercel: headers['x-vercel-id'] || headers['server']?.includes('Vercel'),
      netlify: headers['x-nf-request-id'] || headers['server']?.includes('Netlify'),
      cloudflare: headers['cf-ray'] || headers['server']?.includes('cloudflare'),
      aws: headers['x-amz-cf-id'] || headers['server']?.includes('AmazonS3'),
      heroku: headers['via']?.includes('vegur'),
    };
    console.log('Hosting clues:', hosting);
  });
```

---

## SEO & Meta Analysis

### Extract all meta information
```javascript
const meta = {
  title: document.title,
  description: document.querySelector('meta[name="description"]')?.content,
  ogTags: [...document.querySelectorAll('meta[property^="og:"]')].map(m => ({
    property: m.getAttribute('property'),
    content: m.content
  })),
  twitterTags: [...document.querySelectorAll('meta[name^="twitter:"]')].map(m => ({
    name: m.name,
    content: m.content
  })),
  canonical: document.querySelector('link[rel="canonical"]')?.href,
  hreflang: [...document.querySelectorAll('link[hreflang]')].map(l => ({
    lang: l.hreflang, href: l.href
  })),
  structuredData: [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => {
    try { return JSON.parse(s.textContent); } catch { return null; }
  }).filter(Boolean),
  headings: {
    h1: [...document.querySelectorAll('h1')].map(h => h.textContent?.trim()),
    h2: [...document.querySelectorAll('h2')].map(h => h.textContent?.trim()),
    h3: [...document.querySelectorAll('h3')].map(h => h.textContent?.trim()),
  }
};
console.log('SEO meta:', JSON.stringify(meta, null, 2));
```

---

## Accessibility Audit

### Check ARIA patterns and landmark roles
```javascript
const a11y = {
  landmarks: {
    nav: document.querySelectorAll('nav, [role="navigation"]').length,
    main: document.querySelectorAll('main, [role="main"]').length,
    banner: document.querySelectorAll('header, [role="banner"]').length,
    contentinfo: document.querySelectorAll('footer, [role="contentinfo"]').length,
    complementary: document.querySelectorAll('aside, [role="complementary"]').length,
    search: document.querySelectorAll('[role="search"]').length
  },
  imagesWithoutAlt: [...document.querySelectorAll('img:not([alt])')].length,
  linksWithoutText: [...document.querySelectorAll('a')]
    .filter(a => !a.textContent?.trim() && !a.getAttribute('aria-label')).length,
  buttonsWithoutText: [...document.querySelectorAll('button')]
    .filter(b => !b.textContent?.trim() && !b.getAttribute('aria-label')).length,
  formInputsWithoutLabels: [...document.querySelectorAll('input:not([type="hidden"])')].filter(i => {
    const id = i.id;
    return !id || !document.querySelector(`label[for="${id}"]`);
  }).length,
  skipLink: !!document.querySelector('a[href="#main"], a[href="#content"], .skip-link, .skip-to-content'),
  focusVisible: !!document.querySelector(':focus-visible') || true, // hard to detect statically
  ariaLive: document.querySelectorAll('[aria-live]').length
};
console.log('Accessibility audit:', JSON.stringify(a11y, null, 2));
```

### Keyboard navigation test checklist
```
Manual checks to perform:
- Tab through the entire page: is the focus order logical?
- Can all interactive elements be reached by keyboard?
- Is focus visible on all focused elements?
- Do modals trap focus correctly?
- Does Escape close modals/drawers?
- Do dropdowns open with Enter/Space and navigate with arrows?
- Does the skip link work (if present)?
```
