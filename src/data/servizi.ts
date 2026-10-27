// Servizi dello studio. Testi dalle pagine originali di matteocasariarchitetto.weebly.com (refusi corretti, elenchi ricomposti),
// URL invariati senza ".html". **grassetto** viene reso come <strong>.
// Le FAQ sono riformulate SOLO con informazioni presenti sul sito originale (da far approvare al cliente).

export type Block =
  | { type: "split"; eyebrow?: string; title: string; paras: string[]; img: string; reverse?: boolean; contain?: boolean; list?: string[] }
  | { type: "cards"; eyebrow?: string; title: string; intro?: string[]; items: { title: string; text: string; tag?: string }[]; cols?: 2 | 3 | 4 }
  | { type: "checklist"; title: string; intro?: string[]; items: string[]; outro?: string[]; img?: string; contain?: boolean }
  | { type: "phases"; title: string; intro?: string[]; items: { title: string; text: string; img?: string; tag?: string }[] }
  | { type: "gallery"; title?: string; caption?: string; images: string[]; layout?: "triptych" | "pair" | "grid"; contain?: boolean }
  | { type: "band"; eyebrow?: string; title: string; paras: string[] }
  | { type: "text"; title: string; paras: string[]; list?: string[] }
  | { type: "table"; eyebrow?: string; title: string; intro?: string; head: [string, string, string]; rows: [string, string, string][] }
  | { type: "specs"; eyebrow?: string; title: string; intro?: string; paras: string[]; specs: [string, string][]; img?: string }
  | { type: "videos"; title?: string; intro?: string; items: { id: string; thumb: string; title: string }[] }
  | { type: "credential"; title: string; text: string; img: string };

export type Servizio = {
  slug: string;
  nav: string;
  name: string;
  serviceType: string;
  h1: string;
  seoTitle: string;
  description: string;
  hero: string;
  heroSplit?: boolean;
  heroPosition?: string;
  card: string;
  cardContain?: boolean;
  short: string;
  lead: string;
  tags: string[];
  blocks: Block[];
  cta: string;
  faq: { q: string; a: string }[];
  progetti?: string[];
};

