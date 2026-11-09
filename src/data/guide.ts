// Guide "domanda → risposta" pensate per la GEO (motori di risposta AI) e per la SEO: ogni pagina risponde a una
// domanda che le persone fanno davvero a Google e agli assistenti AI su architetti e servizi tecnici nella bassa modenese.
// Struttura: risposta diretta in alto ("In breve"), punti chiave, sezioni, FAQ, fonti normative citate, autore e data.
// I fatti normativi sono verificati su fonti ufficiali (elencate in ogni guida). **grassetto** e [link](/percorso/) via md().
// I dati che cambiano spesso (bonus, recepimenti) hanno "volatile": vanno ricontrollati a ogni aggiornamento.

export type Sezione = {
  h2: string;
  paras?: string[];
  list?: string[];
  steps?: { t: string; d: string }[];
  table?: { head: string[]; rows: string[][] };
};

export type Guida = {
  slug: string;
  /** H1: la domanda, formulata come la farebbe una persona */
  domanda: string;
  /** titolo breve per breadcrumb, card e menu */
  breve: string;
  seoTitle: string;
  description: string;
  categoria: string;
  /** risposta diretta (40-80 parole): è il testo che Google e gli assistenti AI riprendono */
  inBreve: string;
  punti: string[];
  sezioni: Sezione[];
  faq: { q: string; a: string }[];
  fonti: { t: string; url: string }[];
  servizi: string[];
  progetti?: string[];
  img: string;
  pubblicata: string;
  aggiornata: string;
  volatile?: string;
};

const N = (urn: string) => `https://www.normattiva.it/uri-res/N2Ls?urn:nir:${urn}`;
const OGGI = "2026-10-27";

