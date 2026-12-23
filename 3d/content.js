// Alle Texte der 3D-Tour (DE/EN). Hier anpassen, ohne die 3D-Logik anzufassen.

export const PROJECTS = [
  {
    id: 'lagebild', img: 'img/projects/lagebild.webp', featured: true,
    title: 'Lagebild',
    live: 'https://lagebild-five.vercel.app', repo: 'https://github.com/danizh910/lagebild',
    tags: ['Next.js', 'AI Agents', 'Open Data'],
    de: 'Standort-Briefing für jede Adresse in der Schweiz. Acht Agenten prüfen Lärm, ÖV, Schulen, Nachtleben, Risiken und Bauprojekte im Quartier – in einer Minute, jede Zahl mit Quelle.',
    en: 'Location briefing for any address in Switzerland. Eight agents check noise, public transport, schools, nightlife, risks and construction nearby – in one minute, every number sourced.'
  },
  {
    id: 'techno', img: 'img/projects/techno-viz.webp',
    title: 'TECHNO//VIZ',
    live: 'https://techno-visualisation-maker.vercel.app', repo: 'https://github.com/danizh910/techno_visualisation_maker',
    tags: ['Web Audio', 'Three.js', 'Sequencer'],
    de: 'Eigene Techno-Tracks im Browser bauen: Sounds als 3D-Objekte im Raum mischen, Sequencer, Klangdesign und Export als WAV oder Video.',
    en: 'Build techno tracks in the browser: mix sounds as 3D objects in a room, sequencer, sound design and export to WAV or video.'
  },
  {
    id: 'statistik', img: 'img/projects/statistik-hub.webp',
    title: 'Statistik Hub Schweiz',
    live: 'https://swissmarket-data-dashboard.vercel.app', repo: 'https://github.com/danizh910/swissmarket_data_dashboard',
    tags: ['BFS · SECO · SNB', 'Dashboard'],
    de: 'Die wichtigsten Wirtschaftszahlen der Schweiz an einem Ort: BIP, Inflation, Leitzins, Löhne, Leerwohnungen – mit Vergleichsmodus und Kaufkraft-Rechner.',
    en: 'Switzerland\'s key economic figures in one place: GDP, inflation, policy rate, wages, vacancies – with comparison mode and purchasing-power calculator.'
  },
  {
    id: 'regime', img: 'img/projects/regime.webp',
    title: 'Market Regime Detector',
    live: 'https://market-regime-detector-xi.vercel.app', repo: 'https://github.com/danizh910/market_regime_detector',
    tags: ['Python', 'Hidden Markov Model', 'Quant'],
    de: 'Erkennt mit einem Hidden-Markov-Modell automatisch Marktphasen – ruhig, Erholung, Stress – für Bitcoin, Aktienindizes und die Schweiz.',
    en: 'Uses a hidden Markov model to detect market regimes – calm, recovery, stress – for Bitcoin, equity indices and Switzerland.'
  },
  {
    id: 'werkbank', img: 'img/projects/ki-werkbank.webp',
    title: 'KI-Werkbank',
    live: 'https://ki-werkbank-six.vercel.app',
    tags: ['Geschäftsmodell', 'Gemini', 'MVP'],
    de: 'Schulprojekt (M396): Handwerker sprechen ihren Rapport per WhatsApp ein, die KI macht daraus einen fertigen Rapport fürs Büro. Mit Pricing und Demo.',
    en: 'School project (M396): tradespeople dictate their work report via WhatsApp, AI turns it into a finished report for the office. With pricing and demo.'
  },
  {
    id: 'mathe', img: 'img/projects/mathelerner.webp',
    title: 'Mathelerner',
    live: 'https://mathelerner.vercel.app', repo: 'https://github.com/danizh910/mathelerner',
    tags: ['Next.js', 'Lern-App'],
    de: 'Eine Mathe-App für meine Schwester: Themen mit Levels, Aufgaben, die mitwachsen, und kleine Erfolgserlebnisse.',
    en: 'A maths app for my sister: topics with levels, exercises that grow with her and small wins along the way.'
  },
  {
    id: 'danulingo', img: 'img/projects/danulingo.webp',
    title: 'Danulingo',
    live: 'https://danulingo.vercel.app', repo: 'https://github.com/danizh910/danulingo',
    tags: ['Next.js', 'Auth', 'Sprachen'],
    de: 'Mein eigenes Duolingo – zugeschnitten auf die Sprachen, die ich für meine Reisen lernen will.',
    en: 'My own Duolingo – tailored to the languages I want to learn for my travels.'
  },
  {
    id: 'docrypto', img: 'img/projects/do-crypto.webp',
    title: 'DO Crypto',
    live: 'https://do-crypto.vercel.app', repo: 'https://github.com/danizh910/DO-Crypto',
    tags: ['Web3', 'Sepolia Testnet'],
    de: 'Entstanden während meines Einsatzes im Digital Asset Hub: Prototyp einer Krypto-Bank mit Vaults, Staking und Compliance, live auf dem Ethereum-Testnet.',
    en: 'Built during my rotation in the Digital Asset Hub: a crypto bank prototype with vaults, staking and compliance, live on the Ethereum testnet.'
  }
];

