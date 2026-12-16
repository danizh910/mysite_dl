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
    de: 'Prototyp einer Krypto-Bank: Vaults, Staking und Compliance in einer Oberfläche, live auf dem Ethereum-Testnet.',
    en: 'Prototype of a crypto bank: vaults, staking and compliance in one interface, live on the Ethereum testnet.'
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
const skillsHtml = (lang) => lang === 'en' ? `
  <div class="desk-chips">
    <div class="desk-chip"><strong>Languages & data</strong><span>Python and SQL (advanced), TypeScript / JavaScript, HTML / CSS, basics in PHP and Java.</span></div>
    <div class="desk-chip"><strong>Stack</strong><span>Next.js, Tailwind, Postgres (Neon / Supabase), Vercel, Git, Docker, APIs, Power BI.</span></div>
    <div class="desk-chip"><strong>AI as a tool</strong><span>Claude and ChatGPT for specs, prototypes and code reviews. I check what comes out.</span></div>
  </div>
  <h3 class="p3-h">How I work</h3>
  <ol class="p3-steps"><li><strong>Understand</strong> the problem and who it is for.</li><li><strong>Build</strong> in small, testable steps.</li><li><strong>Use AI</strong> to iterate faster, not to replace thinking.</li><li><strong>Test & document</strong> so others can follow.</li></ol>` : `
  <div class="desk-chips">
    <div class="desk-chip"><strong>Sprachen & Daten</strong><span>Python und SQL (fortgeschritten), TypeScript / JavaScript, HTML / CSS, Grundlagen in PHP und Java.</span></div>
    <div class="desk-chip"><strong>Stack</strong><span>Next.js, Tailwind, Postgres (Neon / Supabase), Vercel, Git, Docker, APIs, Power BI.</span></div>
    <div class="desk-chip"><strong>AI als Werkzeug</strong><span>Claude und ChatGPT für Spezifikation, Prototypen und Code-Reviews. Was rauskommt, prüfe ich selbst.</span></div>
  </div>
  <h3 class="p3-h">So arbeite ich</h3>
  <ol class="p3-steps"><li><strong>Verstehen</strong>, was das Problem ist und für wen.</li><li><strong>Bauen</strong> in kleinen, testbaren Schritten.</li><li><strong>AI nutzen</strong>, um schneller zu iterieren, nicht statt zu denken.</li><li><strong>Testen & dokumentieren</strong>, damit andere mitkommen.</li></ol>`;

