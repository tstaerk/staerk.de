(() => {
  const id = 'G-LH1RKKZY8K';
  const key = 'staerk-analytics-v1';
  const german = document.documentElement.lang === 'de';
  const panel = document.createElement('aside');
  panel.className = 'analytics-choice';
  panel.innerHTML = german
    ? '<p>Mit deiner Zustimmung verwendet diese Website Google Analytics und Cookies, um Seitenaufrufe und die Nutzung der Website zu messen. Dabei werden Nutzungsdaten an Google übermittelt.</p><button>Ablehnen</button><button>Akzeptieren</button>'
    : '<p>With your permission, this site uses Google Analytics and cookies to measure page views and site usage. Usage data is sent to Google.</p><button>Decline</button><button>Accept</button>';
  const settings = document.createElement('button');
  settings.className = 'analytics-settings';
  settings.textContent = german ? 'Analyse-Einstellungen' : 'Analytics settings';
  document.body.append(settings, panel);
  let choice;
  try { choice = localStorage.getItem(key); } catch {}
  panel.hidden = choice === 'yes' || choice === 'no';
  const [decline, accept] = panel.querySelectorAll('button');
  settings.onclick = () => {
    panel.hidden = false;
    decline.focus();
  };

  function start() {
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    gtag('js', new Date());
    gtag('config', id, {allow_google_signals: false, allow_ad_personalization_signals: false});
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(tag);
  }

  function choose(next) {
    panel.hidden = true;
    if (choice === next) return;
    choice = next;
    try { localStorage.setItem(key, next); } catch {}
    window['ga-disable-' + id] = next === 'no';
    if (next === 'yes') {
      start();
    } else {
      for (const name of ['_ga', '_ga_' + id.slice(2)]) {
        document.cookie = name + '=; Max-Age=0; Path=/';
        document.cookie = name + '=; Max-Age=0; Path=/; Domain=staerk.de';
      }
      if (window.dataLayer) location.reload();
    }
  }
  decline.onclick = () => choose('no');
  accept.onclick = () => choose('yes');
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) location.reload();
  });
  if (choice === 'yes') start();
})();
