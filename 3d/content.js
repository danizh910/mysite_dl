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

// Tour-Stationen in Reihenfolge. target = Objekt im Raum.
export const STEPS = [
  {
    key: 'hello', target: 'avatar',
    de: { kicker: 'Hoi', title: 'Ich bin Daniel.', text: '19, aus Zürich. Lernender Entwickler digitales Business bei der Zürcher Kantonalbank und parallel an der Berufsmatur. Willkommen an meinem Pult.' },
    en: { kicker: 'Hi', title: 'I\'m Daniel.', text: '19, from Zurich. Apprentice Digital Business Developer at Zürcher Kantonalbank, with the vocational baccalaureate on the side. Welcome to my desk.' }
  },
  {
    key: 'origin', target: 'data',
    de: {
      kicker: 'Wie alles anfing', title: 'Mit 14 im Bullenmarkt.',
      text: 'Während Corona bin ich in Krypto reingerutscht. Seitdem lässt mich die Frage nicht los, wie Märkte und unser Geldsystem eigentlich funktionieren.',
      more: `<p class="p3-lead">Angefangen hat es mit Krypto, mitten im Bullenmarkt während Corona. Ich war etwa 14 und wollte verstehen, warum sich Preise so bewegen, wie sie sich bewegen.</p>
        <p>Daraus wurde ein Interesse am ganzen Finanzsystem: Wie entsteht Geld? Was machen Zentralbanken? Warum reagieren Märkte auf einen Leitzins? Genau diese Fragen haben mich zur Bank und ins Asset Management gebracht.</p>
        <p>Heute baue ich Werkzeuge dazu: einen Detektor für Marktphasen, ein Dashboard mit Schweizer Wirtschaftsdaten und – als Berufsmaturitätsarbeit – einen KI-gestützt entwickelten Trading-Bot für Bitcoin, den wir im Backtesting gegen Buy & Hold antreten lassen.</p>
        ${projectCards('de', (p) => ['regime', 'statistik', 'docrypto'].includes(p.id))}`
    },
    en: {
      kicker: 'How it started', title: 'Age 14, in a bull market.',
      text: 'During Covid I stumbled into crypto. Ever since, I\'ve been hooked on how markets and our monetary system actually work.',
      more: `<p class="p3-lead">It started with crypto, right in the bull market during Covid. I was about 14 and wanted to understand why prices move the way they do.</p>
        <p>That grew into an interest in the whole financial system: Where does money come from? What do central banks do? Why do markets react to a policy rate? Those questions led me to banking and into asset management.</p>
        <p>Today I build tools around it: a market regime detector, a dashboard of Swiss economic data and – as my baccalaureate thesis – an AI-assisted Bitcoin trading bot that we backtest against buy & hold.</p>
        ${projectCards('en', (p) => ['regime', 'statistik', 'docrypto'].includes(p.id))}`
    }
  },
  {
    key: 'lehre', target: 'diploma',
    de: {
      kicker: 'Meine Lehre', title: 'Business trifft Technik.',
      text: 'Vier Jahre Entwickler digitales Business EFZ: Prozesse verstehen, Daten auswerten, digitale Lösungen bauen. Abschluss im Sommer 2027, zusammen mit der BMS.',
      more: `<p class="p3-lead">Entwickler digitales Business EFZ ist eine noch junge Lehre an der Schnittstelle von Business und Informatik. Man lernt, Abläufe zu verstehen, Daten auszuwerten und daraus digitale Lösungen zu machen.</p>
        <ol class="desk-timeline">
          <li><span class="dt-year">2023 – 2027</span><strong>Lehre bei der Zürcher Kantonalbank</strong><span>Im Ausbildungsprogramm IT Next Generation, mit Einsätzen in verschiedenen Teams.</span></li>
          <li><span class="dt-year">Berufsfachschule</span><strong>Module, die ich mag</strong><span>Daten auswerten und interpretieren, Geschäftsmodelle entwerfen, Datenschutz, agile Projekte.</span></li>
          <li><span class="dt-year">Parallel</span><strong>Berufsmaturität, technische Richtung</strong><span>Mit einer Abschlussarbeit über KI-gestützte Softwareentwicklung am Beispiel eines Trading-Bots.</span></li>
          <li><span class="dt-year">Danach</span><strong>Studium im Blick</strong><span>Ich schaue mir Fachhochschulen und Unis im Raum Zürich an – gerne auch mit Richtung Entrepreneurship.</span></li>
        </ol>`
    },
    en: {
      kicker: 'My apprenticeship', title: 'Where business meets tech.',
      text: 'Four years as a Digital Business Developer EFZ: understanding processes, analysing data, building digital solutions. Graduating in summer 2027, together with the baccalaureate.',
      more: `<p class="p3-lead">Digital Business Developer EFZ is a young Swiss apprenticeship at the intersection of business and IT. You learn to understand processes, analyse data and turn both into digital solutions.</p>
        <ol class="desk-timeline">
          <li><span class="dt-year">2023 – 2027</span><strong>Apprenticeship at Zürcher Kantonalbank</strong><span>In the IT Next Generation programme, rotating through different teams.</span></li>
          <li><span class="dt-year">Vocational school</span><strong>Modules I enjoy</strong><span>Data analysis, business model design, data protection, agile projects.</span></li>
          <li><span class="dt-year">In parallel</span><strong>Vocational baccalaureate, technical track</strong><span>Thesis on AI-assisted software development, using a trading bot as the case.</span></li>
          <li><span class="dt-year">Next</span><strong>University in sight</strong><span>Exploring universities of applied sciences and universities around Zurich – entrepreneurship included.</span></li>
        </ol>`
    }
  },
  {
    key: 'station', target: 'badge',
    de: {
      kicker: 'Aktuell', title: 'Business Engineer im Asset Management.',
      text: 'Ich arbeite an Prozessen und der Plattform, die das Asset Management trägt – von Fonds über institutionelle Kunden bis zu Pensionskassen.',
      more: `<p class="p3-lead">Im Asset Management sehe ich jeden Tag, wie die Theorie aus meinen Krypto-Anfängen in der echten Finanzwelt aussieht.</p>
        <div class="desk-chips">
          <div class="desk-chip"><strong>Prozesse & Plattform</strong><span>Abläufe rund um Fondsmanagement, institutionelle Kunden und Pensionskassen verstehen und verbessern.</span></div>
          <div class="desk-chip"><strong>Fachwissen aufbauen</strong><span>Strategische und taktische Asset Allocation, Private Markets, Fondsprodukte.</span></div>
          <div class="desk-chip"><strong>Brücke sein</strong><span>Zwischen Fachbereich und Technik übersetzen – genau das, wofür meine Lehre gemacht ist.</span></div>
        </div>`
    },
    en: {
      kicker: 'Right now', title: 'Business Engineer in Asset Management.',
      text: 'I work on the processes and platform behind asset management – from funds to institutional clients and pension funds.',
      more: `<p class="p3-lead">In asset management I see every day what the theory from my crypto beginnings looks like in the real financial world.</p>
        <div class="desk-chips">
          <div class="desk-chip"><strong>Processes & platform</strong><span>Understanding and improving workflows around fund management, institutional clients and pension funds.</span></div>
          <div class="desk-chip"><strong>Building expertise</strong><span>Strategic and tactical asset allocation, private markets, fund products.</span></div>
          <div class="desk-chip"><strong>Being the bridge</strong><span>Translating between business and tech – exactly what my apprenticeship is about.</span></div>
        </div>`
    }
  },
  {
    key: 'lagebild', target: 'projects',
    de: {
      kicker: 'Mein Lieblingsprojekt', title: 'Lagebild.',
      text: 'Bevor man eine Wohnung unterschreibt, will man wissen, wie das Quartier wirklich ist. Lagebild lässt acht KI-Agenten jede Adresse in der Schweiz prüfen.',
      more: projectCards('de', (p) => p.id === 'lagebild')
    },
    en: {
      kicker: 'My favourite project', title: 'Lagebild.',
      text: 'Before you sign a lease, you want to know what the neighbourhood is really like. Lagebild sends eight AI agents to check any address in Switzerland.',
      more: projectCards('en', (p) => p.id === 'lagebild')
    }
  },
  {
    key: 'projects', target: 'projects', screen: 'cycle',
    de: { kicker: 'Was ich baue', title: 'Ideen, die online gehen.', text: 'Ich baue gerne Dinge, die ich selbst brauche – vom Wirtschafts-Dashboard über eine Lern-App für meine Schwester bis zum eigenen Techno-Studio im Browser.', more: projectCards('de', (p) => !['danulingo', 'docrypto'].includes(p.id)) },
    en: { kicker: 'What I build', title: 'Ideas that ship.', text: 'I like building things I actually need – from an economic dashboard to a learning app for my sister to my own techno studio in the browser.', more: projectCards('en', (p) => !['danulingo', 'docrypto'].includes(p.id)) }
  },
  {
    key: 'skills', target: 'skills',
    de: { kicker: 'Werkzeugkasten', title: 'Python, SQL, TypeScript – und AI.', text: 'Ich nutze AI als Werkzeug, um schneller zu bauen – und prüfe, was rauskommt. Von der Spezifikation bis zum Deploy auf Vercel.', more: 'section:#skills' },
    en: { kicker: 'Toolbox', title: 'Python, SQL, TypeScript – and AI.', text: 'I use AI as a tool to build faster – and I check what comes out. From spec to deploy on Vercel.', more: 'section:#skills' }
  },
  {
    key: 'life', target: 'speaker',
    de: {
      kicker: 'Mehr als Code', title: 'Techno, Basteln, Unterwegs sein.',
      text: 'Ich höre Hardgroove und Techno, baue Elektronik und drucke in 3D, reise mit kleinem Budget und lerne Spanisch.',
      more: `<div class="desk-chips">
          <div class="desk-chip"><strong>🎧 Musik</strong><span>Hardgroove, Hard Techno, Industrial. Deshalb gibt es TECHNO//VIZ – mein eigenes Techno-Studio im Browser.</span></div>
          <div class="desk-chip"><strong>🛠️ Maker</strong><span>Bambu Lab 3D-Drucker, Smart-Home-Gadgets mit ESP32, ein eigener AI-Assistent auf dem Raspberry Pi 5 und ein Notrufknopf für meine Grossmutter.</span></div>
          <div class="desk-chip"><strong>🌍 Reisen</strong><span>Lange Wochenenden, kleines Budget, viel erleben. Lost Places, Abenteuer, neue Städte.</span></div>
          <div class="desk-chip"><strong>🗣️ Sprachen</strong><span>Gerade Spanisch – mit meiner eigenen App Danulingo.</span></div>
        </div>
        ${projectCards('de', (p) => ['techno', 'danulingo'].includes(p.id))}`
    },
    en: {
      kicker: 'More than code', title: 'Techno, tinkering, travelling.',
      text: 'I listen to hardgroove and techno, build electronics and 3D-print, travel on a small budget and I\'m learning Spanish.',
      more: `<div class="desk-chips">
          <div class="desk-chip"><strong>🎧 Music</strong><span>Hardgroove, hard techno, industrial. That\'s why TECHNO//VIZ exists – my own techno studio in the browser.</span></div>
          <div class="desk-chip"><strong>🛠️ Maker</strong><span>Bambu Lab 3D printer, smart home gadgets with ESP32, my own AI assistant on a Raspberry Pi 5 and an emergency button for my grandmother.</span></div>
          <div class="desk-chip"><strong>🌍 Travel</strong><span>Long weekends, small budget, lots to see. Lost places, adventure, new cities.</span></div>
          <div class="desk-chip"><strong>🗣️ Languages</strong><span>Currently Spanish – with my own app Danulingo.</span></div>
        </div>
        ${projectCards('en', (p) => ['techno', 'danulingo'].includes(p.id))}`
    }
  },
  {
    key: 'workflow', target: 'workflow',
    de: { kicker: 'Wie ich arbeite', title: 'Verstehen. Bauen. Prüfen.', text: 'Erst das Problem verstehen, dann in kleinen Schritten bauen, AI sinnvoll einsetzen und alles testen und dokumentieren.', more: 'section:#workflow' },
    en: { kicker: 'How I work', title: 'Understand. Build. Verify.', text: 'Understand the problem first, then build in small steps, use AI wisely, test and document everything.', more: 'section:#workflow' }
  },
  {
    key: 'card', target: 'card',
    de: { kicker: 'Meine Karte', title: 'Lass uns reden.', text: 'Meine Visitenkarte liegt auf dem Pult – nimm sie mit.' },
    en: { kicker: 'My card', title: 'Let\'s talk.', text: 'My business card is on the desk – take it with you.' }
  }
];