export const STATIONS = [
  {
    key: 'about', target: 'avatar',
    de: { label: 'Über mich', title: 'Hoi, ich bin Daniel.', html: `
      <p class="p3-lead">19, aus Zürich. Ich mache die Lehre als Entwickler digitales Business bei der Zürcher Kantonalbank und parallel die Berufsmatur.</p>
      <p>Mich interessiert, wie Dinge funktionieren – Märkte, Geld, Software – und ich baue gerne selbst etwas daraus. Meistens ist es ein Problem aus meinem Alltag, das mich nicht loslässt, bis es eine kleine App dafür gibt.</p>
      <div class="p3-facts"><div><span>Ort</span>Zürich</div><div><span>Lehre</span>2023 – 2027</div><div><span>Schule</span>BMS technisch</div><div><span>Fokus</span>Daten · AI · Finanz</div></div>` },
    en: { label: 'About me', title: 'Hi, I\'m Daniel.', html: `
      <p class="p3-lead">19, from Zurich. I\'m an apprentice Digital Business Developer at Zürcher Kantonalbank, with the vocational baccalaureate on the side.</p>
      <p>I\'m curious how things work – markets, money, software – and I like building something out of it. Usually it starts with a problem from my own life that bugs me until there\'s a small app for it.</p>
      <div class="p3-facts"><div><span>Based in</span>Zurich</div><div><span>Apprenticeship</span>2023 – 2027</div><div><span>School</span>Technical BMS</div><div><span>Focus</span>Data · AI · Finance</div></div>` }
  },
  {
    key: 'origin', target: 'data',
    de: { label: 'Wie alles anfing', title: 'Mit 14 im Bullenmarkt.', html: `
      <p class="p3-lead">Angefangen hat es mit Krypto, mitten im Bullenmarkt während Corona. Ich war etwa 14 und wollte verstehen, warum sich Preise so bewegen, wie sie sich bewegen.</p>
      <p>Daraus wurde ein Interesse am ganzen Finanzsystem: Wie entsteht Geld? Was machen Zentralbanken? Warum reagieren Märkte auf einen Leitzins? Genau diese Fragen haben mich zur Bank und ins Asset Management gebracht.</p>
      <p>Heute baue ich Werkzeuge dazu – und in meiner Berufsmaturitätsarbeit untersuchen wir, ob sich mit KI-gestützter Entwicklung ein Bitcoin-Trading-Bot bauen lässt, der im Backtesting Buy & Hold schlägt.</p>
      ${projectCards('de', (p) => ['regime', 'statistik', 'docrypto'].includes(p.id))}` },
    en: { label: 'How it started', title: 'Age 14, in a bull market.', html: `
      <p class="p3-lead">It started with crypto, right in the bull market during Covid. I was about 14 and wanted to understand why prices move the way they do.</p>
      <p>That grew into an interest in the whole financial system: Where does money come from? What do central banks do? Why do markets react to a policy rate? Those questions led me to banking and into asset management.</p>
      <p>Today I build tools around it – and for my baccalaureate thesis we\'re testing whether AI-assisted development can produce a Bitcoin trading bot that beats buy & hold in backtesting.</p>
      ${projectCards('en', (p) => ['regime', 'statistik', 'docrypto'].includes(p.id))}` }
  },
  {
    key: 'lehre', target: 'diploma',
    de: { label: 'Lehre', title: 'Business trifft Technik.', html: `
      <p class="p3-lead">Entwickler digitales Business EFZ ist eine junge Lehre zwischen Business und Informatik: Abläufe verstehen, Daten auswerten und daraus digitale Lösungen bauen.</p>
      <ol class="desk-timeline">
        <li><span class="dt-year">2023 – 2027</span><strong>Lehre bei der Zürcher Kantonalbank</strong><span>Im Programm IT Next Generation, mit Einsätzen in verschiedenen Teams.</span></li>
        <li><span class="dt-year">Berufsfachschule</span><strong>Module, die ich mag</strong><span>Daten auswerten, Geschäftsmodelle entwerfen, Datenschutz, agile Projekte.</span></li>
        <li><span class="dt-year">Parallel</span><strong>Berufsmaturität, technische Richtung</strong><span>Abschlussarbeit über KI-gestützte Softwareentwicklung.</span></li>
        <li><span class="dt-year">Danach</span><strong>Studium im Blick</strong><span>Ich schaue mir FH und Uni im Raum Zürich an – gerne auch Richtung Entrepreneurship.</span></li>
      </ol>` },
    en: { label: 'Apprenticeship', title: 'Where business meets tech.', html: `
      <p class="p3-lead">Digital Business Developer EFZ is a young Swiss apprenticeship between business and IT: understand processes, analyse data and turn both into digital solutions.</p>
      <ol class="desk-timeline">
        <li><span class="dt-year">2023 – 2027</span><strong>Apprenticeship at Zürcher Kantonalbank</strong><span>In the IT Next Generation programme, rotating through different teams.</span></li>
        <li><span class="dt-year">Vocational school</span><strong>Modules I enjoy</strong><span>Data analysis, business model design, data protection, agile projects.</span></li>
        <li><span class="dt-year">In parallel</span><strong>Vocational baccalaureate, technical track</strong><span>Thesis on AI-assisted software development.</span></li>
        <li><span class="dt-year">Next</span><strong>University in sight</strong><span>Exploring universities around Zurich – entrepreneurship included.</span></li>
      </ol>` }
  },
  {
    key: 'work', target: 'badge',
    de: { label: 'Aktuell', title: 'Business Engineer im Asset Management.', html: `
      <p class="p3-lead">Im Asset Management sehe ich jeden Tag, wie die Theorie aus meinen Krypto-Anfängen in der echten Finanzwelt aussieht.</p>
      <div class="desk-chips">
        <div class="desk-chip"><strong>Prozesse & Plattform</strong><span>Abläufe rund um Fondsmanagement, institutionelle Kunden und Pensionskassen verstehen und verbessern.</span></div>
        <div class="desk-chip"><strong>Fachwissen</strong><span>Strategische und taktische Asset Allocation, Private Markets, Fondsprodukte.</span></div>
        <div class="desk-chip"><strong>Brücke sein</strong><span>Zwischen Fachbereich und Technik übersetzen – genau dafür ist meine Lehre gemacht.</span></div>
      </div>` },
    en: { label: 'Right now', title: 'Business Engineer in Asset Management.', html: `
      <p class="p3-lead">In asset management I see every day what the theory from my crypto beginnings looks like in the real financial world.</p>
      <div class="desk-chips">
        <div class="desk-chip"><strong>Processes & platform</strong><span>Understanding and improving workflows around fund management, institutional clients and pension funds.</span></div>
        <div class="desk-chip"><strong>Expertise</strong><span>Strategic and tactical asset allocation, private markets, fund products.</span></div>
        <div class="desk-chip"><strong>Being the bridge</strong><span>Translating between business and tech – exactly what my apprenticeship is about.</span></div>
      </div>` }
  },
  {
    key: 'projects', target: 'projects',
    de: { label: 'Projekte', title: 'Was ich baue.', html: `<p class="p3-lead">Ich baue gerne Dinge, die ich selbst brauche. Mein Lieblingsprojekt ist Lagebild.</p>${projectCards('de', (p) => !['danulingo', 'docrypto'].includes(p.id))}` },
    en: { label: 'Projects', title: 'What I build.', html: `<p class="p3-lead">I like building things I actually need. My favourite project is Lagebild.</p>${projectCards('en', (p) => !['danulingo', 'docrypto'].includes(p.id))}` }
  },
  {
    key: 'skills', target: 'skills',
    de: { label: 'Skills', title: 'Werkzeugkasten.', html: skillsHtml('de') },
    en: { label: 'Skills', title: 'Toolbox.', html: skillsHtml('en') }
  },
  {
    key: 'life', target: 'speaker',
    de: { label: 'Freizeit', title: 'Mehr als Code.', html: `
      <div class="desk-chips">
        <div class="desk-chip"><strong>🎧 Musik</strong><span>Hardgroove, Hard Techno, Industrial. Deshalb gibt es TECHNO//VIZ – mein Techno-Studio im Browser.</span></div>
        <div class="desk-chip"><strong>🛠️ Maker</strong><span>3D-Drucker, Smart-Home-Gadgets mit ESP32, ein eigener AI-Assistent auf dem Raspberry Pi 5 und ein Notrufknopf für meine Grossmutter.</span></div>
        <div class="desk-chip"><strong>🌍 Reisen</strong><span>Lange Wochenenden, kleines Budget, viel erleben. Lost Places, Abenteuer, neue Städte.</span></div>
        <div class="desk-chip"><strong>🗣️ Sprachen</strong><span>Gerade Spanisch – mit meiner eigenen App Danulingo.</span></div>
      </div>
      ${projectCards('de', (p) => ['techno', 'danulingo'].includes(p.id))}` },
    en: { label: 'Free time', title: 'More than code.', html: `
      <div class="desk-chips">
        <div class="desk-chip"><strong>🎧 Music</strong><span>Hardgroove, hard techno, industrial. That\'s why TECHNO//VIZ exists – my techno studio in the browser.</span></div>
        <div class="desk-chip"><strong>🛠️ Maker</strong><span>3D printer, smart home gadgets with ESP32, my own AI assistant on a Raspberry Pi 5 and an emergency button for my grandmother.</span></div>
        <div class="desk-chip"><strong>🌍 Travel</strong><span>Long weekends, small budget, lots to see. Lost places, adventure, new cities.</span></div>
        <div class="desk-chip"><strong>🗣️ Languages</strong><span>Currently Spanish – with my own app Danulingo.</span></div>
      </div>
      ${projectCards('en', (p) => ['techno', 'danulingo'].includes(p.id))}` }
  },
  {
    key: 'card', target: 'card', overlay: true,
    de: { label: 'Kontakt' }, en: { label: 'Contact' }
  }
];

export const UI = {
  de: {
    hint: 'Klick auf ein Objekt oder wähl ein Thema', classic: 'Klassische Ansicht ↓', close: 'Schliessen', prev: 'Zurück', next: 'Weiter',
    saveContact: 'Kontakt speichern', copyMail: 'E-Mail kopieren', copied: 'Kopiert ✓', flip: 'Umdrehen',
    cardRole: 'Entwickler digitales Business EFZ', cardSub: 'Daten · AI · Finanzmärkte', cardOrg: 'Zürcher Kantonalbank · Zürich'
  },
  en: {
    hint: 'Click an object or pick a topic', classic: 'Classic view ↓', close: 'Close', prev: 'Back', next: 'Next',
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