export const guide: Guida[] = [
  // ───────────────────────────── Scegliere il professionista ─────────────────────────────
  {
    slug: "come-scegliere-un-architetto",
    domanda: "Come scegliere un architetto a Mirandola e nella bassa modenese?",
    breve: "Come scegliere un architetto",
    seoTitle: "Come scegliere un architetto a Mirandola | Arch. Casari",
    description: "Iscrizione all’Ordine, esperienza su interventi simili, preventivo scritto, assicurazione e conoscenza del territorio: cosa verificare prima di affidare un progetto nella bassa modenese.",
    categoria: "Scegliere il professionista",
    inBreve: "Prima di affidare un incarico verifica quattro cose: che l’architetto sia **iscritto all’Ordine** (l’albo è pubblico), che abbia già seguito **interventi simili al tuo**, che ti consegni un **preventivo scritto** con fasi e costi e che abbia un’**assicurazione professionale**. Nella bassa modenese conta anche conoscere gli uffici tecnici dei comuni e le regole nate con la ricostruzione dopo il sisma del 2012.",
    punti: [
      "L’iscrizione all’Ordine degli Architetti si verifica online sull’albo dell’Ordine provinciale.",
      "Il preventivo scritto è obbligatorio per legge prima di conferire l’incarico.",
      "Dal 2013 ogni professionista deve avere un’assicurazione per la responsabilità civile e comunicarne gli estremi al cliente.",
      "Un solo referente dal progetto al collaudo riduce errori, passaggi e tempi.",
      "Guarda i progetti realizzati: luoghi, tipologie e foto dicono più di qualsiasi slogan.",
    ],
    sezioni: [
      {
        h2: "Le sei cose da verificare",
        steps: [
          { t: "Iscrizione all’Ordine", d: "Solo un architetto iscritto può firmare progetti e pratiche. L’albo dell’Ordine degli Architetti della Provincia di Modena è consultabile sul sito dell’Ordine." },
          { t: "Esperienza su interventi simili", d: "Chiedi esempi concreti: una ristrutturazione di casa, una pratica di sanatoria, un’opera pubblica o un evento richiedono competenze diverse. I progetti dello studio sono pubblicati con luogo e anno nella pagina [Progetti](/progetti/)." },
          { t: "Preventivo scritto", d: "La legge obbliga il professionista a indicare per iscritto la misura del compenso prima dell’incarico (art. 9 del DL 1/2012). Un preventivo chiaro separa progetto, pratiche, direzione lavori e spese." },
          { t: "Assicurazione professionale", d: "Il DPR 137/2012 impone a ogni professionista una polizza di responsabilità civile e la comunicazione dei suoi estremi al cliente al momento dell’incarico." },
          { t: "Competenze collegate", d: "Acustica, certificazione energetica, sicurezza del cantiere e bonus fiscali spesso servono nello stesso intervento. Se le segue la stessa persona, eviti di coordinare più tecnici." },
          { t: "Conoscenza del territorio", d: "Nella bassa modenese contano la zona sismica, le regole e gli sportelli edilizi dei singoli comuni e l’esperienza sulla ricostruzione dopo il sisma del 2012." },
        ],
      },
      {
        h2: "Domande da fare al primo incontro",
        list: [
          "Quali pratiche servono per il mio intervento e in che tempi?",
          "Chi segue il cantiere e quante volte viene fatto il sopralluogo?",
          "Cosa comprende il preventivo e cosa resta escluso (oneri comunali, catasto, APE, sicurezza)?",
          "Il mio immobile ha documenti in regola? Serve una verifica dello stato legittimo prima di iniziare?",
          "Posso accedere a detrazioni fiscali e cosa serve per non perderle?",
        ],
      },
      {
        h2: "Perché conta conoscere la bassa modenese",
        paras: [
          "Mirandola, San Felice sul Panaro, Medolla, Cavezzo, San Possidonio, Concordia e Finale Emilia hanno vissuto il terremoto del 2012. Molti edifici hanno pratiche di ricostruzione, interventi strutturali e documenti che vanno letti insieme prima di progettare. Conoscere questa storia evita sorprese al momento della pratica o del rogito.",
          "L’Arch. Matteo Casari è nato a Mirandola nel 1978, è iscritto all’Ordine di Modena dal 2004 e ha aperto lo studio nel 2008 a San Felice sul Panaro, dal 2015 a Mirandola. Dal 2016 è direttore di cantiere nei cantieri della ricostruzione post-sisma della bassa modenese e dal 2025 è consigliere dell’Ordine degli Architetti di Modena.",
        ],
      },
      {
        h2: "Come lavora lo studio Matteo Casari",
        paras: [
          "Ogni incarico segue quattro fasi: studi preliminari (sopralluogo, verifiche urbanistiche, vincoli e bonus), progettazione, direzione dei lavori e completamento con collaudi, certificazioni e pratiche di agibilità. Lo stesso referente segue tutte le fasi.",
          "Lo studio unisce la progettazione architettonica a competenze tecniche abilitate: tecnico competente in acustica dal 2008, certificatore energetico dal 2016, coordinatore della sicurezza nei cantieri e CTU presso il Tribunale di Modena. Trovi l’elenco completo nella pagina [Chi sono](/chi-sono/).",
        ],
      },
    ],
    faq: [
      { q: "Come verifico se un architetto è iscritto all’Ordine?", a: "Consultando l’albo pubblicato sul sito dell’Ordine degli Architetti della provincia in cui è iscritto: per Mirandola è l’Ordine di Modena. La ricerca si fa per nome e cognome." },
      { q: "L’architetto deve avere un’assicurazione?", a: "Sì. Dal 2013 il DPR 137/2012 obbliga ogni professionista ad avere una polizza di responsabilità civile professionale e a comunicarne gli estremi al cliente quando accetta l’incarico." },
      { q: "Meglio un architetto vicino o uno di città?", a: "Conta l’esperienza sul tipo di intervento. Un professionista della zona conosce però uffici, regolamenti e storia degli edifici del territorio, e raggiunge il cantiere più spesso." },
    ],
    fonti: [
      { t: "Ordine degli Architetti PPC della Provincia di Modena: albo e Consiglio", url: "https://www.ordinearchitetti.mo.it/" },
      { t: "DL 24 gennaio 2012 n. 1, art. 9 (preventivo e compensi)", url: N("stato:decreto.legge:2012-01-24;1") },
      { t: "DPR 7 agosto 2012 n. 137, art. 5 (assicurazione professionale)", url: N("stato:decreto.del.presidente.della.repubblica:2012-08-07;137") },
    ],
    servizi: ["progettazione-direzione-lavori-e-collaudo"],
    progetti: ["villa-molza-bomporto", "cimitero-san-possidonio", "villetta-unifamiliare-x-lam-mirandola"],
    img: "progetti/villette-bassa-modenese/render-03",
    pubblicata: OGGI,
    aggiornata: OGGI,
  },
  {
    slug: "quanto-costa-un-architetto",
    domanda: "Quanto costa un architetto a Mirandola?",
    breve: "Quanto costa un architetto",
    seoTitle: "Quanto costa un architetto a Mirandola | Arch. Casari",
    description: "Compensi liberi, preventivo scritto obbligatorio, voci di costo e spese escluse: come si forma il costo di un architetto per una ristrutturazione o un progetto nella bassa modenese.",
    categoria: "Scegliere il professionista",
    inBreve: "Non esiste una tariffa fissa: dal 2012 i compensi degli architetti sono liberi e si concordano caso per caso. Il costo dipende dal tipo di intervento, dalla superficie, dalla complessità e dalle pratiche collegate (APE, sicurezza, catasto, bonus). Prima dell’incarico l’architetto deve consegnarti un **preventivo scritto**: chiedilo con le voci separate, così puoi confrontare offerte diverse.",
    punti: [
      "Le tariffe minime non esistono più: il compenso è libero e si concorda.",
      "Il preventivo scritto è obbligatorio (art. 9 del DL 1/2012).",
      "Il compenso del professionista non comprende oneri e diritti comunali né le imposte catastali.",
      "In fattura si aggiungono il contributo previdenziale del 4% e l’IVA.",
      "Per stimare il costo servono un sopralluogo o almeno le planimetrie dell’immobile.",
    ],
    sezioni: [
      {
        h2: "Da cosa dipende il compenso",
        table: {
          head: ["Voce", "Cosa comprende", "Perché cambia il costo"],
          rows: [
            ["Rilievo", "Misure dell’immobile e restituzione grafica", "Dimensioni e complessità dell’edificio"],
            ["Progetto", "Soluzioni, disegni, scelte di materiali", "Numero di ambienti, varianti, livello di dettaglio"],
            ["Pratica edilizia", "CILA, SCIA o permesso di costruire, sanatorie", "Tipo di titolo e documenti da recuperare"],
            ["Direzione lavori", "Controllo del cantiere fino alla fine lavori", "Durata del cantiere e numero di sopralluoghi"],
            ["Sicurezza", "Coordinatore per la progettazione e l’esecuzione", "Necessaria se in cantiere lavora più di un’impresa"],
            ["Pratiche collegate", "APE, catasto, agibilità, bonus fiscali", "Dipendono dall’intervento e dalle detrazioni richieste"],
          ],
        },
      },
      {
        h2: "Cosa non è compreso nel compenso",
        list: [
          "Oneri e diritti di segreteria del Comune, e il contributo di costruzione quando è dovuto.",
          "Imposte e tributi per le pratiche catastali.",
          "Il contributo previdenziale del 4% (Inarcassa) e l’IVA, che si aggiungono in fattura.",
          "Eventuali consulenze specialistiche esterne, per esempio il calcolo strutturale o le indagini geologiche.",
        ],
      },
      {
        h2: "Come si legge un preventivo",
        paras: [
          "Un buon preventivo separa le voci e indica cosa comprende ogni fase: è il modo più semplice per confrontare due professionisti. Diffida delle cifre a corpo senza descrizione, perché le voci escluse emergono di solito durante il cantiere.",
          "Per le opere pubbliche esiste un riferimento ufficiale per calcolare i compensi (il DM 17 giugno 2016 sui parametri), che molti professionisti usano anche come base nei rapporti con i privati. Con i privati, però, il compenso resta libero.",
        ],
      },
      {
        h2: "Come chiedere un preventivo allo studio",
        steps: [
          { t: "Contatto", d: "Una telefonata al " + "+39 328 022 5705" + " o il [modulo di contatto](/contatti/#richiesta), con una breve descrizione dell’intervento e del comune." },
          { t: "Documenti", d: "Planimetrie, eventuali titoli edilizi e foto aiutano a stimare tempi e pratiche." },
          { t: "Sopralluogo", d: "Lo studio verifica lo stato dell’immobile e le pratiche necessarie." },
          { t: "Preventivo scritto", d: "Con le fasi del lavoro, le voci separate e le spese escluse." },
        ],
      },
    ],
    faq: [
      { q: "Il preventivo dell’architetto è obbligatorio?", a: "Sì. L’art. 9 del DL 1/2012, come modificato dalla legge 124/2017, obbliga il professionista a comunicare per iscritto al cliente la misura del compenso prima dell’incarico, con le voci di costo." },
      { q: "L’equo compenso vale anche per i privati?", a: "No. La legge 49/2023 sull’equo compenso si applica ai rapporti con committenti come pubbliche amministrazioni, banche, assicurazioni e grandi imprese, non ai privati cittadini." },
      { q: "Il preventivo comprende gli oneri comunali?", a: "Di solito no: diritti di segreteria, contributo di costruzione e imposte catastali sono costi separati, che lo studio indica a parte." },
    ],
    fonti: [
      { t: "DL 24 gennaio 2012 n. 1, art. 9 (abrogazione delle tariffe e preventivo)", url: N("stato:decreto.legge:2012-01-24;1") },
      { t: "Legge 4 agosto 2017 n. 124 (obbligo di preventivo scritto)", url: N("stato:legge:2017-08-04;124") },
      { t: "Legge 21 aprile 2023 n. 49 (equo compenso)", url: N("stato:legge:2023-04-21;49") },
    ],
    servizi: ["progettazione-direzione-lavori-e-collaudo", "architettura-dinterni"],
    img: "interni/living-1",
    pubblicata: OGGI,
    aggiornata: OGGI,
  },
  {
    slug: "architetto-o-geometra",
    domanda: "Architetto o geometra: chi scegliere per ristrutturare casa?",
    breve: "Architetto o geometra",
    seoTitle: "Architetto o geometra per ristrutturare casa? | Arch. Casari",
    description: "Le competenze di architetti e geometri secondo la legge, quando serve l’architetto e perché per molte pratiche edilizie sono abilitati entrambi.",
    categoria: "Scegliere il professionista",
    inBreve: "Per molte pratiche edilizie di una casa sono abilitati sia il geometra sia l’architetto. Le differenze stanno nei limiti di legge: il geometra può progettare solo **costruzioni civili di modesta entità**, mentre l’architetto può progettare edifici di qualsiasi dimensione ed è l’unico, insieme all’ingegnere per la parte tecnica, abilitato agli interventi su **edifici di interesse storico e artistico**. Se l’intervento cambia gli spazi o la struttura, conta anche la formazione progettuale.",
    punti: [
      "Le competenze del geometra sono definite dal R.D. 274/1929: costruzioni civili di modesta entità.",
      "Le competenze dell’architetto sono definite dal R.D. 2537/1925: edilizia civile senza limiti di dimensione.",
      "Gli interventi su edifici vincolati e di rilevante carattere artistico spettano all’architetto.",
      "Per pratiche come CILA, catasto o APE spesso sono abilitati entrambi.",
      "L’Arch. Matteo Casari ha entrambe le formazioni: diploma da geometra e laurea in Architettura.",
    ],
    sezioni: [
      {
        h2: "Cosa dice la legge",
        paras: [
          "Le competenze del geometra derivano dal Regio Decreto 274 del 1929, che le limita alle costruzioni civili di modesta entità. La giurisprudenza ha nel tempo escluso dai geometri la progettazione di strutture complesse in cemento armato.",
          "L’architetto, secondo il Regio Decreto 2537 del 1925, progetta opere di edilizia civile senza limiti di dimensione. L’art. 52 riserva agli architetti le opere di edilizia civile che presentano rilevante carattere artistico e il restauro degli edifici vincolati.",
        ],
      },
      {
        h2: "Quando conviene un architetto",
        list: [
          "Quando l’intervento cambia la distribuzione degli spazi, le aperture o le facciate.",
          "Quando l’edificio è vincolato o di valore storico, come una villa o un centro storico.",
          "Quando servono progetto architettonico, interni e direzione lavori con un solo referente.",
          "Quando l’intervento richiede competenze collegate: acustica, energia, sicurezza, bonus.",
        ],
      },
      {
        h2: "Due formazioni nello stesso studio",
        paras: [
          "L’Arch. Matteo Casari si è diplomato all’I.T.G. Guarini di Modena e si è laureato in Architettura all’Università di Firenze nel 2004. Unisce la pratica tecnica di cantiere alla progettazione: lo studio ha seguito restauri come quello del [Cippo Tre Martiri a Cavezzo](/progetti/restauro-cippo-tre-martiri-cavezzo/), opere pubbliche come il [cimitero di San Possidonio](/progetti/cimitero-san-possidonio/) e il progetto di restauro di [Villa Molza](/progetti/villa-molza-bomporto/).",
        ],
      },
    ],
    faq: [
      { q: "Un geometra può progettare una casa?", a: "Sì, se si tratta di una costruzione civile di modesta entità. Per edifici più complessi, vincolati o di valore storico la legge riserva la progettazione ad architetti e ingegneri." },
      { q: "Chi può presentare una CILA?", a: "Un tecnico abilitato iscritto al proprio albo: architetto, ingegnere, geometra o perito edile, nei limiti delle rispettive competenze." },
      { q: "Il restauro di un edificio vincolato chi lo progetta?", a: "L’architetto. L’art. 52 del R.D. 2537/1925 riserva agli architetti il restauro degli edifici di interesse storico e artistico, salvo la parte tecnica che può essere svolta anche dall’ingegnere." },
    ],
    fonti: [
      { t: "R.D. 11 febbraio 1929 n. 274 (regolamento della professione di geometra)", url: N("stato:regio.decreto:1929-02-11;274") },
      { t: "R.D. 23 ottobre 1925 n. 2537, art. 52 (professioni di ingegnere e architetto)", url: N("stato:regio.decreto:1925-10-23;2537") },
    ],
    servizi: ["progettazione-direzione-lavori-e-collaudo"],
    progetti: ["cimitero-motta-cavezzo", "restauro-cippo-tre-martiri-cavezzo", "villa-molza-bomporto"],
    img: "progetti/palazzina-via-tassi/render-04",
    pubblicata: OGGI,
    aggiornata: OGGI,
  },

  // ───────────────────────────── Sicurezza ─────────────────────────────
  {
    slug: "coordinatore-sicurezza-cantiere",
    domanda: "Quando serve il coordinatore della sicurezza in cantiere?",
    breve: "Coordinatore della sicurezza",
    seoTitle: "Quando serve il coordinatore della sicurezza | Arch. Casari",
    description: "CSP e CSE, notifica preliminare, PSC e POS: quando il committente deve nominare il coordinatore della sicurezza secondo il D.Lgs. 81/2008 e cosa rischia senza.",
    categoria: "Sicurezza",
    inBreve: "Il coordinatore della sicurezza è obbligatorio quando nel cantiere lavora **più di un’impresa**, anche in momenti diversi (art. 90 del D.Lgs. 81/2008). Il committente nomina il coordinatore per la progettazione (CSP) prima di affidare i lavori e quello per l’esecuzione (CSE) prima che inizino. Nei lavori privati sotto i 100.000 euro non soggetti a permesso di costruire, il CSE svolge anche il ruolo del CSP.",
    punti: [
      "Basta la presenza di due imprese, anche non contemporanee, per far scattare l’obbligo.",
      "Il coordinatore redige il PSC; ogni impresa redige il proprio POS.",
      "La notifica preliminare (art. 99) va inviata prima dell’inizio dei lavori nei casi previsti.",
      "Una notifica obbligatoria mancante può far perdere le detrazioni fiscali.",
      "Dal 1° ottobre 2024 nei cantieri serve la patente a crediti per imprese e lavoratori autonomi.",
    ],
    sezioni: [
      {
        h2: "Chi nomina il coordinatore e quando",
        paras: [
          "Il committente, cioè chi fa eseguire i lavori, nomina il coordinatore per la progettazione contestualmente all’affidamento dell’incarico di progettazione, e quello per l’esecuzione prima dell’affidamento dei lavori. Spesso sono la stessa persona.",
          "La regola vale anche per i lavori in casa: se il bagno lo rifà un’impresa e l’impianto elettrico un’altra, il coordinatore serve.",
        ],
      },
      {
        h2: "PSC, POS e fascicolo dell’opera",
        table: {
          head: ["Documento", "Chi lo redige", "A cosa serve"],
          rows: [
            ["PSC, piano di sicurezza e coordinamento", "Il coordinatore per la progettazione", "Organizza il cantiere e gestisce le interferenze tra le imprese"],
            ["POS, piano operativo di sicurezza", "Ogni impresa esecutrice", "Descrive i rischi e le misure delle proprie lavorazioni"],
            ["Fascicolo dell’opera", "Il coordinatore", "Raccoglie le informazioni utili per la manutenzione futura dell’edificio"],
          ],
        },
      },
      {
        h2: "La notifica preliminare",
        paras: [
          "L’art. 99 del D.Lgs. 81/2008 impone al committente di inviare la notifica preliminare prima dell’inizio dei lavori quando nel cantiere operano più imprese, oppure una sola impresa per almeno 200 uomini-giorno. La notifica va affissa in cantiere.",
          "Per le detrazioni fiscali sui lavori edilizi, l’Agenzia delle Entrate richiede la notifica preliminare quando è obbligatoria: dimenticarla può costare il bonus.",
        ],
      },
      {
        h2: "L’esperienza dello studio",
        paras: [
          "L’Arch. Matteo Casari è abilitato come coordinatore della sicurezza in fase di progettazione ed esecuzione e dal 2016 è direttore di cantiere nei cantieri della [ricostruzione post-sisma](/progetti/direzione-cantiere-post-sisma-emilia-2012/) della bassa modenese. Ha seguito anche cantieri pubblici, come il rifacimento di 943 metri quadrati di copertura del [cimitero di San Possidonio](/progetti/cimitero-san-possidonio/).",
        ],
      },
    ],
    faq: [
      { q: "Se lavora una sola impresa serve il coordinatore?", a: "No, il coordinatore non è obbligatorio. Può però servire la notifica preliminare se l’impresa lavora per almeno 200 uomini-giorno, e l’obbligo scatta se in corso d’opera arriva una seconda impresa." },
      { q: "Il coordinatore può essere il direttore dei lavori?", a: "Sì, se ha i requisiti professionali previsti dal D.Lgs. 81/2008. Non può invece essere un dipendente dell’impresa esecutrice." },
      { q: "Cosa rischia il committente senza coordinatore?", a: "Sanzioni penali e amministrative previste dal D.Lgs. 81/2008, oltre alla responsabilità per eventuali incidenti e al rischio di perdere le detrazioni fiscali." },
    ],
    fonti: [
      { t: "D.Lgs. 9 aprile 2008 n. 81 (artt. 89, 90, 99, 100)", url: N("stato:decreto.legislativo:2008-04-09;81") },
      { t: "Agenzia delle Entrate: Ristrutturazioni edilizie, le agevolazioni fiscali", url: "https://www.agenziaentrate.gov.it/portale/ristrutturazioni-edilizie-le-agevolazioni-fiscali" },
    ],
    servizi: ["sicurezza-nei-cantieri"],
    progetti: ["cimitero-san-possidonio", "direzione-cantiere-post-sisma-emilia-2012", "restauro-cippo-tre-martiri-cavezzo"],
    img: "progetti/direzione-cantiere/foto-05",
    pubblicata: OGGI,
    aggiornata: OGGI,
  },

  // ───────────────────────────── Perizie ─────────────────────────────
  {
    slug: "perizia-immobiliare-ctu",
    domanda: "Perizia immobiliare: a cosa serve e che differenza c’è tra CTU e CTP?",
    breve: "Perizia immobiliare e CTU",
    seoTitle: "Perizia immobiliare a Mirandola: CTU e CTP | Arch. Casari",
    description: "Quando serve una perizia di stima, cos’è la perizia giurata, chi è il CTU del tribunale e chi il consulente di parte, con gli standard di valutazione usati dallo studio.",
    categoria: "Perizie e valutazioni",
    inBreve: "Una perizia di stima documenta il **valore di mercato** di un immobile con un metodo dichiarato: serve per successioni, divisioni, separazioni, mutui, compravendite e cause. Il **CTU** è il consulente nominato dal giudice e liquidato dal tribunale; il **CTP** è il consulente scelto da una delle parti per difenderne le ragioni tecniche. L’Arch. Matteo Casari è iscritto come CTU presso il Tribunale di Modena.",
    punti: [
      "La perizia di un tecnico è un documento firmato, con metodo e confronti di mercato dichiarati.",
      "Gli standard di riferimento sono gli International Valuation Standards (IVS), il Codice delle valutazioni immobiliari e la norma UNI 11612.",
      "La perizia giurata è confermata con un giuramento davanti al cancelliere del tribunale o a un notaio.",
      "Il compenso del CTU è liquidato dal giudice secondo le tabelle di legge.",
      "Prima di un rogito conviene verificare anche la conformità urbanistica e catastale.",
    ],
    sezioni: [
      {
        h2: "Quando serve una perizia di stima",
        list: [
          "Successioni e divisioni tra eredi, per attribuire il valore dei beni.",
          "Separazioni e divorzi, quando c’è un immobile da dividere.",
          "Mutui e finanziamenti, quando la banca richiede una valutazione.",
          "Compravendite, per conoscere il valore prima di trattare.",
          "Cause civili, danni e contenziosi tra privati o con imprese.",
        ],
      },
      {
        h2: "CTU e CTP: due ruoli diversi",
        table: {
          head: ["", "CTU", "CTP"],
          rows: [
            ["Chi lo nomina", "Il giudice", "Una delle parti in causa"],
            ["A chi risponde", "Al tribunale, in modo imparziale", "Alla parte che lo ha incaricato"],
            ["Chi lo paga", "Le parti, secondo la liquidazione del giudice", "La parte che lo ha scelto"],
            ["Cosa fa", "Risponde ai quesiti tecnici del giudice", "Segue le operazioni del CTU e presenta osservazioni"],
          ],
        },
      },
      {
        h2: "Perizia giurata e stima d’agenzia",
        paras: [
          "La perizia giurata (o asseverata) è una perizia che il tecnico conferma con un giuramento davanti al cancelliere del tribunale o a un notaio: ha più valore formale e viene richiesta in alcune successioni, divisioni o pratiche con enti pubblici.",
          "La valutazione gratuita di un’agenzia immobiliare è una stima commerciale per mettere in vendita l’immobile. Una perizia tecnica dichiara metodo, comparabili e stato dell’immobile e si può usare con banche, eredi, giudici e controparti.",
        ],
      },
      {
        h2: "Come valuta lo studio",
        paras: [
          "Lo studio stima gli immobili secondo gli International Valuation Standards, il Codice delle valutazioni immobiliari di Tecnoborsa e le linee guida ABI, e verifica la conformità urbanistica e catastale per rogiti e mutui. Matteo Casari è iscritto come CTU presso il Tribunale di Modena e svolge anche consulenze di parte, per esempio per cause di immissioni di rumore. Approfondisci nella pagina [Valutazioni immobiliari](/valutazioni-immobiliari/).",
        ],
      },
    ],
    faq: [
      { q: "Chi può fare una perizia immobiliare?", a: "Un tecnico abilitato iscritto al proprio albo, come architetto, ingegnere o geometra, con competenza nella valutazione immobiliare. Per le banche spesso si richiedono valutatori con requisiti specifici." },
      { q: "Quanto viene pagato un CTU?", a: "Il compenso del CTU è liquidato dal giudice secondo il DPR 115/2002 e le tabelle ministeriali, in base al valore della causa e all’attività svolta." },
      { q: "Il CTP può contestare la perizia del CTU?", a: "Sì. Il consulente di parte partecipa alle operazioni peritali e può presentare osservazioni scritte alla bozza del CTU, che il giudice valuta." },
    ],
    fonti: [
      { t: "DPR 30 maggio 2002 n. 115 (spese di giustizia, compensi degli ausiliari)", url: N("stato:decreto.del.presidente.della.repubblica:2002-05-30;115") },
      { t: "Tribunale di Modena", url: "https://tribunale-modena.giustizia.it/" },
    ],
    servizi: ["valutazioni-immobiliari"],
    img: "valutazioni/stima",
    pubblicata: OGGI,
    aggiornata: OGGI,
  },

  // ───────────────────────────── Sistemi costruttivi ─────────────────────────────
  {
    slug: "light-steel-frame-o-isotex",
    domanda: "Light Steel Frame o Isotex: quale sistema costruttivo scegliere?",
    breve: "Light Steel Frame o Isotex",
    seoTitle: "Light Steel Frame o Isotex: quale scegliere | Arch. Casari",
    description: "Come funzionano il Light Steel Frame e i blocchi cassero Isotex, pregi e punti da curare, e come scegliere il sistema giusto per una casa in zona sismica.",
    categoria: "Sistemi costruttivi",
    inBreve: "Il **Light Steel Frame** usa una struttura leggera di profili in acciaio zincato montati a secco: punta su leggerezza e velocità di cantiere. **Isotex** usa blocchi cassero in legno mineralizzato e cemento riempiti di calcestruzzo armato: punta sulla massa della parete, utile per l’inerzia termica e l’acustica. Entrambi sono adatti a zone sismiche se progettati secondo le Norme Tecniche per le Costruzioni; la scelta dipende dal progetto, dal terreno e dal budget.",
    punti: [
      "Light Steel Frame: struttura leggera, montaggio a secco, tempi di cantiere brevi.",
      "Isotex: parete monolitica in calcestruzzo armato con isolamento integrato.",
      "Una struttura leggera riduce la massa e quindi le forze sismiche sull’edificio.",
      "Nel Light Steel Frame vanno curati con attenzione i ponti termici e l’acustica.",
      "La scelta va fatta sul progetto concreto, confrontando costi, tempi e prestazioni.",
    ],
    sezioni: [
      {
        h2: "Come funziona il Light Steel Frame",
        paras: [
          "La struttura è fatta di profili sottili in acciaio zincato formati a freddo, assemblati a secco con viti e connettori. Le pareti si completano con isolanti e lastre. Il risultato è un edificio leggero, preciso e veloce da montare, con meno acqua e meno attese in cantiere.",
          "I punti da curare sono la continuità dell’isolamento (l’acciaio conduce il calore) e l’isolamento acustico, perché pareti leggere hanno poca massa.",
          "La struttura si progetta secondo le Norme Tecniche per le Costruzioni 2018 per le strutture in acciaio e la norma UNI EN 1993-1-3 per i profili sottili formati a freddo. Le prestazioni termiche, acustiche e al fuoco dipendono dalla stratigrafia scelta e vanno documentate con le prove del produttore.",
        ],
      },
      {
        h2: "Come funziona Isotex",
        paras: [
          "I blocchi cassero Isotex, prodotti a Poviglio (Reggio Emilia), sono fatti di legno di abete mineralizzato e cemento. Si posano a secco, poi si riempiono di calcestruzzo armato: si ottiene una parete portante monolitica, con l’isolante già inserito nel blocco.",
          "La massa del calcestruzzo aiuta l’inerzia termica estiva e l’isolamento acustico. I tempi sono più vicini a quelli di una costruzione tradizionale rispetto al Light Steel Frame.",
          "Secondo le schede del produttore, i blocchi hanno marcatura CE secondo la norma EN 15498 e resistenza al fuoco REI 120 anche senza intonaco. Sono dati dichiarati da Isotex: in progetto vanno verificati sulla stratigrafia scelta.",        ],
      },
      {
        h2: "Il confronto",
        table: {
          head: ["Aspetto", "Light Steel Frame", "Isotex"],
          rows: [
            ["Struttura", "Telaio in acciaio zincato", "Pareti in calcestruzzo armato dentro blocchi cassero"],
            ["Peso", "Molto leggero", "Pesante, ad alta massa"],
            ["Cantiere", "A secco, molto rapido", "Posa a secco e getto di calcestruzzo"],
            ["Comportamento sismico", "Masse ridotte, struttura duttile", "Pareti portanti monolitiche"],
            ["Da curare", "Ponti termici e acustica", "Tempi del getto e dettagli dei nodi"],
          ],
        },
      },
      {
        h2: "Come scegliere",
        paras: [
          "Lo studio confronta i due sistemi sul progetto reale: terreno, forma dell’edificio, prestazioni energetiche e acustiche richieste, tempi e costi. Approfondimenti tecnici, fasi di cantiere e documentazione sono nella pagina [Sistemi costruttivi](/sistemi-costruttivi/).",
        ],
      },
    ],
    faq: [
      { q: "Una casa in Light Steel Frame resiste ai terremoti?", a: "La struttura leggera riduce la massa e quindi le forze che il sisma trasmette all’edificio. Come ogni costruzione, va progettata e calcolata secondo le Norme Tecniche per le Costruzioni vigenti." },
      { q: "Isotex è una casa prefabbricata?", a: "No. I blocchi sono elementi di cassero posati in cantiere e riempiti di calcestruzzo armato: il risultato è una struttura in calcestruzzo gettata in opera." },
      { q: "Quale sistema costa meno?", a: "Dipende dal progetto, dalle finiture e dalle prestazioni richieste. Lo studio prepara un confronto sul caso specifico prima di scegliere." },
    ],
    fonti: [
      { t: "Isotex Srl, Poviglio (RE): blocchi cassero in legno cemento, schede e certificati (sito del produttore)", url: "https://www.blocchiisotex.com/" },
      { t: "DM 17 gennaio 2018, Norme tecniche per le costruzioni (Gazzetta Ufficiale)", url: "https://www.gazzettaufficiale.it/eli/id/2018/02/20/18A00716/sg" },
    ],
    servizi: ["progettazione-direzione-lavori-e-collaudo"],
    img: "sistemi/lsf-04",
    pubblicata: OGGI,
    aggiornata: OGGI,
  },

  // ───────────────────────────── Pratiche edilizie ─────────────────────────────
  {
    slug: "cila-scia-permesso-di-costruire",
    domanda: "CILA, SCIA o permesso di costruire: quale pratica serve in Emilia-Romagna?",
    breve: "CILA, SCIA o permesso di costruire",
    seoTitle: "CILA, SCIA o permesso di costruire? | Arch. Matteo Casari",
    description: "Quale titolo edilizio serve secondo la legge regionale 15/2013, i tempi del Comune, la SCEA per l’agibilità e le sanzioni quando manca la pratica.",
    categoria: "Pratiche edilizie",
    inBreve: "In Emilia-Romagna la pratica dipende dall’intervento (legge regionale 15/2013). La **CILA** basta per la manutenzione straordinaria che non tocca le strutture, come spostare tramezzi o modificare gli impianti. La **SCIA** serve per gli interventi sulle strutture o sui prospetti, per la ristrutturazione edilizia e per i cambi d’uso che aumentano il carico urbanistico. Il **permesso di costruire** serve per le nuove costruzioni non ammesse con SCIA. A fine lavori si presenta la **SCEA** entro 15 giorni.",
    punti: [
      "Manutenzione ordinaria e poche altre opere sono edilizia libera e non richiedono pratiche (art. 7 della LR 15/2013).",
      "CILA: il Comune verifica la completezza in 5 giorni lavorativi; i lavori vanno conclusi entro 3 anni.",
      "SCIA: è efficace dopo la verifica di completezza (5 giorni lavorativi) e il Comune ha 30 giorni per il controllo di merito.",
      "Permesso di costruire: istruttoria di 60 giorni, decisione nei 15 giorni successivi, poi vale il silenzio-assenso.",
      "Lavori senza CILA: sanzione di 1.000 euro, ridotta di due terzi se la CILA viene presentata spontaneamente a lavori in corso.",
    ],
    sezioni: [
      {
        h2: "Quale pratica per quale intervento",
        table: {
          head: ["Intervento", "Pratica", "Esempi"],
          rows: [
            ["Manutenzione ordinaria", "Nessuna (edilizia libera)", "Tinteggiature, sostituzione di pavimenti e sanitari, pompe di calore aria-aria sotto i 12 kW"],
            ["Manutenzione straordinaria non strutturale", "CILA", "Spostare tramezzi, unire due stanze, spostare sanitari e impianti"],
            ["Interventi su strutture o prospetti", "SCIA", "Consolidare un solaio, aprire o modificare una finestra in facciata"],
            ["Ristrutturazione edilizia", "SCIA", "Demolizione e ricostruzione, trasformazione con opere strutturali"],
            ["Cambio d’uso con aumento del carico urbanistico", "SCIA", "Una destinazione che porta nuovi abitanti o nuove attività"],
            ["Nuova costruzione", "Permesso di costruire, o SCIA se lo prevede il piano comunale", "Una casa nuova, un ampliamento rilevante"],
          ],
        },
      },
      {
        h2: "I tempi del Comune",
        table: {
          head: ["Pratica", "Controllo del Comune", "Validità"],
          rows: [
            ["CILA", "Completezza entro 5 giorni lavorativi; controlli a campione su almeno il 10% delle pratiche entro 30 giorni", "Fine lavori entro 3 anni"],
            ["SCIA", "Efficace dopo la verifica di completezza (5 giorni lavorativi); controllo di merito entro 30 giorni", "Inizio entro 1 anno, fine entro 3 anni; inizio differibile fino a 1 anno"],
            ["Permesso di costruire", "Istruttoria di 60 giorni (raddoppiabili per progetti complessi), provvedimento nei 15 giorni successivi, poi silenzio-assenso", "Inizio entro 1 anno dal rilascio, fine entro 3 anni"],
          ],
        },
      },
      {
        h2: "A fine lavori: la SCEA",
        paras: [
          "In Emilia-Romagna l’agibilità si ottiene con la **SCEA**, la segnalazione certificata di conformità edilizia e agibilità, da presentare **entro 15 giorni dalla fine dei lavori** (art. 23 della LR 15/2013). Per nuove costruzioni e ristrutturazioni il Comune la controlla sempre, negli altri casi a campione.",
          "Il ritardo costa 100 euro per ogni unità immobiliare e per ogni mese, fino a 12 mesi; la mancata presentazione, dopo una diffida di 60 giorni, costa 1.000 euro (art. 26). Per le nuove costruzioni e le ristrutturazioni importanti serve anche l’[APE](/guide/ape-quando-serve/).",
        ],
      },
      {
        h2: "Dove si presenta la pratica",
        paras: [
          "Le pratiche si presentano allo **Sportello unico per l’edilizia (SUE)** del Comune con la modulistica unificata regionale, aggiornata dopo la legge regionale 5/2025 e obbligatoria nella nuova versione dal 4 settembre 2025. Le firma il proprietario o chi ne ha titolo, con il progetto e l’asseverazione del tecnico.",
          "Prima di presentare una pratica conviene verificare lo **stato legittimo** dell’immobile: se emergono difformità, vanno sistemate prima o insieme ai nuovi lavori. Vedi la guida su [sanatoria e Salva Casa](/guide/sanatoria-difformita-salva-casa/).",
        ],
      },
    ],
    faq: [
      { q: "Posso rifare il bagno senza pratiche?", a: "Se sostituisci sanitari, piastrelle e finiture senza spostare tramezzi o impianti è manutenzione ordinaria, che non richiede pratiche. Se sposti pareti, sanitari o impianti serve di solito la CILA." },
      { q: "Cosa succede se faccio lavori senza CILA?", a: "In Emilia-Romagna la sanzione è di 1.000 euro, ridotta di due terzi se la CILA viene presentata spontaneamente mentre i lavori sono in corso (art. 16-bis della LR 23/2004)." },
      { q: "Chi firma la pratica edilizia?", a: "La presenta il proprietario o chi ha titolo sull’immobile, con il progetto e l’asseverazione di un tecnico abilitato che si assume la responsabilità della conformità dell’intervento." },
    ],
    fonti: [
      { t: "Legge regionale Emilia-Romagna 30 luglio 2013 n. 15, testo coordinato (Demetra)", url: "https://demetra.regione.emilia-romagna.it/al/articolo?urn=er:assemblealegislativa:legge:2013;15" },
      { t: "Legge regionale Emilia-Romagna 21 ottobre 2004 n. 23, sanzioni edilizie (Demetra)", url: "https://demetra.regione.emilia-romagna.it/al/articolo?urn=er:assemblealegislativa:legge:2004;23" },
      { t: "DPR 6 giugno 2001 n. 380, Testo unico dell’edilizia", url: N("stato:decreto.del.presidente.della.repubblica:2001-06-06;380") },
    ],
    servizi: ["progettazione-direzione-lavori-e-collaudo"],
    progetti: ["villetta-unifamiliare-x-lam-mirandola", "villetta-classe-a-medolla", "muro-di-cinta-via-smerieri-mirandola"],
    img: "progetti/villetta-x-lam-mirandola/foto-02",
    pubblicata: OGGI,
    aggiornata: OGGI,
  },
  {
    slug: "sanatoria-difformita-salva-casa",
    domanda: "Come sanare una difformità edilizia con il Salva Casa in Emilia-Romagna?",
    breve: "Sanatoria e Salva Casa",
    seoTitle: "Sanatoria e Salva Casa in Emilia-Romagna | Arch. Casari",
    description: "Stato legittimo, tolleranze, doppia conformità e sanatoria semplificata dopo il DL 69/2024 e la legge regionale 5/2025: cosa si può regolarizzare, con quali costi di legge e prima di vendere casa.",
    categoria: "Pratiche edilizie",
    inBreve: "Dal 2024 il decreto Salva Casa distingue due strade. Gli **abusi totali** si sanano solo con la **doppia conformità** (art. 36 del DPR 380/2001). Le **parziali difformità** seguono una procedura semplificata (art. 36-bis): serve la conformità urbanistica di oggi e quella edilizia dell’epoca, e il Comune ha 45 giorni per decidere, poi vale il silenzio-assenso. Molte piccole differenze di misura rientrano nelle **tolleranze**, fino al 6% per le unità sotto i 60 m² realizzate entro il 24 maggio 2024. L’Emilia-Romagna ha recepito le regole con la legge regionale 5/2025.",
    punti: [
      "Il primo passo è verificare lo stato legittimo: i titoli edilizi a confronto con lo stato di fatto.",
      "Tolleranze per lavori eseguiti entro il 24 maggio 2024: dal 2% (oltre 500 m²) al 6% (sotto 60 m²); dopo quella data il 2%.",
      "Parziale difformità: sanatoria semplificata, decisione in 45 giorni con silenzio-assenso.",
      "Abuso totale: serve la doppia conformità; dopo 60 giorni senza risposta la domanda si intende respinta.",
      "La sanatoria produce effetti solo dopo il pagamento integrale dell’oblazione.",
    ],
    sezioni: [
      {
        h2: "Prima di tutto: lo stato legittimo",
        paras: [
          "Lo stato legittimo di un immobile è attestato dal titolo che ne ha previsto o legittimato la costruzione, oppure dall’ultimo titolo che ha riguardato l’intero immobile, se il Comune aveva verificato i titoli precedenti (art. 9-bis del DPR 380/2001). Contano anche le sanatorie, ma solo dopo il pagamento di sanzioni e oblazioni.",
          "Per gli edifici costruiti quando il titolo non era obbligatorio valgono il primo accatastamento e altre prove come foto, cartografie e atti. Il tecnico confronta questi documenti con lo stato di fatto: è il lavoro da fare prima di qualunque progetto o vendita.",
        ],
      },
      {
        h2: "Le tolleranze: quando non è un abuso",
        paras: ["Le piccole differenze rispetto al progetto approvato non sono abusi se restano entro le tolleranze. Per gli interventi realizzati entro il 24 maggio 2024 la tolleranza cresce al diminuire della superficie utile (art. 34-bis del DPR 380/2001 e art. 19-bis della LR 23/2004):"],
        table: {
          head: ["Superficie utile dell’unità", "Tolleranza"],
          rows: [
            ["Oltre 500 m²", "2%"],
            ["Da 300 a 500 m²", "3%"],
            ["Da 100 a 300 m²", "4%"],
            ["Da 60 a 100 m²", "5%"],
            ["Sotto 60 m²", "6%"],
          ],
        },
      },
      {
        h2: "Le due strade della sanatoria",
        table: {
          head: ["", "Abuso totale (art. 36)", "Parziale difformità (art. 36-bis)"],
          rows: [
            ["Requisito", "Doppia conformità: alle norme di quando è stata realizzata l’opera e a quelle di oggi", "Conformità urbanistica di oggi ed edilizia dell’epoca dell’opera"],
            ["Tempi del Comune", "60 giorni, poi la domanda si intende respinta", "45 giorni, poi vale il silenzio-assenso"],
            ["Particolarità", "Procedura ordinaria", "Il titolo può essere subordinato a opere da eseguire prima, anche strutturali"],
          ],
        },
        paras: [
          "In Emilia-Romagna l’oblazione per il permesso in sanatoria è pari al contributo di costruzione in misura doppia, con un minimo di 2.000 euro per nuove costruzioni e ristrutturazioni e di 1.032 euro per gli interventi di recupero. Negli altri casi va da 1.032 a 10.328 euro, ridotti a 516-5.164 euro se c’è la doppia conformità (art. 17 della LR 23/2004). Si aggiungono le spese tecniche.",
        ],
      },
      {
        h2: "Vendere casa con una difformità",
        paras: [
          "Secondo le Sezioni Unite della Cassazione (sentenza 8230 del 2019) l’atto di vendita è valido se dichiara un titolo edilizio che esiste davvero ed è riferito all’immobile, anche quando l’immobile non è del tutto conforme a quel titolo.",
          "La **conformità catastale** invece è richiesta a pena di nullità: l’atto deve indicare i dati catastali, le planimetrie e la dichiarazione di conformità allo stato di fatto (art. 29 della legge 52/1985). Le tolleranze vanno dichiarate dal tecnico negli atti di trasferimento. Conviene verificare tutto prima del preliminare: la pagina [Valutazioni immobiliari](/valutazioni-immobiliari/) spiega come lo studio prepara la verifica.",
        ],
      },
      {
        h2: "Come lavora lo studio",
        steps: [
          { t: "Accesso agli atti", d: "Recupero dei titoli edilizi e delle pratiche in Comune e delle planimetrie catastali." },
          { t: "Rilievo", d: "Misure dell’immobile e confronto con i documenti." },
          { t: "Strategia", d: "Tolleranza da dichiarare, sanatoria semplificata, sanatoria ordinaria o ripristino." },
          { t: "Pratica e oblazione", d: "Presentazione allo sportello edilizio e pagamento degli importi dovuti." },
          { t: "Catasto", d: "Aggiornamento delle planimetrie quando serve." },
        ],
      },
    ],
    faq: [
      { q: "Quanto costa una sanatoria?", a: "Ai costi tecnici si aggiunge l’oblazione stabilita dalla legge: in Emilia-Romagna è pari al contributo di costruzione doppio, con minimi di 2.000 o 1.032 euro secondo l’intervento, oppure da 1.032 a 10.328 euro negli altri casi (art. 17 della LR 23/2004)." },
      { q: "Cosa sono le tolleranze costruttive?", a: "Piccole differenze rispetto al progetto approvato che la legge non considera abusi: il 2% in generale e, per i lavori eseguiti entro il 24 maggio 2024, fino al 6% per le unità sotto i 60 m²." },
      { q: "Cosa succede se il Comune non risponde alla sanatoria?", a: "Per le parziali difformità (art. 36-bis) dopo 45 giorni vale il silenzio-assenso. Per gli abusi totali (art. 36) dopo 60 giorni la domanda si intende respinta." },
    ],
    fonti: [
      { t: "DPR 380/2001, art. 36 (accertamento di conformità)", url: N("stato:decreto.del.presidente.della.repubblica:2001-06-06;380~art36") },
      { t: "DPR 380/2001, art. 36-bis (parziali difformità)", url: N("stato:decreto.del.presidente.della.repubblica:2001-06-06;380~art36bis") },
      { t: "DPR 380/2001, art. 9-bis (stato legittimo)", url: N("stato:decreto.del.presidente.della.repubblica:2001-06-06;380~art9bis") },
      { t: "Legge regionale Emilia-Romagna 23/2004, artt. 17 e 19-bis (Demetra)", url: "https://demetra.regione.emilia-romagna.it/al/articolo?urn=er:assemblealegislativa:legge:2004;23" },
      { t: "Legge 52/1985, art. 29 (conformità catastale negli atti)", url: N("stato:legge:1985-02-27;52~art29") },
    ],
    servizi: ["progettazione-direzione-lavori-e-collaudo", "valutazioni-immobiliari"],
    img: "valutazioni/conformita",
    pubblicata: OGGI,
    aggiornata: OGGI,
  },

  // ───────────────────────────── Energia ─────────────────────────────
  {
    slug: "ape-quando-serve",
    domanda: "Quando serve l’APE e come si ottiene in Emilia-Romagna?",
    breve: "APE: quando serve",
    seoTitle: "APE a Mirandola: quando serve e quanto dura | Arch. Casari",
    description: "Quando è obbligatorio l’attestato di prestazione energetica, quanto dura, chi lo redige in Emilia-Romagna, perché il sopralluogo è obbligatorio e quali sanzioni si rischiano.",
    categoria: "Energia",
    inBreve: "L’APE serve per **vendere, donare o affittare** un immobile, per le **nuove costruzioni** e per le **ristrutturazioni importanti** prima dell’agibilità; gli indici energetici vanno riportati anche negli annunci. Vale al massimo **10 anni**. In Emilia-Romagna lo redige un certificatore accreditato, che deve fare il **sopralluogo**: senza sopralluogo l’APE è nullo. L’attestato viene registrato nel sistema regionale SACE.",
    punti: [
      "L’APE va messo a disposizione all’inizio delle trattative e consegnato alla firma.",
      "Gli annunci di vendita e affitto devono riportare classe e indici energetici.",
      "Validità massima 10 anni, a condizione di rispettare i controlli sugli impianti termici.",
      "In Emilia-Romagna il sopralluogo è obbligatorio (DGR 1275/2015).",
      "Vendere senza APE costa da 3.000 a 18.000 euro di sanzione; affittare senza APE da 300 a 1.800 euro.",
    ],
    sezioni: [
      {
        h2: "Quando è obbligatorio",
        list: [
          "Vendita e donazione di un immobile.",
          "Nuovo contratto di locazione.",
          "Nuove costruzioni e ristrutturazioni importanti, prima della SCEA di agibilità.",
          "Annunci immobiliari, che devono riportare la classe e gli indici di prestazione energetica.",
        ],
      },
      {
        h2: "Quanto dura",
        paras: [
          "L’APE vale al massimo 10 anni (in Emilia-Romagna dalla registrazione). Decade prima se non vengono fatti i controlli di efficienza degli impianti termici: in quel caso perde validità il 31 dicembre dell’anno successivo alla prima scadenza non rispettata. Va rifatto anche dopo lavori che cambiano la prestazione energetica, come un cappotto, nuovi serramenti o un nuovo impianto.",
        ],
      },
      {
        h2: "Chi lo redige in Emilia-Romagna",
        paras: [
          "Lo redige un certificatore accreditato presso l’organismo regionale (ART-ER); l’accreditamento dura tre anni. La delibera regionale 1275/2015 richiede un **rilievo in sito con sopralluogo obbligatorio**: senza sopralluogo l’attestato è nullo. L’APE viene poi registrato nel sistema regionale SACE e la Regione esegue controlli documentali e ispezioni a campione.",
          "L’Arch. Matteo Casari è certificatore energetico dal 2016 e redige gli APE per vendite, affitti e fine lavori a Mirandola e nella bassa modenese. Vedi la pagina [Certificazione energetica](/certificazione-energetica/).",
        ],
      },
      {
        h2: "Le sanzioni",
        table: {
          head: ["Caso", "Sanzione (art. 15 del D.Lgs. 192/2005)"],
          rows: [
            ["Vendita senza APE", "Da 3.000 a 18.000 euro"],
            ["Nuova costruzione o ristrutturazione importante senza APE", "Da 3.000 a 18.000 euro"],
            ["Nuova locazione senza APE", "Da 300 a 1.800 euro"],
            ["Annuncio senza indici energetici", "Da 500 a 3.000 euro"],
            ["APE non conforme rilasciato dal professionista", "Da 700 a 4.200 euro"],
          ],
        },
      },
      {
        h2: "Come si ottiene con lo studio",
        steps: [
          { t: "Documenti", d: "Planimetrie, dati catastali, libretto dell’impianto termico e informazioni su serramenti e lavori eseguiti." },
          { t: "Sopralluogo", d: "Rilievo dell’involucro e degli impianti, come richiesto dalla normativa regionale." },
          { t: "Calcolo", d: "Calcolo della prestazione energetica e della classe." },
          { t: "Registrazione", d: "Registrazione dell’APE nel sistema SACE e consegna dell’attestato." },
        ],
      },
    ],
    faq: [
      { q: "Chi deve procurare l’APE?", a: "Il proprietario che vende o affitta: deve metterlo a disposizione dall’inizio delle trattative e consegnarlo alla firma del contratto, che contiene la clausola con cui l’acquirente o l’inquilino dichiara di averlo ricevuto." },
      { q: "Un APE fatto online senza sopralluogo è valido?", a: "In Emilia-Romagna no: la delibera regionale 1275/2015 richiede il sopralluogo del certificatore e senza sopralluogo l’attestato è nullo." },
      { q: "La direttiva europea case green cambia l’APE?", a: "La direttiva prevede un nuovo APE con scala da A a G, ma al 27 ottobre 2026 l’Italia non l’ha ancora recepita. Gli APE già rilasciati restano validi." },
    ],
    fonti: [
      { t: "D.Lgs. 19 agosto 2005 n. 192, art. 6 (obblighi APE)", url: N("stato:decreto.legislativo:2005-08-19;192~art6") },
      { t: "D.Lgs. 192/2005, art. 15 (sanzioni)", url: N("stato:decreto.legislativo:2005-08-19;192~art15") },
      { t: "Regione Emilia-Romagna, DGR 1275/2015 sulla certificazione energetica (PDF)", url: "https://energia.regione.emilia-romagna.it/documenti/doc2015/DGR_1275_2015.pdf" },
      { t: "Regione Emilia-Romagna: normativa regionale sulla certificazione energetica", url: "https://energia.regione.emilia-romagna.it/riqualificazione-edifici-e-certificazione-energetica/normativa/normativa-regionale/certificazione-energetica" },
    ],
    servizi: ["certificazione-energetica"],
    progetti: ["villetta-classe-a-medolla"],
    img: "progetti/villetta-classe-a-medolla/render-02",
    pubblicata: OGGI,
    aggiornata: OGGI,
    volatile: "Il recepimento della direttiva europea sulle prestazioni energetiche degli edifici (EPBD 2024/1275) cambierà il formato dell’APE. Questa guida è aggiornata al 27 ottobre 2026.",
  },

  // ───────────────────────────── Acustica ─────────────────────────────
  {
    slug: "impatto-acustico-quando-serve",
    domanda: "Quando serve la valutazione di impatto acustico?",
    breve: "Impatto acustico",
    seoTitle: "Quando serve la valutazione di impatto acustico | Arch. Casari",
    description: "Locali con musica, attività produttive, palestre, eventi e cantieri: quando la legge chiede la documentazione di impatto acustico, quando basta un’autocertificazione e chi può firmarla.",
    categoria: "Acustica",
    inBreve: "La documentazione di **impatto acustico** serve quando un’attività può disturbare con il rumore: nuovi impianti produttivi, sportivi, ricreativi e commerciali, discoteche, circoli e pubblici esercizi con impianti rumorosi (art. 8 della legge 447/1995). Bar, ristoranti e pizzerie senza musica sono attività a bassa rumorosità: se rispettano i limiti basta una dichiarazione sostitutiva (DPR 227/2011). Con impianti di diffusione sonora o serate musicali serve la valutazione di un **tecnico competente in acustica**.",
    punti: [
      "L’impatto acustico riguarda chi produce rumore; il clima acustico riguarda edifici sensibili come scuole, ospedali e case di riposo.",
      "Ristoranti, bar, palestre e attività ricreative con musica o impianti audio non sono esonerati.",
      "In Emilia-Romagna i lavori rumorosi in cantiere sono ammessi dalle 8 alle 13 e dalle 15 alle 19, con un limite di 70 dB(A) in facciata.",
      "Per un evento che supera i limiti di rumore la deroga va chiesta almeno 45 giorni prima.",
      "Solo un tecnico iscritto all’elenco nazionale ENTECA può firmare le valutazioni acustiche.",
    ],
    sezioni: [
      {
        h2: "Impatto acustico e clima acustico",
        table: {
          head: ["Documento", "Quando serve", "Esempi"],
          rows: [
            ["Impatto acustico (art. 8, commi 2 e 4)", "Attività e opere che producono rumore", "Discoteche, circoli, palestre con musica, laboratori, impianti sportivi e ricreativi, nuovi insediamenti produttivi"],
            ["Clima acustico (art. 8, comma 3)", "Edifici da proteggere dal rumore", "Scuole e asili nido, ospedali, case di cura e di riposo, parchi, nuove abitazioni vicino a strade o impianti rumorosi"],
          ],
        },
      },
      {
        h2: "Bar, ristoranti e locali",
        paras: [
          "Il DPR 227/2011 ha semplificato gli adempimenti per le attività a bassa rumorosità: se rispettano i limiti di zona presentano una dichiarazione sostitutiva al posto della relazione. L’esonero però non vale per ristoranti, pizzerie, bar, mense, palestre, sale giochi e attività ricreative e di spettacolo **quando usano impianti di diffusione sonora o organizzano eventi con musica**.",
          "Se i limiti non sono rispettati, serve la documentazione redatta da un tecnico competente in acustica, con misure e, se necessario, interventi di mitigazione.",
        ],
      },
      {
        h2: "Cantieri ed eventi: le deroghe in Emilia-Romagna",
        paras: [
          "La delibera regionale 1197/2020 regola le attività rumorose temporanee. Nei cantieri le attività sono ammesse dalle 7 alle 20 e le lavorazioni più rumorose solo dalle 8 alle 13 e dalle 15 alle 19, con un limite di 70 dB(A) misurato in facciata.",
          "Per le manifestazioni i limiti sono fissati dai regolamenti comunali; per la tutela del pubblico il limite è 108 dB(A). Se l’evento rispetta limiti e orari basta una comunicazione al SUAP; se li supera serve un’autorizzazione in deroga, da chiedere almeno 45 giorni prima con la valutazione di un tecnico competente e il parere di ARPAE. Vedi anche la guida sulla [sicurezza di eventi e sagre](/guide/sicurezza-eventi-manifestazioni/).",
        ],
      },
      {
        h2: "Rumore tra vicini: il criterio differenziale",
        paras: [
          "Dentro un’abitazione il rumore di un’attività non può superare il rumore di fondo di più di 5 dB di giorno e 3 dB di notte (DPCM 14/11/1997). Il criterio non si applica quando il rumore è trascurabile, per esempio sotto i 50 dB(A) di giorno a finestre aperte, e non vale per strade e ferrovie.",
          "Per accertarlo serve una perizia fonometrica con misure eseguite secondo la norma. Con la relazione si può tentare un accordo o agire in sede civile (art. 844 del Codice civile) o penale (art. 659 del Codice penale); lo studio interviene anche come consulente tecnico di parte.",
        ],
      },
      {
        h2: "L’esperienza dello studio",
        paras: [
          "L’Arch. Matteo Casari è tecnico competente in acustica dal 2008. Ha seguito, tra gli altri, lo studio di impatto acustico degli spettacoli “Zelig vs Colorado” al [Palasport di Mirandola](/progetti/studio-acustico-palasport-mirandola/) (8-15 aprile 2018), le [misurazioni fonometriche al Pattaya](/progetti/misurazioni-fonometriche-pattaya-camposanto/) di Camposanto e la rilevazione del [rumore degli aeromobili](/progetti/impatto-acustico-aeromobili-calderara-di-reno/) in cinque località di Calderara di Reno per il Comune.",
        ],
      },
    ],
    faq: [
      { q: "Chi può firmare una valutazione di impatto acustico?", a: "Solo un tecnico competente in acustica iscritto all’elenco nazionale ENTECA, istituito dal D.Lgs. 42/2017. L’Arch. Matteo Casari è tecnico competente in acustica dal 2008." },
      { q: "Una palestra deve fare la valutazione di impatto acustico?", a: "Se usa impianti di diffusione sonora o organizza attività con musica sì: per le palestre l’esonero del DPR 227/2011 non vale in quei casi. Senza musica e nei limiti basta una dichiarazione sostitutiva." },
      { q: "Cosa sono i requisiti acustici passivi?", a: "Sono i livelli minimi di isolamento acustico degli edifici fissati dal DPCM 5/12/1997: facciate, pareti e solai tra unità, calpestio e impianti. Si verificano con il collaudo acustico in opera." },
    ],
    fonti: [
      { t: "Legge 26 ottobre 1995 n. 447, art. 8", url: N("stato:legge:1995-10-26;447~art8") },
      { t: "DPR 19 ottobre 2011 n. 227, art. 4 (semplificazione per le attività a bassa rumorosità)", url: N("stato:decreto.del.presidente.della.repubblica:2011-10-19;227~art4") },
      { t: "DPCM 14 novembre 1997 (valori limite e criterio differenziale), testo pubblicato da ISPRA", url: "https://www.isprambiente.gov.it/contentfiles/00005500/5534-dpcm-14-11-97.pdf" },
      { t: "Regione Emilia-Romagna, DGR 1197/2020 sulle attività rumorose temporanee (BURERT)", url: "https://bur.regione.emilia-romagna.it/area-bollettini/bollettini-in-lavorazione/ottobre-periodico-parte-seconda-1a-quindicina.2020-10-13.2936981532/criteri-per-la-disciplina-delle-attivita-rumorose-temporanee-in-deroga-ai-limiti-acustici-normativi-ai-sensi-dellart-11-comma-1-della-l-r-9-maggio-2001-n-15/allegato_1" },
      { t: "D.Lgs. 17 febbraio 2017 n. 42 (elenco nazionale ENTECA)", url: N("stato:decreto.legislativo:2017-02-17;42") },
    ],
    servizi: ["acustica", "manifestazioni-di-pubblico-spettacolo"],
    progetti: ["studio-acustico-palasport-mirandola", "misurazioni-fonometriche-pattaya-camposanto", "impatto-acustico-aeromobili-calderara-di-reno"],
    img: "progetti/pattaya-camposanto/foto-01",
    pubblicata: OGGI,
    aggiornata: OGGI,
  },

  // ───────────────────────────── Bonus ─────────────────────────────
  {
    slug: "bonus-edilizi-2026",
    domanda: "Bonus edilizi 2026: quanto si detrae per ristrutturare casa?",
    breve: "Bonus edilizi 2026",
    seoTitle: "Bonus edilizi 2026: aliquote e Sisma Bonus | Arch. Casari",
    description: "Bonus ristrutturazioni, ecobonus e Sisma Bonus per le spese 2026: 50% sull’abitazione principale, 36% sugli altri immobili, limite di 96.000 euro, 10 rate e cosa prevede la legge per il 2027.",
    categoria: "Bonus e detrazioni",
    inBreve: "Per le spese pagate nel 2026 la detrazione è del **50%** sull’abitazione principale (proprietario o titolare di un diritto reale) e del **36%** sugli altri immobili, con un limite di **96.000 euro** per unità e recupero in **10 rate annuali**. Le stesse aliquote valgono per ecobonus e Sisma Bonus: le vecchie aliquote del 70-85% legate alle classi di rischio sismico non esistono più. Sconto in fattura e cessione del credito sono vietati salvo poche eccezioni.",
    punti: [
      "2026: 50% sull’abitazione principale, 36% sugli altri immobili, limite di 96.000 euro, 10 rate.",
      "Per il 50% servono la proprietà o un diritto reale all’inizio dei lavori e l’uso come abitazione principale.",
      "Con la legge in vigore oggi, nel 2027 le aliquote scenderebbero al 36% e al 30%.",
      "Si paga con bonifico parlante, su cui la banca applica una ritenuta dell’11%.",
      "Se la notifica preliminare del cantiere era obbligatoria e manca, si perde la detrazione.",
    ],
    sezioni: [
      {
        h2: "Le aliquote anno per anno",
        paras: ["Secondo la legge in vigore al 27 ottobre 2026 (legge 207/2024 e legge di bilancio 2026), per il bonus ristrutturazioni conta l’anno in cui si paga:"],
        table: {
          head: ["Anno di spesa", "Abitazione principale", "Altri immobili", "Limite di spesa"],
          rows: [
            ["2025 e 2026", "50%", "36%", "96.000 euro"],
            ["2027", "36%", "30%", "96.000 euro"],
            ["Dal 2028 al 2033", "30%", "30%", "48.000 euro"],
          ],
        },
      },
      {
        h2: "Il Sisma Bonus oggi",
        paras: [
          "Gli interventi antisismici restano detraibili, ma per le spese 2026 seguono le stesse aliquote del bonus ristrutturazioni: 50% sull’abitazione principale e 36% altrove, in 10 rate. Le aliquote maggiorate del 70-80% (75-85% nei condomini) legate alla riduzione della classe di rischio non valgono più per le spese successive al 2024.",
          "Nella bassa modenese il miglioramento sismico è spesso legato alla storia del sisma del 2012: lo studio verifica cosa è già stato fatto con la ricostruzione e cosa si può ancora detrarre. Vedi la pagina [Sisma Bonus e bonus edilizi](/bonus-edilizi/).",
        ],
      },
      {
        h2: "Chi ha diritto al 50%",
        paras: [
          "Il 50% spetta al proprietario o al titolare di un diritto reale (come l’usufrutto) che lo era già **all’inizio dei lavori**, su un’unità adibita ad abitazione principale. Negli altri casi, compreso l’inquilino che paga i lavori, l’aliquota è del 36%. Per i redditi oltre 75.000 euro c’è un tetto complessivo alle detrazioni (art. 16-ter del TUIR).",
        ],
      },
      {
        h2: "Come non perdere la detrazione",
        list: [
          "Pagare con bonifico parlante, indicando causale, codice fiscale del beneficiario e partita IVA dell’impresa.",
          "Avere il titolo edilizio corretto, o una dichiarazione che attesti che non serviva.",
          "Inviare la notifica preliminare del cantiere quando è obbligatoria (art. 99 del D.Lgs. 81/2008).",
          "Per gli interventi di risparmio energetico, inviare la comunicazione all’ENEA nei termini.",
          "Conservare fatture, ricevute dei bonifici e documenti tecnici.",
        ],
      },
      {
        h2: "Sconto in fattura e cessione del credito",
        paras: [
          "Sono vietati come regola generale dal DL 11/2023 e dal DL 39/2024. Le deroghe residue riguardano casi particolari, come alcuni enti (IACP, Onlus e associazioni con requisiti precisi), alcune aree colpite dal sisma 2016 del Centro Italia e lavori già avviati. Per i comuni del sisma 2012 dell’Emilia non risultano deroghe.",
        ],
      },
    ],
    faq: [
      { q: "Chi è in affitto può detrarre le spese?", a: "Sì, se sostiene le spese: l’inquilino ha diritto al 36%, perché il 50% è riservato al proprietario o al titolare di un diritto reale sull’abitazione principale." },
      { q: "Conta la data dei lavori o quella del pagamento?", a: "Per le persone fisiche conta la data del pagamento: per avere il 50% bisogna pagare entro il 31 dicembre 2026." },
      { q: "Esiste ancora il Sisma Bonus con le classi di rischio?", a: "No. Per le spese successive al 2024 il Sisma Bonus segue le aliquote del bonus ristrutturazioni: nel 2026 il 50% sull’abitazione principale e il 36% sugli altri immobili." },
    ],
    fonti: [
      { t: "Agenzia delle Entrate, guida “Ristrutturazioni edilizie: le agevolazioni fiscali” (febbraio 2026)", url: "https://www.agenziaentrate.gov.it/portale/documents/d/guest/ristrutturazioni_edilizie_le_agevolazioni_fiscali-1" },
      { t: "Agenzia delle Entrate: agevolazioni per le ristrutturazioni edilizie", url: "https://www.agenziaentrate.gov.it/portale/ristrutturazioni-edilizie-le-agevolazioni-fiscali" },
      { t: "Legge 30 dicembre 2024 n. 207 (bilancio 2025), art. 1 commi 54-55", url: N("stato:legge:2024-12-30;207") },
      { t: "D.Lgs. 81/2008, art. 99 (notifica preliminare)", url: N("stato:decreto.legislativo:2008-04-09;81~art99") },
    ],
    servizi: ["bonus-edilizi"],
    progetti: ["direzione-cantiere-post-sisma-emilia-2012"],
    img: "progetti/direzione-cantiere/foto-19",
    pubblicata: OGGI,
    aggiornata: OGGI,
    volatile: "Le aliquote cambiano con ogni legge di bilancio. Questa guida è aggiornata al 27 ottobre 2026: la Legge di Bilancio 2027 è in preparazione e va ricontrollata dopo l’approvazione.",
  },

  // ───────────────────────────── Eventi ─────────────────────────────
  {
    slug: "sicurezza-eventi-manifestazioni",
    domanda: "Cosa serve per organizzare un evento o una sagra in sicurezza?",
    breve: "Sicurezza di eventi e sagre",
    seoTitle: "Eventi e sagre: permessi e piano di sicurezza | Arch. Casari",
    description: "SCIA o licenza, relazione tecnica, commissione di vigilanza, piano di emergenza e soccorso sanitario: cosa serve per un evento, un concerto o una sagra a Mirandola e in provincia di Modena.",
    categoria: "Eventi e pubblico spettacolo",
    inBreve: "Dipende da quante persone attendi e dal tipo di evento. Per gli spettacoli fino a **200 partecipanti** che finiscono entro le 24 basta una **SCIA** al Comune (art. 68 del TULPS). Dal 2025 gli spettacoli dal vivo fino a **2.000 partecipanti** tra le 8 e l’1 possono partire con la SCIA e la **relazione tecnica** di un professionista iscritto all’albo (art. 7 del DL 201/2024). Negli altri casi serve la verifica della **commissione di vigilanza**, che a Mirandola è comunale. Il piano di emergenza serve per qualsiasi manifestazione.",
    punti: [
      "Fino a 200 partecipanti ed entro le 24: SCIA al SUAP.",
      "Spettacoli dal vivo fino a 2.000 partecipanti tra le 8 e l’1: SCIA con relazione tecnica; il Comune controlla entro 60 giorni.",
      "A Mirandola la commissione di vigilanza sui locali di pubblico spettacolo è del Comune; oltre le soglie maggiori è competente la Prefettura.",
      "Il soccorso sanitario va registrato sul portale 118ER da 15 a 45 giorni prima, secondo il livello di rischio.",
      "Musica oltre i limiti: deroga acustica da chiedere almeno 45 giorni prima.",
    ],
    sezioni: [
      {
        h2: "Quale autorizzazione serve",
        table: {
          head: ["Caso", "Cosa serve"],
          rows: [
            ["Spettacolo fino a 200 partecipanti che finisce entro le 24 del giorno di inizio", "SCIA al SUAP del Comune (art. 68 TULPS)"],
            ["Spettacolo dal vivo fino a 2.000 partecipanti, tra le 8 e l’1", "SCIA con relazione tecnica di un professionista iscritto all’albo (art. 7 DL 201/2024)"],
            ["Locale o area con capienza fino a 200 persone", "Relazione tecnica al posto del parere della commissione (art. 141 del Regolamento TULPS)"],
            ["Eventi oltre queste soglie o in luoghi esclusi", "Licenza e verifica della commissione di vigilanza"],
            ["Cinema e teatri oltre 1.300 spettatori, altri locali oltre 5.000", "Commissione provinciale presso la Prefettura"],
          ],
        },
      },
      {
        h2: "Il piano di sicurezza: safety e security",
        paras: [
          "Dopo i fatti di piazza San Carlo a Torino, la direttiva del Ministero dell’Interno del 18 luglio 2018 ha fissato i modelli per la sicurezza delle manifestazioni. Il piano descrive la capienza dell’area, le vie di esodo e i varchi, il piano di emergenza ed evacuazione, i presidi antincendio secondo la regola tecnica del DM 19/8/1996, l’idoneità di palchi e strutture e l’organizzazione degli addetti.",
          "Per le manifestazioni pubbliche va dato anche il preavviso al Questore, almeno tre giorni prima.",
        ],
      },
      {
        h2: "Il soccorso sanitario: il portale 118ER",
        paras: [
          "In Emilia-Romagna gli eventi vanno registrati sul portale **118ER Eventi programmati** (delibera regionale 609/2015): almeno 15 giorni prima se il rischio è basso, 30 giorni prima con un piano di soccorso se è moderato o elevato, 45 giorni prima con autorizzazione esplicita se è molto elevato.",
        ],
      },
      {
        h2: "Musica e rumore",
        paras: [
          "Concerti e serate con musica devono rispettare i limiti di rumore fissati dal Comune. Se l’evento li rispetta basta una comunicazione al SUAP; altrimenti serve una deroga, da chiedere almeno 45 giorni prima con la valutazione di un tecnico competente in acustica. Vedi la guida sull’[impatto acustico](/guide/impatto-acustico-quando-serve/).",
        ],
      },
      {
        h2: "Gli eventi seguiti dallo studio",
        paras: [
          "Lo studio ha preparato la documentazione tecnica e di sicurezza per manifestazioni molto diverse: [Supercar Napoli 2024](/progetti/supercar-napoli-2024-piazza-del-plebiscito/) in piazza del Plebiscito, con l’esposizione di 100-120 auto; il [Villaggio Fantozzi](/progetti/villaggio-fantozzi-san-felice-sul-panaro/) a San Felice sul Panaro; [Notti Saponate](/progetti/notti-saponate-revival-mirandola/) a Mirandola; e lo studio acustico degli spettacoli al [Palasport di Mirandola](/progetti/studio-acustico-palasport-mirandola/).",
        ],
      },
    ],
    faq: [
      { q: "Una sagra senza spettacoli ha bisogno della commissione di vigilanza?", a: "Di norma no: la commissione riguarda i luoghi di pubblico spettacolo. Restano le autorizzazioni del Comune, il piano di emergenza e il soccorso sanitario; se ci sono palchi, musica o strutture per il pubblico servono le verifiche previste." },
      { q: "Con quanto anticipo va preparata la documentazione?", a: "Il portale 118ER richiede da 15 a 45 giorni a seconda del rischio e la deroga acustica almeno 45 giorni. Per eventi medi e grandi conviene coinvolgere il tecnico almeno due mesi prima." },
      { q: "Chi può firmare la relazione tecnica per un evento?", a: "Un professionista iscritto all’albo: ingegnere, architetto, geometra o perito industriale, che attesta la rispondenza del luogo e degli allestimenti alle regole tecniche." },
    ],
    fonti: [
      { t: "DL 27 dicembre 2024 n. 201, art. 7 (spettacoli fino a 2.000 partecipanti)", url: N("stato:decreto.legge:2024-12-27;201~art7") },
      { t: "Testo unico delle leggi di pubblica sicurezza (R.D. 773/1931), artt. 68, 69 e 80", url: N("stato:regio.decreto:1931-06-18;773") },
      { t: "Comune di Mirandola, Commercio e attività produttive (commissione comunale di vigilanza)", url: "https://www.comune.mirandola.mo.it/amministrazione/aree-amministrative/commercio-attivita-produttive" },
      { t: "118ER, portale Eventi programmati", url: "https://www.118er.it/eventiprogrammati/" },
    ],
    servizi: ["manifestazioni-di-pubblico-spettacolo", "acustica"],
    progetti: ["supercar-napoli-2024-piazza-del-plebiscito", "villaggio-fantozzi-san-felice-sul-panaro", "notti-saponate-revival-mirandola"],
    img: "video/supercar-napoli",
    pubblicata: OGGI,
    aggiornata: OGGI,
    volatile: "Soglie, moduli e tempi possono variare per regolamento comunale: verifica sempre con il SUAP del Comune. Guida aggiornata al 27 ottobre 2026.",
  },
];

export const guida = (slug: string) => guide.find((g) => g.slug === slug);
export const guidePerServizio = (slug: string) => guide.filter((g) => g.servizi.includes(slug));