export const servizi: Servizio[] = [
  {
    slug: "progettazione-direzione-lavori-e-collaudo",
    nav: "Progettazione e direzione lavori",
    name: "Progettazione, direzione lavori e collaudo",
    serviceType: "Progettazione architettonica e direzione lavori",
    h1: "Progettazione, direzione lavori e *collaudo* a Mirandola",
    seoTitle: "Progettazione e direzione lavori a Mirandola | Arch. Casari",
    description:
      "Architettura a tutte le scale nella bassa modenese: studi di fattibilità, PDC, SCIA, CIL, autorizzazioni paesaggistiche, direzione lavori generale e specialistica, collaudi. Studio Arch. Matteo Casari, Mirandola.",
    hero: "progettazione/schizzo",
    card: "progettazione/schizzo",
    short: "Architettura a tutte le scale, dalle pratiche edilizie (PDC, SCIA, CIL, sanatorie) alla direzione lavori e ai collaudi in corso d’opera.",
    lead:
      "Lo studio di architettura **Matteo Casari Architetto** di Mirandola si occupa di **architettura a tutte le scale** – studi di fattibilità, progettazione paesaggistica, interni, restauro – offrendo servizi professionali che vanno **dalla progettazione alla realizzazione delle opere**.",
    tags: ["Pratiche edilizie", "Direzione lavori", "Collaudi", "Restauro"],
    blocks: [
      {
        type: "split",
        eyebrow: "Progettazione",
        title: "Dal permesso di costruire all’agibilità",
        paras: [
          "Lo studio redige tutte le pratiche necessarie a costruire, ristrutturare o regolarizzare un immobile e segue l’iter con gli enti fino alla richiesta di **abitabilità/agibilità**.",
        ],
        list: [
          "Permessi di Costruire (PDC)",
          "S.C.I.A. e C.I.L.",
          "Accertamenti di conformità",
          "Autorizzazioni paesaggistiche",
          "Vincolo idrogeologico",
          "Richiesta di abitabilità e agibilità",
        ],
        img: "progettazione/progetti-edili",
        contain: true,
      },
      {
        type: "text",
        title: "La direzione lavori",
        paras: [
          "Le attività di **direzione lavori** iniziano già alla conclusione delle fasi di progettazione, con la verifica della completezza e dell’adeguatezza dei documenti progettuali rispetto alle normative in vigore. Questa fase comprende l’analisi critica della documentazione e la supervisione dello sviluppo dei progetti costruttivi, con particolare attenzione al **cost control**; la verifica dei documenti d’appalto conclude la progettazione.",
          "In fase di realizzazione le opere di tutte le categorie (edili, strutturali, impiantistiche, facciate, acustica, certificazione ambientale) vengono realizzate dai professionisti incaricati delle **direzioni lavori specialistiche**, sotto la direzione e la responsabilità del Direttore Lavori. Lo studio propone sia la **direzione lavori generale** sia le direzioni specialistiche e l’assistenza ai collaudi.",
        ],
      },
      {
        type: "cards",
        eyebrow: "Cosa comprende",
        title: "Il servizio di direzione lavori, punto per punto",
        cols: 3,
        items: [
          { title: "Supervisione tecnica e normativa", text: "Sorveglianza costante in tutte le fasi costruttive, per un’esecuzione a regola d’arte e conforme al progetto e agli accordi contrattuali. Riunioni settimanali programmate con verbali condivisi." },
          { title: "Rapporti con gli enti", text: "Gestione dei rapporti con enti pubblici e pubbliche amministrazioni per gli adempimenti tecnico-amministrativi connessi all’incarico." },
          { title: "Controllo dei materiali", text: "Verifica delle schede tecniche delle forniture e delle modalità di esecuzione; se necessario campionature, prove di laboratorio o visite negli stabilimenti di produzione." },
          { title: "Non conformità e varianti", text: "Analisi delle non conformità, interventi per eliminare difetti progettuali o esecutivi e valutazione comparativa delle soluzioni tecniche." },
          { title: "Tempi, costi e contabilità", text: "Programmazione delle fasi e verifica dello stato di avanzamento secondo il cronoprogramma, contabilità di cantiere, certificati di avanzamento lavori e coordinamento dei progettisti." },
          { title: "Fine lavori e agibilità", text: "Assistenza ai collaudi, documentazione “as built”, certificazioni strutturali e al fuoco, pratiche per abitabilità/agibilità e CPI, verbali di ultimazione e chiusura contabile." },
        ],
      },
      {
        type: "checklist",
        title: "Il collaudo in corso d’opera",
        intro: ["Lo studio ha un’esperienza quinquennale nel collaudo. Il compito del collaudatore in corso d’opera è:"],
        items: [
          "verificare che la struttura progettata corrisponda a quella realizzata, con ispezioni nelle varie fasi costruttive;",
          "controllare i certificati delle prove sui materiali strutturali impiegati;",
          "esaminare le indagini realizzate per il progetto, come quella geotecnica;",
          "verificare che tutti gli elementi strutturali superino le verifiche di legge;",
          "imporre nuove prove o verifiche in caso di dubbi sulla bontà della realizzazione.",
        ],
        outro: ["Le consulenze sul collaudo riguardano **collaudi amministrativi**, **collaudi tecnico-funzionali** e **collaudi delle strutture in calcestruzzo, legno o acciaio**."],
        img: "progettazione/collaudo",
      },
      {
        type: "gallery",
        title: "In cantiere",
        images: ["progettazione/sopralluogo", "progettazione/tecnici-cantiere", "progettazione/cantiere-tramonto", "progettazione/gru-cantiere"],
        layout: "grid",
      },
    ],
    cta: "Hai un progetto da avviare o un cantiere da seguire?",
    faq: [
      { q: "Quali pratiche edilizie segue lo studio?", a: "Permessi di Costruire (PDC), SCIA, CIL, accertamenti di conformità, autorizzazioni paesaggistiche, vincolo idrogeologico e richiesta di abitabilità/agibilità." },
      { q: "Lo studio fa anche direzione lavori?", a: "Sì: direzione lavori generale e direzioni specialistiche, con riunioni settimanali, controllo di materiali, tempi e costi, contabilità di cantiere e assistenza fino al collaudo e alla chiusura dei lavori." },
      { q: "Che tipi di collaudo vengono seguiti?", a: "Collaudi amministrativi, tecnico-funzionali e collaudi delle strutture in calcestruzzo, legno o acciaio, anche in corso d’opera." },
    ],
    progetti: ["dehor-chiosco-kakao-san-felice-sul-panaro", "cimitero-san-possidonio", "muro-di-cinta-via-smerieri-mirandola"],
  },
  {
    slug: "architettura-dinterni",
    nav: "Architettura d’interni",
    name: "Architettura d’interni",
    serviceType: "Architettura d'interni e interior design",
    h1: "Architettura d’interni e *interior design*",
    seoTitle: "Interior design e interni a Mirandola | Arch. Matteo Casari",
    description:
      "Interior design per case, appartamenti e uffici nella bassa modenese: progetto di cucine, bagni, zona giorno e notte, arredi su misura e servizio chiavi in mano con un unico interlocutore.",
    hero: "interni/living-2",
    card: "interni/sala-da-pranzo",
    short: "Interior design per case, appartamenti e uffici: arredi su misura, disegni esecutivi e servizio chiavi in mano con un unico interlocutore.",
    lead:
      "Lo studio si occupa di **interior design**, architettura di interni, decorazione e arredamento per **case, appartamenti e uffici**: progetta e realizza cucine, camere, bagni, salotti, armadi, tendaggi e tessuti per la zona giorno e la zona notte.",
    tags: ["Case e appartamenti", "Uffici", "Arredi su misura", "Chiavi in mano"],
    blocks: [
      {
        type: "split",
        eyebrow: "Il progetto",
        title: "Funzionalità, design e prezzo accessibile",
        paras: [
          "I nostri progetti si caratterizzano per il giusto mix di **funzionalità, praticità, design, eco-sostenibilità e prezzo accessibile**. I servizi sono creati e gestiti per garantire la massima efficacia ed efficienza in termini di qualità, tempi e costi di realizzazione.",
          "Prima della fase produttiva ogni progetto viene sviluppato nei **disegni esecutivi**: ogni componente di arredo è analizzato in tutti i suoi particolari tecnici ed estetici. L’ingegnerizzazione di ogni componente garantisce elevati standard qualitativi e soluzioni produttive più convenienti.",
        ],
        img: "interni/sala-da-pranzo",
      },
      {
        type: "split",
        eyebrow: "Chiavi in mano",
        title: "Un unico interlocutore, dall’idea all’opera finita",
        paras: [
          "Siamo in grado di offrire il **servizio chiavi in mano**, affiancando il cliente in ogni fase: dallo studio di fattibilità allo sviluppo del progetto, dalla definizione degli aspetti tecnici, finanziari, legislativi e amministrativi alla scelta dei materiali, fino all’esecuzione dell’opera.",
        ],
        img: "interni/living-1",
        reverse: true,
      },
    ],
    cta: "Vuoi ripensare gli spazi della tua casa o del tuo ufficio?",
    faq: [
      { q: "Per quali ambienti progettate gli interni?", a: "Case, appartamenti e uffici: cucine, camere, bagni, salotti, zona giorno e zona notte, con arredi, tendaggi e tessuti su misura." },
      { q: "Offrite un servizio chiavi in mano?", a: "Sì: lo studio affianca il cliente dalla fattibilità alla scelta dei materiali fino all’esecuzione, con un unico interlocutore anche per gli aspetti tecnici, amministrativi e finanziari." },
      { q: "Gli arredi vengono disegnati su misura?", a: "Sì. Prima della produzione ogni componente viene sviluppato nei disegni esecutivi e ingegnerizzato, per garantire qualità e soluzioni produttive più convenienti." },
    ],
    progetti: ["tim-academy-bologna", "tim-academy-ancona", "dehor-chiosco-kakao-san-felice-sul-panaro"],
  },
  {
    slug: "rendering-architettonici-esterni-ed-interni",
    nav: "Rendering architettonici",
    name: "Rendering architettonici",
    serviceType: "Rendering architettonico e modellazione 3D",
    h1: "Rendering architettonici *emozionali* per presentare i progetti",
    seoTitle: "Rendering architettonici a Mirandola | Arch. Matteo Casari",
    description:
      "Render fotorealistici, modellazione 3D, render 360° e fotomontaggi in alta qualità per studi di architettura e privati: progetti più chiari, più vendibili, con risparmio di tempo e denaro.",
    hero: "progetti/villette-bassa-modenese/render-03",
    card: "progetti/villette-bassa-modenese/render-08",
    short: "Render fotorealistici, modellazione 3D, render 360° e fotomontaggi in alta qualità per presentare un progetto prima che esista.",
    lead:
      "Lo studio di architettura dell’**Arch. Matteo Casari** a Mirandola offre **render fotorealistici, modellazione 3D, render 360°, fotomontaggi** e render 3D in alta qualità: siamo specializzati nella presentazione efficace dei progetti, per aiutare studi di architettura e privati a ottenere un prodotto **più facilmente vendibile** e di maggiore appeal visivo, risparmiando tempo e denaro.",
    tags: ["Render fotorealistici", "Modellazione 3D", "Render 360°", "Fotomontaggi"],
    blocks: [
      {
        type: "split",
        eyebrow: "Perché un rendering",
        title: "L’evoluzione della progettualità in ottica tecnologica",
        paras: [
          "L’architettura è in continua evoluzione grazie al supporto tecnologico. I **rendering architettonici** sono tra gli strumenti più utili e apprezzati, sia dal progettista sia dal cliente finale, per **coinvolgere emotivamente** chi deve scegliere.",
          "Sono la **naturale evoluzione dei disegni di progetto**: piante e prospetti indicano dimensioni, superfici e altezze ma lasciano troppo spazio alla fantasia e non sono abbastanza chiari per i non addetti ai lavori. Il render mostra come il progetto si presenterà davvero.",
        ],
        img: "rendering/evoluzione",
        contain: true,
      },
      {
        type: "gallery",
        title: "Studi di villette nella bassa modenese",
        caption: "Render di studio per case unifamiliari e bifamiliari, 2024/25.",
        images: ["progetti/villette-bassa-modenese/render-01", "progetti/villette-bassa-modenese/render-05", "progetti/villette-bassa-modenese/render-11", "progetti/villette-bassa-modenese/render-16", "progetti/villette-bassa-modenese/render-19", "progetti/villette-bassa-modenese/render-21"],
        layout: "triptych",
      },
      {
        type: "videos",
        title: "Rendering in movimento",
        intro: "Rendering realizzati da Felicetto Francesco – architettura-laformadellacqua.com, collaboratori dello studio.",
        items: [
          { id: "zO_IKqQs_7E", thumb: "video/rendering-1", title: "Video rendering architettonico 1" },
          { id: "JMqm1wwRbgs", thumb: "video/rendering-2", title: "Video rendering architettonico 2" },
          { id: "IOzSuFwu6U8", thumb: "video/rendering-3", title: "Video rendering architettonico 3" },
        ],
      },
    ],
    cta: "Vuoi vedere il tuo progetto prima di costruirlo?",
    faq: [
      { q: "Che tipo di rendering realizzate?", a: "Render fotorealistici di esterni e interni, modellazione 3D, render 360°, fotomontaggi e video in alta qualità." },
      { q: "A chi si rivolge il servizio?", a: "A privati e a studi di architettura che vogliono presentare un progetto in modo chiaro, coinvolgente e più facilmente vendibile." },
      { q: "Perché un render invece dei soli disegni?", a: "Piante e prospetti danno le misure ma lasciano spazio all’immaginazione; il render mostra come apparirà davvero il progetto, aiuta a decidere e fa risparmiare tempo e denaro." },
    ],
    progetti: ["studi-villette-bassa-modenese", "hotel-per-non-vedenti-san-felice-sul-panaro", "uffici-medolla"],
  },
  {
    slug: "bonus-edilizi",
    nav: "Sisma Bonus e bonus edilizi",
    name: "Sisma Bonus e bonus edilizi",
    serviceType: "Pratiche per Sisma Bonus e detrazioni fiscali edilizie",
    h1: "Sisma Bonus e *bonus edilizi*: le pratiche per ottenerli",
    seoTitle: "Sisma Bonus e bonus edilizi a Mirandola | Arch. Matteo Casari",
    description:
      "Pratiche per il Sisma Bonus e le detrazioni edilizie: analisi di fattibilità, progetto degli interventi antisismici, asseverazioni tecniche e gestione burocratica. Studio Arch. Matteo Casari, Mirandola (MO).",
    hero: "bonus/sismabonus",
    heroSplit: true,
    card: "bonus/rischio-sismico",
    cardContain: true,
    short: "Fattibilità, progetto degli interventi antisismici, asseverazioni e gestione burocratica per accedere al Sisma Bonus e alle detrazioni edilizie.",
    lead:
      "Il **Sisma Bonus** è un’agevolazione fiscale introdotta per incentivare la **messa in sicurezza degli edifici contro il rischio sismico**: consente di detrarre dalle imposte una parte delle spese per interventi che migliorano la resistenza sismica di un edificio esistente. Per le spese pagate nel **2026** la detrazione è del **50%** sull’abitazione principale e del **36%** sugli altri immobili, in 10 rate annuali.",
    tags: ["Sisma Bonus", "Classe di rischio sismico", "Asseverazioni", "Detrazioni fiscali"],
    blocks: [
      {
        type: "cards",
        eyebrow: "Obiettivi",
        title: "Perché esiste il Sisma Bonus",
        cols: 3,
        items: [
          { title: "Aumentare la sicurezza strutturale", text: "Rendere gli edifici più resilienti agli eventi sismici, proteggendo gli occupanti e preservando il valore dell’immobile." },
          { title: "Incentivare gli investimenti", text: "La detrazione rende economicamente più vantaggiosi interventi che altrimenti sarebbero molto onerosi." },
          { title: "Valorizzare il patrimonio", text: "Un edificio sismicamente sicuro acquista maggiore valore e maggiore appetibilità sul mercato." },
        ],
      },
      {
        type: "split",
        eyebrow: "Classificazione",
        title: "Otto classi di rischio, dalla A+ alla G",
        paras: [
          "Con il Decreto del Ministero delle Infrastrutture e dei Trasporti n. 25 del 28/02/2017 (“Linee guida per la classificazione del rischio sismico delle costruzioni”) è partito il Sisma Bonus per abitazioni, unità produttive e parti condominiali nelle zone sismiche.",
          "Le Linee guida hanno introdotto per la prima volta in Italia la **classificazione del rischio sismico** delle costruzioni esistenti: **8 classi**, dalla **A+** (meno rischio) alla **G** (più rischio), espresse con un unico parametro che tiene conto sia della sicurezza sia degli aspetti economici.",
        ],
        img: "bonus/rischio-sismico",
        contain: true,
      },
      {
        type: "checklist",
        title: "Chi può beneficiarne",
        intro: ["Il Sisma Bonus è rivolto sia a persone fisiche sia a soggetti IRES. Possono beneficiarne:"],
        items: [
          "proprietari o nudi proprietari di immobili;",
          "titolari di un diritto reale di godimento (usufrutto, uso, abitazione, superficie);",
          "locatari o comodatari;",
          "soci di cooperative divise e indivise;",
          "imprenditori individuali, per gli immobili adibiti ad attività produttive;",
          "soggetti che producono redditi in forma associata (società semplici, in nome collettivo, in accomandita semplice, imprese familiari);",
          "familiari conviventi, coniuge separato assegnatario, componente dell’unione civile;",
          "Istituti autonomi per le case popolari (IACP).",
        ],
        outro: ["**Requisito fondamentale:** l’immobile deve trovarsi nelle **zone sismiche 1, 2 e 3** (OPCM n. 3274 del 20 marzo 2003 e successive modifiche); sono esclusi gli immobili in zona 4."],
        img: "bonus/sismabonus",
        contain: true,
      },
      {
        type: "cards",
        eyebrow: "Interventi ammessi",
        title: "Quali lavori rientrano nel Sisma Bonus",
        cols: 3,
        items: [
          { title: "Messa in sicurezza statica", text: "Interventi sulle parti strutturali: consolidamento delle fondazioni, rafforzamento di murature e solai, catene e tiranti, miglioramento dei collegamenti tra gli elementi." },
          { title: "Demolizione e ricostruzione", text: "Può rientrare tra gli interventi agevolabili quando migliora la sicurezza sismica dell’edificio: lo studio verifica caso per caso i requisiti e i titoli edilizi necessari." },
          { title: "Valutazione della classe di rischio", text: "La classificazione da A+ a G resta lo strumento tecnico per misurare il rischio e il miglioramento ottenuto, anche se dal 2025 non cambia più la percentuale di detrazione." },
        ],
      },
      {
        type: "table",
        eyebrow: "Aliquote aggiornate al 27 ottobre 2026",
        title: "Percentuali di detrazione e massimali",
        intro: "Dal 2025 il Sisma Bonus segue le stesse aliquote del bonus ristrutturazioni (legge 207/2024 e legge di bilancio 2026): limite di 96.000 euro per unità immobiliare, 48.000 dal 2028, detrazione in 10 rate annuali. Le maggiorazioni del 70-85% legate al salto di classe di rischio non valgono più per le spese successive al 2024. Fonte: Agenzia delle Entrate, guida febbraio 2026.",
        head: ["Anno di spesa", "Abitazione principale", "Altri immobili"],
        rows: [
          ["2025 e 2026", "50%", "36%"],
          ["2027 (legge in vigore oggi)", "36%", "30%"],
          ["Dal 2028 al 2033", "30%", "30%"],
        ],
      },
      {
        type: "band",
        eyebrow: "Attenzione",
        title: "Le regole cambiano: serve un tecnico aggiornato",
        paras: [
          "Aliquote e modalità cambiano con ogni legge di bilancio: il **Super Sisma Bonus al 110%** e le aliquote legate alle classi di rischio non esistono più, e **sconto in fattura e cessione del credito** sono vietati salvo poche eccezioni, che non riguardano i comuni del sisma Emilia 2012. La Legge di Bilancio 2027 è in preparazione: questa pagina è aggiornata al 27 ottobre 2026. Approfondisci nella [guida ai bonus edilizi 2026](/guide/bonus-edilizi-2026/).",
        ],
      },
      {
        type: "phases",
        title: "Il ruolo dello studio nella pratica Sisma Bonus",
        intro: ["La redazione delle pratiche richiede competenze tecniche specifiche e una conoscenza profonda delle normative. Affidarsi a professionisti esperti è essenziale per massimizzare i benefici e garantire che tutti gli adempimenti siano corretti."],
        items: [
          { title: "Analisi di fattibilità", text: "Valutiamo la possibilità di accedere al bonus per il tuo immobile e stimiamo il potenziale miglioramento della classe sismica." },
          { title: "Progettazione degli interventi", text: "Definiamo le soluzioni tecniche più adatte per il consolidamento e l’adeguamento sismico, nel rispetto delle normative." },
          { title: "Asseverazioni tecniche", text: "Redigiamo e presentiamo le asseverazioni che certificano la rispondenza degli interventi e la congruità delle spese." },
          { title: "Gestione burocratica", text: "Ti assistiamo nell’intero iter: permessi, comunicazioni agli enti e documentazione per la detrazione fiscale." },
        ],
      },
    ],
    cta: "Vuoi sapere se il tuo immobile può accedere al Sisma Bonus?",
    faq: [
      { q: "Il mio immobile può accedere al Sisma Bonus?", a: "Deve trovarsi nelle zone sismiche 1, 2 o 3 e l’intervento deve riguardare misure antisismiche sulle parti strutturali. Lo studio ne verifica la fattibilità, progetta gli interventi e valuta il miglioramento ottenibile." },
      { q: "Quanto si può detrarre nel 2026?", a: "Per le spese pagate nel 2026 il 50% sull’abitazione principale (proprietario o titolare di un diritto reale all’inizio dei lavori) e il 36% sugli altri immobili, su un limite di 96.000 euro per unità e in 10 rate annuali. Con la legge in vigore oggi, nel 2027 le aliquote scenderebbero al 36% e al 30%." },
      { q: "Cosa fa lo studio nella pratica?", a: "Analisi di fattibilità, progetto degli interventi, asseverazioni tecniche e gestione di tutto l’iter burocratico fino alla documentazione per la detrazione." },
    ],
  },
  {
    slug: "acustica",
    nav: "Acustica ambientale ed edilizia",
    name: "Acustica ambientale ed edilizia",
    serviceType: "Consulenza acustica, valutazioni di impatto acustico e collaudi acustici",
    h1: "Acustica ambientale, edilizia e *collaudi acustici*",
    seoTitle: "Tecnico competente in acustica a Mirandola | Arch. Matteo Casari",
    description:
      "Tecnico competente in acustica ambientale (Provincia di Modena): impatto acustico, clima acustico, requisiti acustici passivi, collaudi in opera, correzione acustica, rumore nei luoghi di lavoro e deroghe per eventi e cantieri.",
    hero: "acustica/spettro-rumore",
    heroSplit: true,
    card: "acustica/fonometro",
    short: "Impatto e clima acustico, requisiti acustici passivi, collaudi in opera e deroghe per eventi e cantieri, da tecnico competente in acustica ambientale.",
    lead:
      "Lo studio offre le migliori soluzioni per l’**impatto acustico** e per l’adempimento degli obblighi di legge. Le **rilevazioni fonometriche**, l’analisi dei livelli sonori, le progettazioni e le **certificazioni acustiche** sono effettuate con attrezzature e software rispondenti ai requisiti di legge e alle norme di buona tecnica.",
    tags: ["Impatto acustico", "Requisiti acustici passivi", "Collaudo acustico", "Rumore e vibrazioni"],
    blocks: [
      {
        type: "cards",
        eyebrow: "Cosa facciamo",
        title: "Acustica ambientale ed edilizia",
        cols: 2,
        items: [
          { tag: "Acustica ambientale", title: "Impatto e clima acustico", text: "Valutazione di impatto acustico di **cantieri edili** e di **attività produttive** (art. 8 c. 4 L. 447/95); studio previsionale di **clima acustico** per insediamenti residenziali (art. 8 c. 3 L. 447/95); valutazione del **rischio rumore e vibrazioni** negli ambienti di lavoro (D.Lgs. 81/2008)." },
          { tag: "Acustica edilizia", title: "Requisiti acustici passivi", text: "Valutazione previsionale dei **requisiti acustici passivi** degli edifici (D.P.C.M. 5/12/1997) e collaudo in opera: potere fonoisolante apparente, isolamento di facciata, rumore di calpestio dei solai, rumore di servizi e impianti." },
          { tag: "Acustica architettonica", title: "Correzione acustica dei locali", text: "Progetto a partire dalla misura del **tempo di riverbero**, per migliorare ascolto e comprensione in teatri, uffici, sale conferenze, open space, ristoranti, palestre e piscine." },
          { tag: "Luoghi pubblici e lavoro", title: "Rumore, eventi e deroghe", text: "Esposizione al rumore dei lavoratori (D.Lgs. 195/2006 e 81/2008), sorgenti sonore nei luoghi di intrattenimento e pubblico spettacolo (D.P.C.M. 215/99), attività temporanee e **richieste di deroga** per manifestazioni e cantieri." },
        ],
      },
      {
        type: "credential",
        title: "Tecnico competente in acustica ambientale",
        text: "Attestato rilasciato dalla **Provincia di Modena** della qualifica di “tecnico competente in acustica ambientale”, ai sensi della Legge quadro sull’inquinamento acustico n. 447/95. Matteo Casari è iscritto nell’elenco dei tecnici competenti (art. 2 L. 447/95) ed è **CTU presso il Tribunale di Modena** per cause civili (ex art. 844) o penali (ex art. 659) di immissione di rumore e per la valutazione dei requisiti acustici passivi.",
        img: "acustica/attestato",
      },
      {
        type: "split",
        eyebrow: "Collaudo acustico",
        title: "Misure in opera, responsabilità precise",
        paras: [
          "Già la Legge 447/1995 individuava come unici autorizzati alle misure di verifica in opera i **professionisti abilitati** iscritti negli albi regionali. La norma **UNI 11367** del 2010 definisce la procedura per la **classificazione acustica degli edifici** e le modalità delle misure fonometriche.",
          "Il collaudatore acustico verifica in opera i parametri stabiliti dal **D.P.C.M. 5 dicembre 1997**. Il collaudo vale solo per le parti sottoposte a verifica: il tecnico indica con precisione dove ha misurato e il certificato non può essere esteso per analogia ad altre porzioni dell’edificio.",
        ],
        img: "acustica/fonometro",
      },
    ],
    cta: "Devi presentare una valutazione acustica o collaudare un edificio?",
    faq: [
      { q: "Matteo Casari è tecnico competente in acustica?", a: "Sì, con attestato della Provincia di Modena ai sensi della L. 447/95, ed è iscritto come CTU presso il Tribunale di Modena anche per cause di immissione di rumore." },
      { q: "Quando serve una valutazione di impatto acustico?", a: "Per attività produttive, cantieri edili, pubblici esercizi, locali di intrattenimento e manifestazioni: la L. 447/95 prevede che l’autorizzazione sia rilasciata dopo una documentazione previsionale di impatto acustico." },
      { q: "Cosa si misura nel collaudo acustico di un edificio?", a: "Potere fonoisolante apparente tra ambienti, isolamento acustico di facciata, rumore di calpestio dei solai e rumore di servizi e impianti, secondo il D.P.C.M. 5/12/1997." },
    ],
    progetti: ["impatto-acustico-aeromobili-calderara-di-reno", "misurazioni-fonometriche-pattaya-camposanto", "studio-acustico-palasport-mirandola"],
  },
  {
    slug: "certificazione-energetica",
    nav: "Certificazione energetica (APE)",
    name: "Certificazione energetica (APE)",
    serviceType: "Attestato di Prestazione Energetica",
    h1: "Certificazione energetica: *Attestato di Prestazione Energetica* (APE)",
    seoTitle: "Certificazione energetica APE a Mirandola | Arch. Matteo Casari",
    description:
      "Attestato di Prestazione Energetica (APE) per vendita, affitto e ristrutturazione a Mirandola e in provincia di Modena: certificatore energetico iscritto, normativa Emilia-Romagna.",
    hero: "energia/classi",
    heroSplit: true,
    card: "energia/classi",
    short: "Attestati di Prestazione Energetica (APE) per vendita, affitto e ristrutturazione, secondo la normativa dell’Emilia-Romagna.",
    lead:
      "L’**Attestato di Prestazione Energetica (APE)** fa conoscere in modo sintetico all’acquirente, all’affittuario o al proprietario le caratteristiche energetiche del “sistema edificio-impianto”, confrontandole con le prestazioni di un edificio efficiente (classi A+, A, B).",
    tags: ["APE", "Vendita e affitto", "Classe energetica", "Emilia-Romagna"],
    blocks: [
      {
        type: "split",
        eyebrow: "A cosa serve",
        title: "Una scelta più consapevole, costi di gestione chiari",
        paras: [
          "Un edificio dotato di APE permette di compiere una **scelta più consapevole** al momento dell’acquisto, dell’affitto o della ristrutturazione e di valutare su base standard i **costi di gestione** legati al riscaldamento.",
          "L’APE è redatto in base alle direttive europee **2002/91/CE** e **2010/31/UE**, recepite in Italia dal **D.Lgs. 192/2005** e successivi fino alla **Legge 90/2013**. In Emilia-Romagna, come in altre Regioni che hanno legiferato in materia, è in vigore la normativa regionale.",
        ],
        img: "energia/ape-emilia-romagna",
        contain: true,
      },
      {
        type: "split",
        eyebrow: "Quando è obbligatorio",
        title: "I casi in cui serve l’APE",
        paras: [
          "Pratiche di certificazione energetica per la classificazione degli immobili, necessarie per la **vendita** e l’**affitto**, per le nuove costruzioni e le ristrutturazioni importanti e per accedere alle detrazioni. Matteo Casari è **certificatore energetico** e membro del gruppo di lavoro “Certificazione Energetica” della Federazione degli Ordini degli Architetti dell’Emilia-Romagna.",
        ],
        img: "energia/casi-ape",
        contain: true,
        reverse: true,
      },
    ],
    cta: "Ti serve l’APE per vendere o affittare un immobile?",
    faq: [
      { q: "Quando serve l’Attestato di Prestazione Energetica?", a: "Per vendere o affittare un immobile, per le nuove costruzioni e le ristrutturazioni importanti: l’APE descrive le caratteristiche energetiche del sistema edificio-impianto." },
      { q: "Quale normativa si applica in Emilia-Romagna?", a: "L’APE segue le direttive europee 2002/91/CE e 2010/31/UE e il D.Lgs. 192/2005 fino alla L. 90/2013; in Emilia-Romagna vale la specifica normativa regionale." },
      { q: "Chi redige l’APE?", a: "Un certificatore energetico abilitato: l’Arch. Matteo Casari è certificatore energetico e lavora a Mirandola e in provincia di Modena." },
    ],
  },
  {
    slug: "progettazione-dei-giardini-e-garden-design",
    nav: "Giardini e garden design",
    name: "Progettazione di giardini e garden design",
    serviceType: "Progettazione del verde e garden design",
    h1: "Progettazione di giardini e *garden design*",
    seoTitle: "Garden design e giardini a Mirandola | Arch. Matteo Casari",
    description:
      "Garden designer a Mirandola: progetto e riqualificazione di giardini privati e pubblici con essenze autoctone, dal concept alla direzione lavori, coaching e accompagnamento al vivaio.",
    hero: "giardini/pensile",
    card: "giardini/percorso",
    short: "Giardini privati e pubblici con essenze autoctone, dal concept alla direzione lavori, con coaching e accompagnamento al vivaio.",
    lead:
      "Lo studio dell’**Arch. Matteo Casari** a Mirandola si occupa del **disegno e della riqualificazione di spazi verdi**, curando dettagli e armonia attraverso lo studio della valutazione di impatto ambientale e della mitigazione ambientale.",
    tags: ["Giardini privati", "Verde pubblico", "Essenze autoctone", "Coaching"],
    blocks: [
      {
        type: "split",
        eyebrow: "Progettazione giardini",
        title: "Sostenibilità, risparmio e manutenzione futura",
        paras: [
          "Mi sono laureato nel 2004 con una tesi sulla **sistemazione dei giardini pubblici nel Comune di San Felice sul Panaro** (MO).",
          "Lo studio realizza **giardini privati e pubblici** usando essenze il più possibile **autoctone**, nel rispetto della sostenibilità, del risparmio energetico e dei costi di manutenzione futuri. Il servizio comprende tutte le fasi, **dal concept alla direzione lavori**, con un approccio basato sulla conoscenza botanica e dei materiali.",
        ],
        img: "giardini/percorso",
      },
      {
        type: "split",
        eyebrow: "Coaching",
        title: "Ti accompagniamo anche al vivaio",
        paras: [
          "Oltre alla progettazione e realizzazione lo studio offre il **coaching**: pochi incontri in cui spieghiamo come realizzare lo spazio, accompagniamo il cliente al vivaio a scegliere le piante più idonee e spieghiamo come piantarle e curarle.",
          "Lo studio vi segue passo passo dalla progettazione alla realizzazione, incluse le **pratiche per i permessi** necessari.",
        ],
        img: "giardini/giardino-moderno",
        reverse: true,
      },
      {
        type: "credential",
        title: "Progettazione di aree ed edifici verdi",
        text: "Attestato di frequenza al corso “**Progettazione di aree ed edifici verdi**” (Beta Formazione). Matteo Casari è **garden designer**.",
        img: "giardini/attestato",
      },
    ],
    cta: "Vuoi progettare o rinnovare il tuo giardino?",
    faq: [
      { q: "Progettate giardini privati e pubblici?", a: "Sì, giardini privati e spazi verdi pubblici, con essenze il più possibile autoctone e attenzione a sostenibilità, risparmio energetico e costi di manutenzione." },
      { q: "Cos’è il coaching per il giardino?", a: "Una consulenza di pochi incontri: spieghiamo come realizzare lo spazio, accompagniamo al vivaio a scegliere le piante e spieghiamo come piantarle e curarle." },
      { q: "Seguite anche i permessi?", a: "Sì: lo studio segue il progetto fino alla realizzazione e redige le pratiche per ottenere i permessi necessari." },
    ],
  },
  {
    slug: "sicurezza-nei-cantieri",
    nav: "Sicurezza nei cantieri",
    name: "Sicurezza nei cantieri",
    serviceType: "Coordinamento della sicurezza nei cantieri (D.Lgs. 81/2008)",
    h1: "Coordinamento della *sicurezza nei cantieri*",
    seoTitle: "Coordinatore sicurezza cantieri a Mirandola | Arch. Casari",
    description:
      "Coordinatore per la sicurezza in fase di progettazione ed esecuzione (D.Lgs. 81/2008): PSC, POS, PIMUS, notifiche preliminari, sopralluoghi e riunioni di coordinamento in cantieri pubblici e privati.",
    hero: "sicurezza/ruolo-studio",
    heroSplit: true,
    card: "sicurezza/banner",
    short: "Coordinamento della sicurezza in progettazione ed esecuzione (D.Lgs. 81/2008): PSC, POS, PIMUS, notifiche e controlli periodici.",
    lead:
      "Lo studio **Matteo Casari Architetto** di Mirandola è specializzato nella **sicurezza nei cantieri pubblici e privati** (D.Lgs. 81/2008) e nel coordinamento in fase di progettazione ed esecuzione: piani di sicurezza, controlli periodici, verbali, notifiche preliminari, controllo della documentazione delle imprese e delle attrezzature.",
    tags: ["CSP e CSE", "PSC", "POS", "PIMUS"],
    blocks: [
      {
        type: "split",
        eyebrow: "Come lavoriamo",
        title: "Piani condivisi con le imprese, sopralluoghi costanti",
        paras: [
          "I piani di sicurezza vengono redatti dopo **riunioni di coordinamento** con l’impresa affidataria e i principali subappaltatori, durante le quali si concordano i dettagli e si preparano gli elaborati grafici necessari.",
          "Durante il cantiere vengono effettuati **sopralluoghi periodici** e riunioni di coordinamento, e vengono tenuti i rapporti con gli enti competenti.",
        ],
        list: [
          "Stesura dei Piani di Sicurezza e Coordinamento (PSC)",
          "Coordinatore per la sicurezza in fase progettuale ed esecutiva",
          "Piani Operativi di Sicurezza (POS) per le imprese",
          "Piani di montaggio, uso e smontaggio dei ponteggi (PIMUS) ai sensi del D.Lgs. 81/2008",
        ],
        img: "sicurezza/casco",
      },
      {
        type: "credential",
        title: "Coordinatore per la progettazione e l’esecuzione dei lavori",
        text: "Attestato di coordinatore per la progettazione e per l’esecuzione dei lavori (D.Lgs. 494/96) rilasciato dalla **Scuola Edile di Modena** il 23/04/2008, n. 5955. Matteo Casari è membro della Commissione tecnica “Coordinamento Sicurezza in fase di Progettazione e in fase di Esecuzione” del **CNAPPC**.",
        img: "sicurezza/attestato",
      },
    ],
    cta: "Hai bisogno di un coordinatore per la sicurezza?",
    faq: [
      { q: "Lo studio svolge il ruolo di CSP e CSE?", a: "Sì: coordinatore per la sicurezza in fase di progettazione e di esecuzione, con attestato rilasciato nel 2008 ai sensi del D.Lgs. 494/96 (oggi D.Lgs. 81/2008)." },
      { q: "Quali documenti redigete?", a: "Piani di Sicurezza e Coordinamento (PSC), Piani Operativi di Sicurezza (POS) per le imprese, PIMUS per i ponteggi, notifiche preliminari e verbali di coordinamento." },
      { q: "Lavorate in cantieri pubblici?", a: "Sì, in cantieri pubblici e privati, con sopralluoghi periodici e rapporti con gli enti competenti." },
    ],
    progetti: ["direzione-cantiere-post-sisma-emilia-2012", "cimitero-san-possidonio"],
  },
  {
    slug: "valutazioni-immobiliari",
    nav: "Valutazioni immobiliari",
    name: "Valutazioni immobiliari e conformità",
    serviceType: "Stime immobiliari e attestazioni di conformità urbanistica e catastale",
    h1: "Valutazioni immobiliari e *conformità urbanistica*",
    seoTitle: "Valutazioni immobiliari a Mirandola | Arch. Matteo Casari",
    description:
      "Stime del valore di mercato secondo gli standard internazionali (IVS), il Codice Tecnoborsa e le linee guida ABI; attestazioni di conformità urbanistica e catastale per rogiti e mutui in Emilia-Romagna.",
    hero: "valutazioni/edifici",
    card: "valutazioni/stima",
    short: "Stime del valore di mercato secondo IVS, Tecnoborsa e linee guida ABI, e attestazioni di conformità urbanistica e catastale.",
    lead:
      "La **stima del valore di mercato degli immobili** secondo gli **standard internazionali di valutazione (IVS)**, il Codice delle valutazioni immobiliari di **Tecnoborsa** e le linee guida **ABI**, che richiedono al perito capacità ed esperienza dimostrabili anche con un certificato di un ente accreditato ISO IEC 17024.",
    tags: ["Stime immobiliari", "Standard IVS", "Linee guida ABI", "Conformità catastale"],
    blocks: [
      {
        type: "split",
        eyebrow: "Valutazioni",
        title: "Da una stima soggettiva a una valutazione verificabile",
        paras: [
          "Gli accordi di Basilea, gli IAS/IFRS, la consulenza per gli organi di giustizia e per i privati richiedono **rapporti di valutazione** sempre più professionali, in applicazione degli standard estimativi internazionali.",
          "In Italia gli standard trasformano l’approccio alle valutazioni: si passa da una modalità **soggettiva e poco verificabile** a una **oggettiva e verificabile**, certificando il processo di valutazione e il risultato ottenuto.",
        ],
        img: "valutazioni/standard",
        contain: true,
      },
      {
        type: "split",
        eyebrow: "Conformità",
        title: "Attestazione di conformità urbanistica e catastale",
        paras: [
          "Conoscere la **conformità edilizia e urbanistica** è utile in caso di trasferimento, surroga o accensione di un mutuo. In caso di rogito la responsabilità della conformità non è del notaio ma del **venditore**: per tutelarsi si può affidare la dichiarazione a un tecnico abilitato.",
          "Lo studio offre garanzie di qualità e celerità per questa pratica, **obbligatoria a Modena e in Emilia-Romagna**, a prezzi concorrenziali.",
        ],
        img: "valutazioni/conformita",
        contain: true,
        reverse: true,
      },
    ],
    cta: "Devi stimare un immobile o verificarne la conformità prima del rogito?",
    faq: [
      { q: "Con quali standard stimate gli immobili?", a: "Standard internazionali di valutazione (IVS), Codice delle valutazioni immobiliari di Tecnoborsa e linee guida ABI." },
      { q: "Chi è responsabile della conformità urbanistica al rogito?", a: "Il venditore, non il notaio: per tutelarsi può affidare a un tecnico abilitato la dichiarazione di conformità urbanistica e catastale, obbligatoria a Modena e in Emilia-Romagna." },
      { q: "Quando serve la verifica di conformità?", a: "In caso di compravendita, surroga o accensione di un mutuo." },
    ],
  },
  {
    slug: "manifestazioni-di-pubblico-spettacolo",
    nav: "Pubblico spettacolo ed eventi",
    name: "Manifestazioni di pubblico spettacolo",
    serviceType: "Piani di sicurezza e relazioni tecniche per manifestazioni ed eventi",
    h1: "Sicurezza per manifestazioni di *pubblico spettacolo*",
    seoTitle: "Sicurezza eventi e pubblico spettacolo | Arch. Matteo Casari",
    description:
      "Relazioni tecniche e piani di sicurezza per concerti, fiere, eventi sportivi, spettacoli e locali con afflusso di pubblico: sopralluogo, analisi dei rischi, collaborazione con Forze dell'Ordine e Vigili del Fuoco.",
    hero: "eventi/concerto-200",
    card: "eventi/piazza-concerto",
    short: "Relazioni tecniche e piani di sicurezza per concerti, fiere, eventi sportivi e locali con afflusso di pubblico, in dialogo con le autorità.",
    lead:
      "Lo studio si occupa della **redazione di pratiche per il pubblico spettacolo**: consulenza, elaborazione e stesura dei documenti di sicurezza per **manifestazioni pubbliche** come concerti, fiere ed eventi sportivi, per spettacoli teatrali, musicali e cinematografici e per i **locali con afflusso di pubblico**, dai ristoranti alle discoteche, dai centri commerciali ai musei.",
    tags: ["Piani di sicurezza", "Relazioni tecniche", "Eventi all’aperto", "Gestione della folla"],
    blocks: [
      {
        type: "split",
        eyebrow: "Il team",
        title: "Competenze diverse per un unico obiettivo: la sicurezza",
        paras: [
          "Il team è composto da **risk manager** che individuano e valutano i rischi, **security manager** che progettano le strategie di protezione, **esperti di gestione eventi** che assicurano fluidità operativa e coordinamento, e **architetti** che valutano adeguatezza strutturale, vie di esodo e conformità edilizia.",
        ],
        img: "eventi/piano-sicurezza",
        contain: true,
      },
      {
        type: "phases",
        title: "Il metodo operativo: dalla valutazione all’applicazione",
        intro: ["Un processo rigoroso, strutturato in fasi definite per un risultato completo, efficace e personalizzato."],
        items: [
          { title: "Ricognizione e analisi", text: "Sopralluogo dettagliato delle aree: logistica, vie di accesso e di fuga, punti critici e peculiarità del contesto. Poi l’analisi di ogni potenziale pericolo – ambientale, strutturale, legato alla folla e al tipo di evento – con probabilità e conseguenze di ogni scenario.", img: "eventi/misure" },
          { title: "Collaborazione istituzionale", text: "Interagiamo con Forze dell’Ordine, Vigili del Fuoco e istituzioni competenti per integrare direttive ed esigenze territoriali, allineando il piano alle normative, alle best practice e al contesto locale.", img: "eventi/normative" },
          { title: "Piano e applicazione", text: "Procedure operative, piani di emergenza, schemi di evacuazione, gestione della folla e protocolli di comunicazione. Non ci limitiamo al documento: affianchiamo il cliente nell’applicazione e nella formazione del personale.", img: "eventi/piazza-concerto" },
        ],
      },
      {
        type: "videos",
        title: "Alcune manifestazioni seguite",
        intro: "Relazioni tecniche e piani della sicurezza redatti dallo studio.",
        items: [
          { id: "GKccRABQXpY", thumb: "video/cinevalley", title: "CineValley – Il Villaggio del Cinema, San Felice sul Panaro (2024)" },
          { id: "Q-Qa_T2o4cM", thumb: "video/villaggio-fantozzi", title: "Villaggio Fantozzi, San Felice sul Panaro (2023)" },
          { id: "x0VnuzdunCw", thumb: "video/supercar-napoli", title: "I° Supercar Napoli 2024, piazza del Plebiscito" },
        ],
      },
    ],
    cta: "Stai organizzando un evento o una manifestazione?",
    faq: [
      { q: "Per quali eventi redigete il piano di sicurezza?", a: "Concerti, fiere, eventi sportivi, spettacoli teatrali, musicali e cinematografici e locali con afflusso di pubblico, anche per manifestazioni all’aperto fino a 200 persone per area spettacolo." },
      { q: "Cosa contiene la documentazione?", a: "Relazione tecnica con planimetria, accessi e vie di fuga, dimensionamento delle aree, impianti e misure antincendio, servizio di vigilanza, presidio sanitario e procedure di emergenza." },
      { q: "Vi interfacciate con le autorità?", a: "Sì: con Forze dell’Ordine, Vigili del Fuoco e istituzioni competenti, per allineare il piano alle direttive e al contesto locale." },
    ],
    progetti: ["cinevalley-san-felice-sul-panaro", "notti-saponate-revival-mirandola", "obiettivo-zero-mirandola"],
  },
];

export const servizio = (slug: string) => servizi.find((s) => s.slug === slug)!;
