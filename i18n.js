// ═══════════════════════════════════
// I18N.JS – Rw_9 Bio-Link Language System
// ═══════════════════════════════════

const LANGS = [
  { code: 'de', flag: '🇩🇪', name: 'Deutsch' },
  { code: 'en', flag: '🇬🇧', name: 'English' },
  { code: 'es', flag: '🇪🇸', name: 'Español' },
  { code: 'fr', flag: '🇫🇷', name: 'Français' },
  { code: 'pt', flag: '🇧🇷', name: 'Português' },
];

const LOCALE_MAP = { de: 'de-DE', en: 'en-US', es: 'es-ES', fr: 'fr-FR', pt: 'pt-BR' };

const I18N = {
  de: {
    'boot.sub': 'DESIGNER & SKRIPTER',
    'boot.hint': '⏎ ENTER drücken oder tippen, um zu starten',
    'hero.tagline': '— DESIGNER & SKRIPTER —',
    'hero.profileHint': 'Profil ansehen →',
    'link.youtube.desc': 'Mein Kanal',
    'link.tiktok.desc': 'drag2832 · {n} Follower',
    'link.github.desc': 'Rw967 · Code & Skripte',
    'link.spotify.desc': 'Browser-Playlist',
    'link.contact.title': 'Kontakt',
    'link.contact.desc': 'Über mich & Design',
    'contact.title': 'Lass uns reden',
    'contact.bio': 'Ich bin Designer & Scripter und baue am Wochenende mit viel Zeit und Liebe an Webseiten, Designs und kleinen Tools. Wenn du sehen willst, was ich schon gebaut habe, oder mit mir über ein Projekt reden willst — schreib mir einfach.',
    'contact.nameLabel': 'Mein Name',
    'contact.hint': 'Tippen, um den Namen zu kopieren',
    'contact.copied': '✅ Name kopiert!',
    'reaction.info': '👍 War die Seite gut? Gib einen Daumen nach oben — oder nach unten wenn nicht!',
    'toast.liked': '👍 Danke! Das freut mich!',
    'footer.privacy': 'Datenschutz & Haftung',
    'footer.tagline': 'Designer & Skripter · Keine Kooperation mit Rocket League.',
    'profile.back': 'Zurück',
    'profile.tagScripter': 'Scripter',
    'profile.tagDesigner': 'Designer',
    'profile.bio1': 'DESIGNER & SKRIPTER on · Rocket League · Roblox and More..',
    'profile.bio2': 'He/Him · Mitglied seit Nov. 2024 · Scripter Erfahrung seit 2 Jahren',
    'profile.statRL': 'Rocket League',
    'profile.statFollower': 'Follower',
    'profile.statAchievements': 'Achievements',
    'profile.linksTitle': '– Verknüpfungen –',
    'profile.link.tiktok': 'drag2832 · {n} Follower',
    'legal.title': 'Rechtliche Hinweise',
    'legal.contentTitle': 'Haftung für Inhalte',
    'legal.contentText': 'Als Diensteanbieter sind wir gemäß § 7 Abs. 1 TMG für eigene Inhalte verantwortlich. Nach §§ 8–10 TMG sind wir nicht verpflichtet, übermittelte fremde Informationen zu überwachen.',
    'legal.linksTitle': 'Haftung für Links',
    'legal.linksText': 'Unser Angebot enthält Links zu Webseiten Dritter, auf deren Inhalte wir keinen Einfluss haben.',
    'legal.linksNote': 'Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar.',
    'legal.copyrightTitle': 'Urheberrecht',
    'legal.copyrightText': 'Die Inhalte unterliegen dem deutschen Urheberrecht. Vervielfältigung bedarf der schriftlichen Zustimmung des Erstellers.',
    'legal.jurisdiction': 'Dieser Hinweis unterliegt deutschem Recht, unabhängig von der gewählten Sprache.',
    'legal.cta': 'Verstanden',
    'visitPopup.header': '👁 Besucherinfo',
    'visitPopup.visits': 'Besuche gesamt',
    'visitPopup.likes': 'Daumen hoch gesamt',
    'visitPopup.active': 'Mindestens aktive Besucher',
    'visitPopup.note': 'Live-Zähler für alle Besucher weltweit — für jeden gleich, egal von welchem Gerät.',
    'easterEgg.text': '🥚 Easter Egg gefunden! Du bist ein echter Entdecker, Rw_9 approved ✅',
    'player.spotifyTip': 'Auf Spotify öffnen',
    'lang.panelTitle': 'Sprache wählen',
    'lang.loading': 'Sprache wird geladen',
  },
  en: {
    'boot.sub': 'DESIGNER & SCRIPTER',
    'boot.hint': '⏎ Press ENTER or tap to start',
    'hero.tagline': '— DESIGNER & SCRIPTER —',
    'hero.profileHint': 'View profile →',
    'link.youtube.desc': 'My Channel',
    'link.tiktok.desc': 'drag2832 · {n} Followers',
    'link.github.desc': 'Rw967 · Code & Scripts',
    'link.spotify.desc': 'Browser Playlist',
    'link.contact.title': 'Contact',
    'link.contact.desc': 'About me & design',
    'contact.title': "Let's talk",
    'contact.bio': "I'm a designer & scripter who spends weekends building websites, designs and little tools with a lot of care. If you want to see what I've built, or talk about a project — just reach out.",
    'contact.nameLabel': 'My Name',
    'contact.hint': 'Tap to copy the name',
    'contact.copied': '✅ Name copied!',
    'reaction.info': '👍 Was this page any good? Give it a thumbs up — or down if not!',
    'toast.liked': '👍 Thanks! That means a lot!',
    'footer.privacy': 'Privacy & Liability',
    'footer.tagline': 'Designer & Scripter · No affiliation with Rocket League.',
    'profile.back': 'Back',
    'profile.tagScripter': 'Scripter',
    'profile.tagDesigner': 'Designer',
    'profile.bio1': 'DESIGNER & SCRIPTER on · Rocket League · Roblox and More..',
    'profile.bio2': 'He/Him · Member since Nov. 2024 · Scripting experience for 2 years',
    'profile.statRL': 'Rocket League',
    'profile.statFollower': 'Followers',
    'profile.statAchievements': 'Achievements',
    'profile.linksTitle': '– Links –',
    'profile.link.tiktok': 'drag2832 · {n} Followers',
    'legal.title': 'Legal Notice',
    'legal.contentTitle': 'Responsibility for Content',
    'legal.contentText': "As a service provider, we're responsible for our own content under German law (§ 7 (1) TMG). Under §§ 8–10 TMG, we're not obligated to monitor transmitted third-party information.",
    'legal.linksTitle': 'Responsibility for Links',
    'legal.linksText': 'Our site contains links to external websites whose content we have no influence over.',
    'legal.linksNote': 'No illegal content was identifiable at the time of linking.',
    'legal.copyrightTitle': 'Copyright',
    'legal.copyrightText': 'This content is subject to German copyright law. Reproduction requires the written consent of the creator.',
    'legal.jurisdiction': 'This notice is governed by German law, regardless of the language selected.',
    'legal.cta': 'Got it',
    'visitPopup.header': '👁 Visitor Info',
    'visitPopup.visits': 'Total visits',
    'visitPopup.likes': 'Total thumbs up',
    'visitPopup.active': 'Active visitors, at least',
    'visitPopup.note': 'Live counter for every visitor worldwide — the same number for everyone, on any device.',
    'easterEgg.text': "🥚 Easter egg found! You're a real explorer, Rw_9 approved ✅",
    'player.spotifyTip': 'Open on Spotify',
    'lang.panelTitle': 'Choose language',
    'lang.loading': 'Loading language',
  },
  es: {
    'boot.sub': 'DISEÑADOR Y SCRIPTER',
    'boot.hint': '⏎ Pulsa ENTER o toca para empezar',
    'hero.tagline': '— DISEÑADOR Y SCRIPTER —',
    'hero.profileHint': 'Ver perfil →',
    'link.youtube.desc': 'Mi Canal',
    'link.tiktok.desc': 'drag2832 · {n} Seguidores',
    'link.github.desc': 'Rw967 · Código y Scripts',
    'link.spotify.desc': 'Playlist del Navegador',
    'link.contact.title': 'Contacto',
    'link.contact.desc': 'Sobre mí y diseño',
    'contact.title': 'Hablemos',
    'contact.bio': 'Soy diseñador y scripter, y paso los fines de semana construyendo webs, diseños y pequeñas herramientas con mucho cariño. Si quieres ver lo que ya he hecho, o hablar sobre un proyecto, simplemente escríbeme.',
    'contact.nameLabel': 'Mi Nombre',
    'contact.hint': 'Toca para copiar el nombre',
    'contact.copied': '✅ ¡Nombre copiado!',
    'reaction.info': '👍 ¿Te gustó la página? Dale un pulgar arriba — o abajo si no!',
    'toast.liked': '👍 ¡Gracias! Significa mucho.',
    'footer.privacy': 'Privacidad y Responsabilidad',
    'footer.tagline': 'Diseñador y Scripter · Sin cooperación con Rocket League.',
    'profile.back': 'Atrás',
    'profile.tagScripter': 'Scripter',
    'profile.tagDesigner': 'Diseñador',
    'profile.bio1': 'DISEÑADOR Y SCRIPTER en · Rocket League · Roblox y más..',
    'profile.bio2': 'Él · Miembro desde nov. 2024 · Experiencia con scripts desde hace 2 años',
    'profile.statRL': 'Rocket League',
    'profile.statFollower': 'Seguidores',
    'profile.statAchievements': 'Logros',
    'profile.linksTitle': '– Enlaces –',
    'profile.link.tiktok': 'drag2832 · {n} Seguidores',
    'legal.title': 'Aviso Legal',
    'legal.contentTitle': 'Responsabilidad del Contenido',
    'legal.contentText': 'Como proveedor de servicios, somos responsables de nuestro propio contenido conforme al § 7 párr. 1 TMG (ley alemana). Según los §§ 8–10 TMG, no estamos obligados a supervisar información de terceros transmitida.',
    'legal.linksTitle': 'Responsabilidad de los Enlaces',
    'legal.linksText': 'Nuestro sitio contiene enlaces a webs de terceros sobre cuyo contenido no tenemos ninguna influencia.',
    'legal.linksNote': 'No se reconoció contenido ilegal en el momento de enlazar.',
    'legal.copyrightTitle': 'Derechos de Autor',
    'legal.copyrightText': 'El contenido está sujeto a la ley alemana de derechos de autor. La reproducción requiere el consentimiento escrito del creador.',
    'legal.jurisdiction': 'Este aviso se rige por la ley alemana, sin importar el idioma seleccionado.',
    'legal.cta': 'Entendido',
    'visitPopup.header': '👁 Info de Visitantes',
    'visitPopup.visits': 'Visitas totales',
    'visitPopup.likes': 'Total de likes',
    'visitPopup.active': 'Visitantes activos, al menos',
    'visitPopup.note': 'Contador en vivo para todos los visitantes del mundo — igual para todos, en cualquier dispositivo.',
    'easterEgg.text': '🥚 ¡Easter egg encontrado! Eres un verdadero explorador, aprobado por Rw_9 ✅',
    'player.spotifyTip': 'Abrir en Spotify',
    'lang.panelTitle': 'Elegir idioma',
    'lang.loading': 'Cargando idioma',
  },
  fr: {
    'boot.sub': 'DESIGNER & SCRIPTEUR',
    'boot.hint': "⏎ Appuie sur ENTRÉE ou touche l'écran pour commencer",
    'hero.tagline': '— DESIGNER & SCRIPTEUR —',
    'hero.profileHint': 'Voir le profil →',
    'link.youtube.desc': 'Ma Chaîne',
    'link.tiktok.desc': 'drag2832 · {n} Abonnés',
    'link.github.desc': 'Rw967 · Code & Scripts',
    'link.spotify.desc': 'Playlist Navigateur',
    'link.contact.title': 'Contact',
    'link.contact.desc': 'À propos & design',
    'contact.title': 'Discutons',
    'contact.bio': "Je suis designer & scripteur, et je passe mes week-ends à construire des sites, des designs et de petits outils avec beaucoup de soin. Si tu veux voir ce que j'ai déjà créé, ou parler d'un projet — écris-moi tout simplement.",
    'contact.nameLabel': 'Mon Nom',
    'contact.hint': 'Touche pour copier le nom',
    'contact.copied': '✅ Nom copié !',
    'reaction.info': "👍 Cette page t'a plu ? Mets un pouce vers le haut — ou vers le bas sinon !",
    'toast.liked': '👍 Merci ! Ça me touche vraiment !',
    'footer.privacy': 'Confidentialité & Responsabilité',
    'footer.tagline': 'Designer & Scripteur · Aucune coopération avec Rocket League.',
    'profile.back': 'Retour',
    'profile.tagScripter': 'Scripter',
    'profile.tagDesigner': 'Designer',
    'profile.bio1': 'DESIGNER & SCRIPTEUR sur · Rocket League · Roblox et plus..',
    'profile.bio2': 'Il · Membre depuis nov. 2024 · Expérience en scripting depuis 2 ans',
    'profile.statRL': 'Rocket League',
    'profile.statFollower': 'Abonnés',
    'profile.statAchievements': 'Succès',
    'profile.linksTitle': '– Liens –',
    'profile.link.tiktok': 'drag2832 · {n} Abonnés',
    'legal.title': 'Mentions Légales',
    'legal.contentTitle': 'Responsabilité du Contenu',
    'legal.contentText': "En tant que fournisseur de services, nous sommes responsables de notre propre contenu selon le § 7 al. 1 TMG (droit allemand). Selon les §§ 8–10 TMG, nous ne sommes pas tenus de surveiller les informations de tiers transmises.",
    'legal.linksTitle': 'Responsabilité des Liens',
    'legal.linksText': "Notre site contient des liens vers des sites tiers sur le contenu desquels nous n'avons aucune influence.",
    'legal.linksNote': "Aucun contenu illégal n'était identifiable au moment de la mise en lien.",
    'legal.copyrightTitle': "Droits d'Auteur",
    'legal.copyrightText': "Le contenu est soumis au droit d'auteur allemand. Toute reproduction nécessite le consentement écrit du créateur.",
    'legal.jurisdiction': 'Cet avis est régi par le droit allemand, quelle que soit la langue sélectionnée.',
    'legal.cta': 'Compris',
    'visitPopup.header': '👁 Infos Visiteurs',
    'visitPopup.visits': 'Visites totales',
    'visitPopup.likes': 'Total de pouces levés',
    'visitPopup.active': 'Visiteurs actifs, au moins',
    'visitPopup.note': 'Compteur en direct pour tous les visiteurs du monde entier — identique pour tous, sur tout appareil.',
    'easterEgg.text': '🥚 Easter egg trouvé ! Tu es un vrai explorateur, approuvé par Rw_9 ✅',
    'player.spotifyTip': 'Ouvrir sur Spotify',
    'lang.panelTitle': 'Choisir la langue',
    'lang.loading': 'Chargement de la langue',
  },
  pt: {
    'boot.sub': 'DESIGNER & SCRIPTER',
    'boot.hint': '⏎ Aperte ENTER ou toque para começar',
    'hero.tagline': '— DESIGNER & SCRIPTER —',
    'hero.profileHint': 'Ver perfil →',
    'link.youtube.desc': 'Meu Canal',
    'link.tiktok.desc': 'drag2832 · {n} Seguidores',
    'link.github.desc': 'Rw967 · Código & Scripts',
    'link.spotify.desc': 'Playlist do Navegador',
    'link.contact.title': 'Contato',
    'link.contact.desc': 'Sobre mim & design',
    'contact.title': 'Vamos conversar',
    'contact.bio': 'Sou designer & scripter e passo os fins de semana criando sites, designs e pequenas ferramentas com bastante carinho. Se quiser ver o que já fiz, ou falar sobre um projeto — é só me escrever.',
    'contact.nameLabel': 'Meu Nome',
    'contact.hint': 'Toque para copiar o nome',
    'contact.copied': '✅ Nome copiado!',
    'reaction.info': '👍 A página estava boa? Dá um joinha pra cima — ou pra baixo se não!',
    'toast.liked': '👍 Valeu! Isso significa muito!',
    'footer.privacy': 'Privacidade & Responsabilidade',
    'footer.tagline': 'Designer & Scripter · Sem cooperação com a Rocket League.',
    'profile.back': 'Voltar',
    'profile.tagScripter': 'Scripter',
    'profile.tagDesigner': 'Designer',
    'profile.bio1': 'DESIGNER & SCRIPTER em · Rocket League · Roblox e mais..',
    'profile.bio2': 'Ele · Membro desde nov. 2024 · Experiência com scripts há 2 anos',
    'profile.statRL': 'Rocket League',
    'profile.statFollower': 'Seguidores',
    'profile.statAchievements': 'Conquistas',
    'profile.linksTitle': '– Links –',
    'profile.link.tiktok': 'drag2832 · {n} Seguidores',
    'legal.title': 'Avisos Legais',
    'legal.contentTitle': 'Responsabilidade pelo Conteúdo',
    'legal.contentText': 'Como prestador de serviços, somos responsáveis pelo nosso próprio conteúdo conforme o § 7 Abs. 1 TMG (lei alemã). Conforme os §§ 8–10 TMG, não somos obrigados a monitorar informações de terceiros transmitidas.',
    'legal.linksTitle': 'Responsabilidade pelos Links',
    'legal.linksText': 'Nosso site contém links para sites de terceiros sobre cujo conteúdo não temos nenhuma influência.',
    'legal.linksNote': 'Nenhum conteúdo ilegal era reconhecível no momento da vinculação.',
    'legal.copyrightTitle': 'Direitos Autorais',
    'legal.copyrightText': 'O conteúdo está sujeito à lei alemã de direitos autorais. A reprodução requer o consentimento por escrito do criador.',
    'legal.jurisdiction': 'Este aviso é regido pela lei alemã, independentemente do idioma selecionado.',
    'legal.cta': 'Entendi',
    'visitPopup.header': '👁 Info de Visitantes',
    'visitPopup.visits': 'Visitas totais',
    'visitPopup.likes': 'Total de joinhas',
    'visitPopup.active': 'Visitantes ativos, no mínimo',
    'visitPopup.note': 'Contador ao vivo para todos os visitantes do mundo — igual pra todo mundo, em qualquer dispositivo.',
    'easterEgg.text': '🥚 Easter egg encontrado! Você é um verdadeiro explorador, aprovado por Rw_9 ✅',
    'player.spotifyTip': 'Abrir no Spotify',
    'lang.panelTitle': 'Escolher idioma',
    'lang.loading': 'Carregando idioma',
  },
};