const projectCards = (lang, filter) => `
  <div class="p3-grid">
    ${PROJECTS.filter(filter || (() => true)).map((p) => `
      <article class="p3-card${p.featured ? ' p3-featured' : ''}">
        <a class="p3-shot" href="${p.live}" target="_blank" rel="noopener noreferrer"><img src="${p.img}" alt="Screenshot ${p.title}" loading="lazy" /></a>
        <div class="p3-meta">
          <h3>${p.title}</h3>
          <p>${p[lang]}</p>
          <div class="p3-tags">${p.tags.map((t) => `<span>${t}</span>`).join('')}</div>
          <div class="p3-links">
            <a href="${p.live}" target="_blank" rel="noopener noreferrer">${lang === 'en' ? 'Open live' : 'Live ansehen'} ↗</a>
            ${p.repo ? `<a href="${p.repo}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>` : ''}
          </div>
        </div>
      </article>`).join('')}
  </div>`;

// Stationen im Raum (Reihenfolge = Navigation unten). target = Objekt im Raum.
const skills = (lang) => lang === 'en'
  ? `<h3 class="p3-h">Toolbox</h3><p class="p3-inline">Python · SQL · TypeScript · Next.js · Tailwind · Postgres (Neon / Supabase) · Vercel · Git · Power BI – and AI as a daily tool: Claude and ChatGPT for specs, prototypes and reviews. I check what comes out.</p>`
  : `<h3 class="p3-h">Werkzeugkasten</h3><p class="p3-inline">Python · SQL · TypeScript · Next.js · Tailwind · Postgres (Neon / Supabase) · Vercel · Git · Power BI – und AI als tägliches Werkzeug: Claude und ChatGPT für Spezifikation, Prototypen und Reviews. Was rauskommt, prüfe ich selbst.</p>`;

export const BUCKET = {
  de: [['Gleitschirm', 'Schweiz', 'CH'], ['Fallschirmsprung', 'Brasilien', 'BR'], ['Orang-Utans', 'Borneo', 'ID'], ['Maya-Stätten', 'Mexiko', 'MX'], ['Iron Ore Train', 'Mauretanien', 'MR'], ['3 Monate Berlin', 'Deutschland', 'DE']],
  en: [['Paragliding', 'Switzerland', 'CH'], ['Skydiving', 'Brazil', 'BR'], ['Orangutans', 'Borneo', 'ID'], ['Maya sites', 'Mexico', 'MX'], ['Iron ore train', 'Mauritania', 'MR'], ['3 months Berlin', 'Germany', 'DE']]
};

