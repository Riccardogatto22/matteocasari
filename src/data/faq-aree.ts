// Domande frequenti per area (pagina /domande-frequenti/): domande reali delle persone (Google "Le persone hanno chiesto anche",
// ricerche correlate, forum) con risposte basate sui dati dello studio e su fonti ufficiali. Stesso testo del file Excel per Matteo.
// Dati che cambiano spesso (bonus, APE, eventi): ricontrollare a ogni aggiornamento.
export const faqAree: { area: string; pagina: string; items: { q: string; a: string }[] }[] = [
 {
  "area": "Lo studio e i costi",
  "pagina": "/chi-sono/",
  "items": [
   {
    "q": "Quanto costa un architetto a Mirandola?",
    "a": "Per gli architetti non esistono più tariffe minime: il compenso si concorda e dipende dal tipo di intervento, dalla superficie, dalle pratiche necessarie e dalla presenza della direzione lavori. Prima dell'incarico lo studio consegna un preventivo scritto, come prevede la legge (art. 9 del DL 1/2012). Per stimarlo servono un sopralluogo o almeno le planimetrie dell'immobile."
   },
   {
    "q": "Per ristrutturare casa è meglio un architetto o un geometra?",
    "a": "Per molte pratiche edilizie sono abilitati entrambi. Il geometra però può progettare solo costruzioni civili di modesta entità, mentre gli interventi su edifici vincolati o di valore storico e artistico spettano all'architetto. L'Arch. Casari ha entrambe le formazioni: il diploma tecnico all'I.T.G. Guarini di Modena e la laurea in Architettura a Firenze."
   },
   {
    "q": "Lo studio Matteo Casari di Mirandola è lo stesso di \"Matteo Casari Architetti\" di Bergamo?",
    "a": "No, sono due studi diversi con un nome simile. Lo studio dell'Arch. Matteo Casari ha sede a Mirandola (MO), in Via La Marchesa 25, e lavora nella bassa modenese e in provincia di Modena."
   },
   {
    "q": "In quali comuni lavora lo studio?",
    "a": "A Mirandola e nei comuni vicini della bassa modenese: San Felice sul Panaro, Medolla, Cavezzo, San Possidonio, Concordia sulla Secchia, Finale Emilia, Camposanto e San Prospero, oltre al resto della provincia di Modena. Tra gli incarichi ci sono anche lavori a Bologna, Firenze, Torino, Ancona e Napoli."
   },
   {
    "q": "Come si svolge il primo incontro con lo studio?",
    "a": "Si parte da una telefonata o dal modulo di contatto. Lo studio fissa un sopralluogo o un incontro, controlla i documenti dell'immobile (titoli edilizi e planimetrie catastali) e poi propone un preventivo scritto con le fasi del lavoro."
   }
  ]
 },
 {
  "area": "Pratiche edilizie e sanatorie",
  "pagina": "/progettazione-direzione-lavori-e-collaudo/",
  "items": [
   {
    "q": "Che differenza c'è tra CILA, SCIA e permesso di costruire?",
    "a": "Dipende dal lavoro da fare. La CILA basta per la manutenzione straordinaria che non tocca le strutture, per esempio spostare tramezzi o rifare gli impianti. La SCIA serve per interventi più importanti, come quelli sulle parti strutturali. Il permesso di costruire è richiesto per le nuove costruzioni e per le trasformazioni più pesanti. In Emilia-Romagna valgono la LR 15/2013 e il DPR 380/2001: il titolo giusto si verifica caso per caso."
   },
   {
    "q": "Quanto tempo serve per una pratica edilizia?",
    "a": "CILA e SCIA, se complete, permettono di iniziare i lavori in tempi brevi dalla presentazione allo sportello unico del Comune. Il permesso di costruire richiede un'istruttoria e tempi più lunghi. A questi tempi vanno aggiunti quelli del rilievo e del progetto."
   },
   {
    "q": "La mia casa non corrisponde al progetto approvato: si può sanare?",
    "a": "Spesso sì. Il decreto Salva Casa (DL 69/2024, legge 105/2024) ha separato la sanatoria delle difformità parziali, con una procedura semplificata, da quella degli abusi totali, che richiede ancora la doppia conformità. Ha anche ampliato le tolleranze per le piccole differenze di misura. L'Emilia-Romagna lo ha recepito con la LR 5/2025. Il primo passo è verificare lo stato legittimo dell'immobile, confrontando i titoli edilizi con lo stato di fatto."
   },
   {
    "q": "Si può vendere una casa con difformità edilizie?",
    "a": "Secondo le Sezioni Unite della Cassazione (sentenza 8230/2019) l'atto di vendita è valido se indica il titolo edilizio reale, anche in presenza di difformità parziali. La conformità catastale resta però obbligatoria e le difformità possono creare problemi con la banca o con l'acquirente. Conviene verificarle prima di firmare il preliminare."
   },
   {
    "q": "Come si ottiene l'agibilità in Emilia-Romagna?",
    "a": "In Emilia-Romagna si presenta la SCEA (segnalazione certificata di conformità edilizia e di agibilità) entro 15 giorni dalla comunicazione di fine lavori, come prevede l'art. 23 della LR 15/2013. Il ritardo comporta una sanzione. Lo studio la prepara insieme alla documentazione di fine lavori e alle certificazioni richieste."
   }
  ]
 },
 {
  "area": "Sisma Bonus e bonus edilizi",
  "pagina": "/bonus-edilizi/",
  "items": [
   {
    "q": "Quanto si detrae nel 2026 per ristrutturare casa?",
    "a": "Per le spese pagate nel 2026 la detrazione è del 50% se l'immobile è l'abitazione principale del proprietario o del titolare di un diritto reale, e del 36% negli altri casi. Il limite è di 96.000 euro per unità immobiliare e la detrazione si recupera in 10 rate annuali (fonte: Agenzia delle Entrate, guida aggiornata a febbraio 2026)."
   },
   {
    "q": "Il Sisma Bonus esiste ancora nel 2026?",
    "a": "Sì, ma con le stesse aliquote del bonus ristrutturazioni: 50% per l'abitazione principale e 36% per gli altri immobili. Le aliquote maggiorate dal 70 all'85%, legate al miglioramento della classe di rischio sismico, non sono più in vigore dal 2025."
   },
   {
    "q": "Si può ancora avere lo sconto in fattura o cedere il credito?",
    "a": "Come regola generale no: sconto in fattura e cessione del credito sono vietati dal DL 11/2023 e dal DL 39/2024. Le deroghe residue riguardano casi particolari, come alcuni enti, alcune aree del sisma 2016 del Centro Italia e lavori già avviati. Per i comuni del sisma Emilia 2012 non risultano deroghe."
   },
   {
    "q": "Cosa cambia per chi fa i lavori nel 2027?",
    "a": "Con le norme in vigore oggi le aliquote scenderebbero al 36% per l'abitazione principale e al 30% per gli altri immobili, ma la Legge di Bilancio 2027 è ancora in discussione. Conta la data del pagamento: chi pianifica lavori a cavallo dell'anno deve tenerne conto."
   },
   {
    "q": "Cosa fa il tecnico per ottenere le detrazioni?",
    "a": "Lo studio verifica se l'intervento e l'immobile possono accedere alla detrazione, progetta i lavori, presenta la pratica edilizia, redige le asseverazioni quando sono richieste e segue la sicurezza del cantiere. Una notifica preliminare mancante, quando è obbligatoria, può far perdere il beneficio."
   },
   {
    "q": "Lo studio segue ancora la ricostruzione post-sisma 2012?",
    "a": "Sì. Dal 2016 Matteo Casari è direttore di cantiere per un'impresa della bassa modenese nei cantieri della ricostruzione dopo il terremoto dell'Emilia del 2012. Dal 2026 la ricostruzione è gestita come \"stato di ricostruzione di rilievo nazionale\", con il Presidente della Regione come commissario: le scadenze vanno verificate di volta in volta."
   }
  ]
 },
 {
  "area": "APE e certificazione energetica",
  "pagina": "/certificazione-energetica/",
  "items": [
   {
    "q": "Quando è obbligatorio l'APE?",
    "a": "Per vendere un immobile, per un nuovo contratto di affitto, per le nuove costruzioni e per le ristrutturazioni importanti. Gli indici di prestazione energetica vanno riportati anche negli annunci di vendita e di affitto."
   },
   {
    "q": "Quanto dura l'APE?",
    "a": "Al massimo 10 anni, a patto che vengano fatti i controlli di efficienza degli impianti. Va rifatto prima della scadenza se un intervento cambia la prestazione energetica, per esempio un cappotto, nuovi serramenti o un nuovo impianto."
   },
   {
    "q": "Chi può redigere l'APE in Emilia-Romagna?",
    "a": "Un certificatore accreditato nel sistema regionale, che registra l'attestato sul portale SACE della Regione. L'Arch. Casari è certificatore energetico dal 2016; l'attestato si redige dopo un sopralluogo dell'immobile."
   },
   {
    "q": "Quanto costa l'APE?",
    "a": "Dipende dal tipo di immobile, dalla superficie, dagli impianti e dalla documentazione disponibile. In Emilia-Romagna il sopralluogo del certificatore è obbligatorio (DGR 1275/2015): un APE fatto online senza visita all'immobile è nullo."
   },
   {
    "q": "Con la direttiva europea \"case green\" cambia l'APE?",
    "a": "La direttiva prevede un nuovo APE con scala da A a G, dove A indica gli edifici a emissioni zero. A ottobre 2026 l'Italia non l'ha ancora recepita: gli APE già rilasciati restano validi."
   }
  ]
 },
 {
  "area": "Acustica",
  "pagina": "/acustica/",
  "items": [
   {
    "q": "Quando è obbligatoria la valutazione di impatto acustico?",
    "a": "La legge quadro sull'inquinamento acustico (L. 447/1995, art. 8) la richiede per l'avvio di attività produttive, sportive, ricreative e commerciali, per circoli e pubblici esercizi con impianti rumorosi e per alcune opere. Il Comune la chiede insieme alla domanda di autorizzazione o alla SCIA dell'attività."
   },
   {
    "q": "Un bar o un ristorante deve fare la valutazione di impatto acustico?",
    "a": "Bar, ristoranti, pizzerie e alberghi sono considerati attività a bassa rumorosità (DPR 227/2011): se rispettano i limiti di zona basta un'autocertificazione. Se però hanno impianti di diffusione sonora o organizzano serate con musica, serve la documentazione redatta da un tecnico competente in acustica."
   },
   {
    "q": "Cosa sono i requisiti acustici passivi di un edificio?",
    "a": "Sono i livelli minimi di isolamento che un edificio deve garantire: rumore dall'esterno attraverso la facciata, tra un'unità e l'altra attraverso pareti e solai, calpestio e rumore degli impianti. Li fissa il DPCM 5/12/1997. Il collaudo acustico li verifica con misure in opera a fine lavori."
   },
   {
    "q": "Chi è il tecnico competente in acustica?",
    "a": "È un professionista iscritto all'elenco nazionale ENTECA (D.Lgs. 42/2017), l'unico che può firmare valutazioni e misure acustiche. L'Arch. Casari è tecnico competente in acustica dal 2008."
   },
   {
    "q": "Il rumore del vicino è insopportabile: cosa si può fare?",
    "a": "Il primo passo è una misura fonometrica, che verifica se il rumore supera i limiti di legge, compreso il criterio differenziale. Con la relazione tecnica si può tentare un accordo, oppure agire in sede civile (art. 844 del Codice civile) o penale (art. 659 del Codice penale). Lo studio può intervenire come consulente tecnico di parte."
   },
   {
    "q": "Un cantiere o un evento rumoroso ha bisogno di una deroga?",
    "a": "Se supera i limiti di rumore, sì: in Emilia-Romagna le attività temporanee come cantieri, concerti e feste chiedono la deroga al Comune secondo la direttiva regionale (DGR 1197/2020), spesso con una relazione acustica."
   }
  ]
 },
 {
  "area": "Sicurezza nei cantieri",
  "pagina": "/sicurezza-nei-cantieri/",
  "items": [
   {
    "q": "Quando è obbligatorio il coordinatore della sicurezza?",
    "a": "Quando nel cantiere lavora più di un'impresa, anche in momenti diversi (art. 90 del D.Lgs. 81/2008). Il committente nomina il coordinatore per la progettazione (CSP) e quello per l'esecuzione (CSE). Per i lavori privati sotto i 100.000 euro e non soggetti a permesso di costruire, il CSE svolge anche il ruolo del CSP."
   },
   {
    "q": "Cos'è la notifica preliminare e quando serve?",
    "a": "È la comunicazione di apertura del cantiere prevista dall'art. 99 del D.Lgs. 81/2008. Serve quando nel cantiere lavorano più imprese, oppure una sola impresa per almeno 200 uomini-giorno. Se è obbligatoria e manca, si rischia anche di perdere le detrazioni fiscali."
   },
   {
    "q": "Che differenza c'è tra PSC e POS?",
    "a": "Il PSC (piano di sicurezza e coordinamento) lo redige il coordinatore e riguarda tutto il cantiere e le interferenze tra le imprese. Il POS (piano operativo di sicurezza) lo redige ogni impresa per le proprie lavorazioni. A fine lavori il coordinatore consegna anche il fascicolo dell'opera."
   },
   {
    "q": "Cosa rischia il committente senza coordinatore?",
    "a": "Il committente è responsabile della nomina: senza coordinatore, quando è obbligatorio, rischia sanzioni e risponde degli eventuali incidenti. Dal 2024 nei cantieri serve anche la patente a crediti per imprese e lavoratori autonomi."
   }
  ]
 },
 {
  "area": "Perizie, valutazioni e CTU",
  "pagina": "/valutazioni-immobiliari/",
  "items": [
   {
    "q": "A cosa serve una perizia di stima di un immobile?",
    "a": "A conoscerne il valore di mercato in modo documentato: per una successione o una divisione tra eredi, una separazione, un mutuo, una compravendita o una causa. Lo studio stima gli immobili secondo gli standard internazionali di valutazione (IVS) e il Codice delle valutazioni immobiliari."
   },
   {
    "q": "Che differenza c'è tra CTU e consulente di parte?",
    "a": "Il CTU (consulente tecnico d'ufficio) è nominato dal giudice e risponde al tribunale, che ne liquida anche il compenso. Il consulente di parte (CTP) è scelto e pagato da una delle parti per difenderne le ragioni tecniche. L'Arch. Casari è iscritto come CTU presso il Tribunale di Modena."
   },
   {
    "q": "Cos'è una perizia giurata?",
    "a": "È una perizia che il tecnico conferma con un giuramento davanti a un funzionario del tribunale o a un notaio. Ha più valore formale di una stima normale e viene richiesta, per esempio, in alcune successioni, divisioni o pratiche con enti pubblici."
   },
   {
    "q": "Perché controllare la conformità urbanistica prima del rogito?",
    "a": "Perché l'immobile deve corrispondere ai titoli edilizi che ne attestano lo stato legittimo e la planimetria catastale deve essere conforme allo stato reale. Scoprire una difformità prima del preliminare permette di sanarla o di rinegoziare. Scoprirla dal notaio può bloccare la vendita o il mutuo."
   },
   {
    "q": "Che differenza c'è con la valutazione gratuita di un'agenzia?",
    "a": "La valutazione d'agenzia è una stima commerciale per mettere in vendita l'immobile. La perizia di un tecnico è un documento firmato, con metodo e confronti di mercato dichiarati, utilizzabile con banche, eredi, giudici e controparti."
   }
  ]
 },
 {
  "area": "Eventi e pubblico spettacolo",
  "pagina": "/manifestazioni-di-pubblico-spettacolo/",
  "items": [
   {
    "q": "Quando serve la commissione di vigilanza per un evento?",
    "a": "Per il pubblico spettacolo vero e proprio, come concerti e spettacoli con palchi o strutture per il pubblico (art. 80 del TULPS), quando non basta la relazione tecnica prevista per gli eventi più piccoli. A Mirandola la commissione di vigilanza è comunale e fa capo all'ufficio Commercio e attività produttive; per i locali più grandi è competente la commissione provinciale della Prefettura. Sagre e feste senza spettacolo spesso possono essere autorizzate direttamente dal Comune."
   },
   {
    "q": "Per un evento con meno di 200 persone cosa serve?",
    "a": "Fino a 200 persone il parere della commissione di vigilanza è sostituito dalla relazione di un tecnico abilitato. Se l'evento si conclude entro le 24 del giorno in cui inizia, basta la SCIA al Comune (art. 68 del TULPS). Dal 2025 anche gli spettacoli dal vivo fino a 2.000 partecipanti, tra le 8 e l'1, possono partire con la SCIA e la relazione tecnica di un professionista iscritto all'albo (art. 7 del DL 201/2024)."
   },
   {
    "q": "Cosa contiene un piano di sicurezza per una manifestazione?",
    "a": "Il calcolo della capienza, le vie di esodo e i varchi, il piano di emergenza ed evacuazione, il piano sanitario, la verifica di palchi e strutture e le misure di safety e security richieste dalla direttiva del Ministero dell'Interno del 2018. Lo studio ha preparato la documentazione di sicurezza, tra gli altri, per Supercar Napoli 2024 in piazza del Plebiscito, Villaggio Fantozzi e Notti Saponate."
   },
   {
    "q": "Con quanto anticipo bisogna preparare la documentazione?",
    "a": "Il prima possibile, perché il Comune e l'eventuale commissione devono esaminarla prima dell'evento. Per manifestazioni grandi conviene coinvolgere il tecnico già quando si sceglie il luogo e si disegna l'allestimento."
   }
  ]
 },
 {
  "area": "Interni, rendering e giardini",
  "pagina": "/architettura-dinterni/",
  "items": [
   {
    "q": "Che differenza c'è tra un architetto e un interior designer?",
    "a": "L'interior designer progetta arredi e finiture. L'architetto può anche firmare la pratica edilizia e dirigere i lavori: serve quando si spostano pareti, si rifanno impianti o si cambia la distribuzione degli spazi. Lo studio segue entrambe le parti con un solo interlocutore."
   },
   {
    "q": "Quanto costa progettare gli interni di una casa?",
    "a": "Dipende dalla superficie, dal numero di ambienti, dagli arredi su misura e dal fatto che servano anche pratiche edilizie e direzione lavori. Lo studio prepara un preventivo scritto dopo il primo sopralluogo."
   },
   {
    "q": "A cosa serve un rendering prima di costruire?",
    "a": "A vedere il progetto finito prima di spendere: scegliere materiali e colori, presentarlo a un condominio o a un acquirente, vendere un immobile ancora sulla carta. I fotoinserimenti servono anche per le pratiche paesaggistiche e per le commissioni per la qualità architettonica, che Matteo conosce dall'interno come componente della CQAP di San Prospero."
   },
   {
    "q": "Serve un permesso per rifare il giardino?",
    "a": "Per piante e prato no. Possono servire titoli edilizi per pergolati, piscine, muri o recinzioni, e un'autorizzazione paesaggistica nelle zone vincolate. Lo studio verifica cosa serve e prepara le pratiche."
   },
   {
    "q": "Qual è il periodo migliore per fare un giardino?",
    "a": "Il progetto si può fare in qualunque stagione. Alberi e arbusti si mettono a dimora di solito in autunno o a fine inverno, per questo conviene progettare con qualche mese di anticipo."
   }
  ]
 },
 {
  "area": "Sistemi costruttivi",
  "pagina": "/sistemi-costruttivi/",
  "items": [
   {
    "q": "Che cos'è il Light Steel Frame?",
    "a": "È un sistema costruttivo con struttura in profili di acciaio zincato formati a freddo, montati a secco e completati da isolanti e lastre. È leggero e veloce da montare in cantiere."
   },
   {
    "q": "Una casa in Light Steel Frame resiste ai terremoti?",
    "a": "La struttura leggera riduce la massa e quindi le forze che il sisma trasmette all'edificio. Come ogni costruzione, va progettata e calcolata secondo le Norme Tecniche per le Costruzioni. Vanno curati con attenzione i ponti termici e l'isolamento acustico."
   },
   {
    "q": "Cos'è il sistema Isotex?",
    "a": "Sono blocchi cassero in legno mineralizzato e cemento, posati a secco e riempiti di calcestruzzo armato, prodotti a Poviglio (RE). Formano pareti portanti monolitiche, antisismiche e già isolate."
   },
   {
    "q": "Light Steel Frame o Isotex: quale scegliere?",
    "a": "Il Light Steel Frame punta su leggerezza e velocità di montaggio. Isotex punta sulla massa della parete, utile per l'inerzia termica e l'acustica. La scelta dipende dal progetto, dal terreno e dal budget: lo studio confronta i due sistemi sul caso specifico."
   }
  ]
 }
];