function rw9GetLang() {
  return localStorage.getItem('rw9_lang') || 'de';
}
function rw9SetLang(code) {
  localStorage.setItem('rw9_lang', code);
}
function rw9T(key, lang) {
  lang = lang || rw9GetLang();
  const dict = I18N[lang] || I18N.de;
  return dict[key] !== undefined ? dict[key] : (I18N.de[key] || key);
}
function rw9Locale(lang) {
  return LOCALE_MAP[lang || rw9GetLang()] || 'de-DE';
}
function rw9FmtNum(n, lang) {
  try { return new Intl.NumberFormat(rw9Locale(lang)).format(n); } catch (e) { return String(n); }
}
function rw9FmtCompact(n, lang) {
  try { return new Intl.NumberFormat(rw9Locale(lang), { notation: 'compact', maximumFractionDigits: 1 }).format(n); } catch (e) { return String(n); }
}
function rw9FmtDate(iso, lang) {
  try {
    const d = new Date(iso + 'T00:00:00');
    return new Intl.DateTimeFormat(rw9Locale(lang), { day: '2-digit', month: '2-digit', year: 'numeric' }).format(d);
  } catch (e) { return iso; }
}

function rw9ApplyTranslations(lang) {
  document.documentElement.setAttribute('lang', lang);

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = rw9T(key, lang);
  });

  document.querySelectorAll('[data-i18n-tpl]').forEach(el => {
    const key = el.getAttribute('data-i18n-tpl');
    const n = el.getAttribute('data-i18n-n') || '0';
    const formatted = rw9FmtNum(parseInt(n, 10), lang);
    el.textContent = rw9T(key, lang).replace('{n}', formatted);
  });

  const langCodeEl = document.getElementById('langCode');
  if (langCodeEl) langCodeEl.textContent = lang.toUpperCase();

  document.querySelectorAll('.lang-opt').forEach(opt => {
    opt.classList.toggle('active', opt.getAttribute('data-lang') === lang);
  });
}