export const UI = {
  de: {
    more: 'Mehr erfahren', pause: 'Pause', play: 'Weiter', prev: 'Zurück', next: 'Weiter', explore: 'Selbst erkunden',
    restart: 'Tour starten', hint: 'Klick auf die leuchtenden Objekte', classic: 'Klassische Ansicht ↓', close: 'Schliessen',
    loading: '3D lädt', saveContact: 'Kontakt speichern', copyMail: 'E-Mail kopieren', copied: 'Kopiert ✓', flip: 'Umdrehen',
    labels: { avatar: 'Daniel', data: 'Wie alles anfing', diploma: 'Meine Lehre', badge: 'Aktuell', projects: 'Projekte', skills: 'Skills', speaker: 'Mehr als Code', workflow: 'Arbeitsweise', card: 'Visitenkarte', mug: 'Über mich' },
    cardRole: 'Entwickler digitales Business EFZ', cardSub: 'Daten · AI · Finanzmärkte', cardOrg: 'Zürcher Kantonalbank · Zürich'
  },
  en: {
    more: 'Learn more', pause: 'Pause', play: 'Play', prev: 'Back', next: 'Next', explore: 'Explore myself',
    restart: 'Start tour', hint: 'Click the glowing objects', classic: 'Classic view ↓', close: 'Close',
    loading: 'Loading 3D', saveContact: 'Save contact', copyMail: 'Copy e-mail', copied: 'Copied ✓', flip: 'Flip',
    labels: { avatar: 'Daniel', data: 'How it started', diploma: 'Apprenticeship', badge: 'Right now', projects: 'Projects', skills: 'Skills', speaker: 'More than code', workflow: 'How I work', card: 'Business card', mug: 'About me' },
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