export const STATIONS = [
  {
    key: 'about', target: 'avatar',
    de: { label: 'Über mich', title: 'Hoi, ich bin Daniel.', html: `
      <p class="p3-lead">Aus Zürich, Lernender Entwickler digitales Business bei der Zürcher Kantonalbank und parallel an der Berufsmatur.</p>
      <p>Ich will Dinge bewegen: bei Projekten mitanpacken, die wichtig sind, und etwas verändern. Meine Mission ist ziemlich einfach – mein Leben wirklich leben und die Welt ein Stück besser machen.</p>
      <p>Freunde beschreiben mich als offen und zielstrebig. Im Job gelte ich als zuverlässig und gründlich – lieber richtig als schnell.</p>
      <h3 class="p3-h">3 Dinge, die nicht auf LinkedIn stehen</h3>
      <ol class="p3-steps"><li>Angefangen habe ich als <strong>Elektroinstallateur</strong> – und schnell gemerkt, dass es nicht meins ist.</li><li>Meine teuerste Lektion war <strong>ein falscher Klick</strong> beim Trading.</li><li>Ich habe mich beim ersten Besuch <strong>in Berlin verliebt</strong>.</li></ol>
      <h3 class="p3-h">Gerade jetzt</h3>
      <div class="p3-facts"><div><span>Baue</span>Diese Seite · Lagebild</div><div><span>Lerne</span>Spanisch · BMS-Endspurt</div><div><span>Höre</span>Hardgroove</div><div><span>Sprachen</span>DE · EN · etwas FR</div></div>` },
    en: { label: 'About me', title: 'Hi, I\'m Daniel.', html: `
      <p class="p3-lead">From Zurich, apprentice Digital Business Developer at Zürcher Kantonalbank, with the vocational baccalaureate on the side.</p>
      <p>I want to move things: get involved in projects that matter and change something. My mission is pretty simple – actually live my life and make the world a bit better.</p>
      <p>Friends describe me as open and driven. At work I\'m known as reliable and thorough – rather right than fast.</p>
      <h3 class="p3-h">3 things that aren\'t on LinkedIn</h3>
      <ol class="p3-steps"><li>I started out as an <strong>electrician apprentice</strong> – and quickly realised it wasn\'t for me.</li><li>My most expensive lesson was <strong>one wrong click</strong> while trading.</li><li>I <strong>fell in love with Berlin</strong> on my first visit.</li></ol>
      <h3 class="p3-h">Right now</h3>
      <div class="p3-facts"><div><span>Building</span>This site · Lagebild</div><div><span>Learning</span>Spanish · final BMS year</div><div><span>Listening</span>Hardgroove</div><div><span>Languages</span>DE · EN · some FR</div></div>` }
  },
  {
    key: 'story', target: 'data',
    de: { label: 'Meine Geschichte', title: 'Mit 14 im Bullenmarkt.', html: `
      <p class="p3-lead">Angefangen hat es während Corona mit Krypto. Ich war etwa 14 und wollte verstehen, warum sich Preise so bewegen, wie sie sich bewegen.</p>
      <p>Mit 15 habe ich aus 50 Franken 600 gemacht – und sie wegen einer einzigen falschen Einstellung beim Hebel-Trading komplett wieder verloren. Seitdem weiss ich, was Risiko wirklich heisst.</p>
      <p>Aus dem Hype wurde echtes Interesse: Wie entsteht Geld? Was machen Zentralbanken? Warum reagieren Märkte auf einen Leitzins? Genau diese Fragen haben mich zur Bank gebracht – und in meiner Berufsmaturitätsarbeit testen wir, ob ein mit AI gebauter Bitcoin-Trading-Bot Buy & Hold schlagen kann.</p>
      <p class="p3-note">Der Kurs auf dem Bildschirm ist übrigens live.</p>` },
    en: { label: 'My story', title: 'Age 14, in a bull market.', html: `
      <p class="p3-lead">It started with crypto during Covid. I was about 14 and wanted to understand why prices move the way they do.</p>
      <p>At 15 I turned 50 francs into 600 – and lost all of it again because of one wrong setting while trading with leverage. Since then I know what risk really means.</p>
      <p>The hype turned into real interest: Where does money come from? What do central banks do? Why do markets react to a policy rate? Those questions brought me to banking – and in my baccalaureate thesis we test whether an AI-built Bitcoin trading bot can beat buy & hold.</p>
      <p class="p3-note">By the way, the price on the screen is live.</p>` }
  },
  {
    key: 'career', target: 'diploma',
    de: { label: 'Werdegang', title: 'Vom Kabel zum Code.', html: `
      <p class="p3-lead">Gymi war nie mein Plan – ich wollte arbeiten, eigenes Geld verdienen und weg vom Schulpult.</p>
      <ol class="desk-timeline">
        <li><span class="dt-year">Start</span><strong>Elektroinstallateur</strong><span>Schnell gemerkt: nicht meins. Zwischen KV und Informatik konnte ich mich nicht entscheiden.</span></li>
        <li><span class="dt-year">Zufall</span><strong>Ein Flyer im BIZ Zürich</strong><span>Dort habe ich die Lehre Entwickler digitales Business entdeckt – genau die Mitte zwischen beidem.</span></li>
        <li><span class="dt-year">2023</span><strong>Lehre bei der Zürcher Kantonalbank</strong><span>Hätte ich am Anfang nie gedacht. Als einer der Ersten in dieser Lehre durfte ich meine Einsätze ziemlich frei wählen.</span></li>
        <li><span class="dt-year">Basislehrjahr</span><strong>Grundlagen</strong><span>8 Monate extern, 4 Monate bei der ZKB.</span></li>
        <li><span class="dt-year">8 Monate</span><strong>Dokumentenmanagement</strong></li>
        <li><span class="dt-year">8 Monate</span><strong>Digital Onboarding</strong></li>
        <li><span class="dt-year">8 Monate</span><strong>Digital Asset Hub</strong><span>Das Krypto-Team der ZKB. Hier ist auch DO Crypto entstanden, ein Prototyp einer Krypto-Bank.</span></li>
        <li><span class="dt-year">Aktuell · ca. 15 Monate</span><strong>Business Engineer im Asset Management</strong><span>Prozesse und Plattform rund um Fonds, institutionelle Kunden und Pensionskassen.</span></li>
        <li><span class="dt-year">Parallel</span><strong>Berufsmaturität, technische Richtung</strong><span>Abschluss zusammen mit der Lehre im Sommer 2027.</span></li>
      </ol>` },
    en: { label: 'Path', title: 'From cables to code.', html: `
      <p class="p3-lead">Grammar school was never my plan – I wanted to work, earn my own money and get away from the school desk.</p>
      <ol class="desk-timeline">
        <li><span class="dt-year">Start</span><strong>Electrician apprentice</strong><span>Quickly realised it wasn\'t for me. I couldn\'t decide between business and IT.</span></li>
        <li><span class="dt-year">By chance</span><strong>A flyer at the career centre</strong><span>That\'s where I found the Digital Business Developer apprenticeship – right between the two.</span></li>
        <li><span class="dt-year">2023</span><strong>Apprenticeship at Zürcher Kantonalbank</strong><span>Didn\'t expect that at first. As one of the first in this apprenticeship I could choose my rotations fairly freely.</span></li>
        <li><span class="dt-year">Foundation year</span><strong>Basics</strong><span>8 months external, 4 months at ZKB.</span></li>
        <li><span class="dt-year">8 months</span><strong>Document management</strong></li>
        <li><span class="dt-year">8 months</span><strong>Digital onboarding</strong></li>
        <li><span class="dt-year">8 months</span><strong>Digital Asset Hub</strong><span>ZKB\'s crypto team. Where DO Crypto came to life, a prototype of a crypto bank.</span></li>
        <li><span class="dt-year">Now · approx. 15 months</span><strong>Business Engineer in Asset Management</strong><span>Processes and platform around funds, institutional clients and pension funds.</span></li>
        <li><span class="dt-year">In parallel</span><strong>Vocational baccalaureate, technical track</strong><span>Graduating together with the apprenticeship in summer 2027.</span></li>
      </ol>` }
  },
  {
    key: 'projects', target: 'projects',
    de: { label: 'Projekte', title: 'Was ich baue.', html: `
      <p class="p3-lead">Lagebild ist aus einer Idee entstanden, die nicht funktioniert hat: Ich wollte mit Baukranen auf Google Maps vorhersagen, wie sich ein Quartier entwickelt. Daraus wurde ein Standort-Check für jede Adresse.</p>
      ${projectCards('de', (p) => ['lagebild', 'docrypto', 'statistik', 'techno', 'regime'].includes(p.id))}
      ${skills('de')}` },
    en: { label: 'Projects', title: 'What I build.', html: `
      <p class="p3-lead">Lagebild grew out of an idea that didn\'t work: I wanted to predict how a neighbourhood develops by counting construction cranes on Google Maps. It became a location check for any address.</p>
      ${projectCards('en', (p) => ['lagebild', 'docrypto', 'statistik', 'techno', 'regime'].includes(p.id))}
      ${skills('en')}` }
  },
  {
    key: 'life', target: 'speaker',
    de: { label: 'Freizeit', title: 'Möglichst viel erleben.', html: `
      <p class="p3-lead">Am liebsten bin ich mit Freunden unterwegs – auf Sidequests, in der Natur oder an einem Rave.</p>
      <div class="desk-chips">
        <div class="desk-chip"><strong>🎧 Hardgroove & Techno</strong><span>Am liebsten live. Deshalb habe ich TECHNO//VIZ gebaut – klick auf den Plattenspieler.</span></div>
        <div class="desk-chip"><strong>🧭 Sidequests</strong><span>Spontan raus, Neues ausprobieren, Lost Places. Dazu Gym und viel Natur.</span></div>
        <div class="desk-chip"><strong>🌍 Reisen</strong><span>Mit kleinem Budget möglichst viel sehen. Berlin hat mich am meisten geprägt.</span></div>
        <div class="desk-chip"><strong>🖨️ 3D-Druck & Basteln</strong><span>Eigene Teile entwerfen und drucken, dazu ein eigener AI-Assistent auf dem Raspberry Pi.</span></div>
        <div class="desk-chip"><strong>🐈‍⬛ Katze</strong><span>Frisst gerade viel Zeit – aber gute Zeit.</span></div>
      </div>
      <p><button type="button" class="p3-play" data-music>▶ Hardgroove-Loop abspielen</button></p>` },
    en: { label: 'Free time', title: 'See as much as possible.', html: `
      <p class="p3-lead">I\'m happiest out with friends – on side quests, in nature or at a rave.</p>
      <div class="desk-chips">
        <div class="desk-chip"><strong>🎧 Hardgroove & techno</strong><span>Best experienced live. That\'s why I built TECHNO//VIZ – click the turntable.</span></div>
        <div class="desk-chip"><strong>🧭 Side quests</strong><span>Heading out spontaneously, trying new things, lost places. Plus the gym and lots of nature.</span></div>
        <div class="desk-chip"><strong>🌍 Travel</strong><span>Seeing as much as possible on a small budget. Berlin left the biggest mark.</span></div>
        <div class="desk-chip"><strong>🖨️ 3D printing & tinkering</strong><span>Designing and printing my own parts, plus my own AI assistant on a Raspberry Pi.</span></div>
        <div class="desk-chip"><strong>🐈‍⬛ Cat</strong><span>Eats up a lot of time right now – good time though.</span></div>
      </div>
      <p><button type="button" class="p3-play" data-music>▶ Play hardgroove loop</button></p>` }
  },
  {
    key: 'next', target: 'workflow',
    de: { label: 'Was als Nächstes', title: 'Was noch kommt.', html: `
      <p class="p3-lead">Im Sommer 2027 schliesse ich Lehre und BMS ab. Danach will ich reisen, studieren und irgendwann etwas Eigenes aufbauen – mit genug Freiheit, um alles zu machen, was ich mir vornehme.</p>
      <div class="p3-facts"><div><span>2027</span>Lehre + BMS fertig</div><div><span>Danach</span>Reisen</div><div><span>Studium</span>FH / Uni Raum Zürich</div><div><span>Langfristig</span>Eigenes Unternehmen</div></div>
      <p class="p3-note">Meine Bucketlist hängt an der Pinnwand.</p>` },
    en: { label: 'What\'s next', title: 'What\'s coming.', html: `
      <p class="p3-lead">In summer 2027 I finish my apprenticeship and baccalaureate. After that I want to travel, study and eventually build something of my own – with enough freedom to do whatever I set my mind to.</p>
      <div class="p3-facts"><div><span>2027</span>Apprenticeship + BMS done</div><div><span>Then</span>Travel</div><div><span>University</span>Around Zurich</div><div><span>Long term</span>My own company</div></div>
      <h3 class="p3-h">Bucket list</h3>
      <ul class="p3-bucket">${'BUCKET_EN'}</ul>` }
  },
  {
    key: 'card', target: 'card', overlay: true,
    de: { label: 'Kontakt' }, en: { label: 'Contact' }
  }
];
STATIONS.forEach((st) => ['de', 'en'].forEach((l) => { if (st[l].html) st[l].html = st[l].html.replace(`BUCKET_${l.toUpperCase()}`, BUCKET[l].map((b) => `<li>${b}</li>`).join('')); }));