function rw9BuildLangPanel() {
  const panel = document.getElementById('langPanel');
  if (!panel) return;
  const current = rw9GetLang();
  const title = panel.querySelector('.lang-panel-title');
  panel.innerHTML = '';
  if (title) panel.appendChild(title);
  else {
    const t = document.createElement('div');
    t.className = 'lang-panel-title';
    t.setAttribute('data-i18n', 'lang.panelTitle');
    t.textContent = rw9T('lang.panelTitle', current);
    panel.appendChild(t);
  }
  LANGS.forEach(l => {
    const btn = document.createElement('button');
    btn.className = 'lang-opt' + (l.code === current ? ' active' : '');
    btn.setAttribute('data-lang', l.code);
    btn.innerHTML = `<span class="lang-flag">${l.flag}</span><span class="lang-opt-name">${l.name}</span><span class="lang-check">✓</span>`;
    btn.addEventListener('click', () => rw9SwitchLanguage(l.code));
    panel.appendChild(btn);
  });
}

function rw9SwitchLanguage(newLang) {
  if (newLang === rw9GetLang()) { rw9CloseLangPanel(); return; }
  rw9CloseLangPanel();
  const meta = LANGS.find(l => l.code === newLang) || LANGS[0];
  const runner = window.rw9RunLoader || function (opts, done) { done && done(); };
  runner({
    logoHTML: meta.flag,
    subText: rw9T('lang.loading', newLang) + '…',
    fast: true,
  }, () => {
    rw9SetLang(newLang);
    rw9ApplyTranslations(newLang);
  });
}

function rw9OpenLangPanel() {
  document.getElementById('langPanel').classList.add('open');
  document.getElementById('langToggle').classList.add('open');
}
function rw9CloseLangPanel() {
  const panel = document.getElementById('langPanel');
  const toggle = document.getElementById('langToggle');
  if (panel) panel.classList.remove('open');
  if (toggle) toggle.classList.remove('open');
}

function rw9InitLangSwitcher() {
  rw9BuildLangPanel();
  const toggle = document.getElementById('langToggle');
  const panel = document.getElementById('langPanel');
  if (!toggle || !panel) return;
  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    if (panel.classList.contains('open')) rw9CloseLangPanel();
    else rw9OpenLangPanel();
  });
  document.addEventListener('click', (e) => {
    if (!panel.contains(e.target) && !toggle.contains(e.target)) rw9CloseLangPanel();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') rw9CloseLangPanel(); });
}

window.RW9_I18N = {
  LANGS,
  applyTranslations: rw9ApplyTranslations,
  getLang: rw9GetLang,
  setLang: rw9SetLang,
  t: rw9T,
  fmtNum: rw9FmtNum,
  fmtCompact: rw9FmtCompact,
  fmtDate: rw9FmtDate,
  initLangSwitcher: rw9InitLangSwitcher,
};