export const UI = {
  de: {
    hint: 'Klick auf ein Objekt oder wähl ein Thema', music: '▶ Hardgroove-Loop abspielen', musicStop: '■ Musik stoppen', classic: 'Klassische Ansicht ↓', close: 'Schliessen', prev: 'Zurück', next: 'Weiter',
    saveContact: 'Kontakt speichern', copyMail: 'E-Mail kopieren', copied: 'Kopiert ✓', flip: 'Umdrehen',
    cardRole: 'Entwickler digitales Business EFZ', cardSub: 'Daten · AI · Finanzmärkte', cardOrg: 'Zürcher Kantonalbank · Zürich'
  },
  en: {
    hint: 'Click an object or pick a topic', music: '▶ Play hardgroove loop', musicStop: '■ Stop music', classic: 'Classic view ↓', close: 'Close', prev: 'Back', next: 'Next',
    saveContact: 'Save contact', copyMail: 'Copy e-mail', copied: 'Copied ✓', flip: 'Flip',
    cardRole: 'Digital Business Developer EFZ', cardSub: 'Data · AI · Financial markets', cardOrg: 'Zürcher Kantonalbank · Zurich'
  }
};

export const CONTACT = {
  name: 'Daniel Luterbach',
  email: 'daniel.luterbach06@gmail.com',
  linkedin: 'https://www.linkedin.com/in/daniel-luterbach-a1b34b308/',
  github: 'https://github.com/danizh910',
  web: 'https://mysitedl.vercel.app'
};
