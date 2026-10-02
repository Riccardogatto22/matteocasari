# Genera scripts/media-sources.json: id immagine -> file originale (in .media-cache/) + testo alternativo.
# Fonte unica: matteocasariarchitetto.weebly.com (crawl in scripts/source/pages.json).
# Le gallerie di progetto prendono le immagini nell'ordine in cui le pubblica il sito originale.
import json, os

P = json.load(open(os.path.join(os.path.dirname(__file__), "source/pages.json")))


def sections(page):
    out, cur = [], ["(top)", []]
    for b in P[page]["blocks"]:
        if b["t"] == "h":
            out.append(cur)
            cur = [b["text"], []]
        elif b["t"] == "img":
            cur[1].append(os.path.basename(b["src"]))
        elif b["t"] == "gallery":
            cur[1] += [os.path.basename(x) for x in b["imgs"]]
    out.append(cur)
    return out


def sec(page, startswith):
    for h, imgs in sections(page):
        if h.lower().startswith(startswith.lower()):
            return imgs
    raise SystemExit(f"sezione non trovata: {page} / {startswith}")


used, items = set(), []


def add(id_, file, alt, og=False):
    if file in used:
        return
    used.add(file)
    items.append({"id": id_, "file": file, "alt": alt, **({"og": True} if og else {})})


def series(prefix, files, alt, og_first=True, start=1):
    n = start
    for f in files:
        if f in used:
            continue
        add(f"{prefix}-{n:02d}", f, alt(n) if callable(alt) else f"{alt} – foto {n}", og=og_first and n == start)
        n += 1


# --- Identità e home ---------------------------------------------------------
add("brand/since-2005", "since-2005_orig.png", "Matteo Casari Architetto, attivo dal 2005")
add("brand/bandiera", "bandiera-italiana-italia_orig.jpg", "Bandiera italiana: studio di architettura italiano, a Mirandola (MO)")
add("home/architettura", "1520324753.jpeg", "Architettura contemporanea con facciata curva in pannelli chiari contro il cielo, immagine di apertura dello studio", og=True)
add("home/progetto-su-carta", "_1417356786_orig.png", "Mano che indica una pianta architettonica con compasso e matita: lo studio al lavoro su un progetto", og=True)
add("home/mappa-servizi", "immagine-2025-07-09-080900_orig.jpg", "Mappa dei servizi dello studio: pratiche, progettazione, perizie, sicurezza, acustica, modellazione 3D e detrazioni fiscali")
add("home/processo", "immagine-2025-07-09-080025_orig.jpg", "Processo di gestione del progetto in quattro fasi: studi preliminari, progettazione integrale, direzione dei lavori, completamento")

# --- Chi sono -----------------------------------------------------------------
add("chi-sono/ritratto", "foto-matteo-casari-copia_orig.jpg", "Ritratto dell'architetto Matteo Casari, Mirandola", og=True)
add("chi-sono/ordine-architetti", "immagine-2025-04-19-101013_orig.jpg", "Logo dell'Ordine degli Architetti PPC della Provincia di Modena, di cui Matteo Casari è consigliere")
add("chi-sono/ritratto-studio", "_2947458_orig.jpg", "Matteo Casari, architetto, nei primi anni di attività dello studio")
for f, alt in zip(sec("chi-sono.html", "Chi sono"), [None, "Tavola di sintesi dei concorsi di architettura dello studio Matteo Casari", "Tavola di sintesi dei progetti di nuova costruzione dello studio", "Tavola di sintesi dei restauri: Villa Molza e altri interventi su edifici storici", "Tavola di sintesi dei piani urbanistici e delle lottizzazioni progettate"]):
    if alt:
        add(f"chi-sono/tavola-{len([i for i in items if i['id'].startswith('chi-sono/tavola')]) + 1}", f, alt)

# --- Servizi ------------------------------------------------------------------
add("progettazione/progetti-edili", "napkin-3_orig.jpg", "Infografica dei progetti edili seguiti dallo studio: dalla costruzione di edifici alla progettazione d'interni")
add("progettazione/gru-cantiere", "5179845-0935-edili_orig.jpg", "Gru e strutture in costruzione osservate da un tecnico con casco: progettazione e direzione lavori")
add("progettazione/cantiere-tramonto", "94_orig.jpg", "Cantiere edile al tramonto con gru e struttura in costruzione", og=True)
add("progettazione/tecnici-cantiere", "c9a33a5f743d21dd1c8ad64a11b7ea_orig.jpg", "Tecnici con gilet e casco in cantiere durante un sopralluogo")
add("progettazione/sopralluogo", "img-concorso-buone-pratiche-cantieri-2019_orig.jpg", "Direttore lavori e tecnici in cantiere indicano la struttura in costruzione")
add("progettazione/schizzo", "page-layouts-2808896_orig.jpeg", "Architetto che disegna uno schizzo di progetto alla scrivania vicino alla finestra")
add("progettazione/collaudo", "unnamed_orig.jpg", "Tavole di progetto arrotolate su un tavolo: documentazione per il collaudo")

add("interni/sala-da-pranzo", "page-layouts-4078890_orig.jpg", "Architettura d'interni: zona pranzo con tavolo in legno, sedie di design e luce naturale", og=True)
for f, alt in zip(sec("architettura-dinterni.html", "Architettura d"), ["Soggiorno mansardato con travi in legno a vista, divano chiaro e cucina aperta", "Living luminoso sotto il tetto in legno con grandi vetrate, divano e zona pranzo"]):
    add(f"interni/living-{len([i for i in items if i['id'].startswith('interni/living')]) + 1}", f, alt)

add("rendering/evoluzione", "napkin-6_orig.jpg", "Infografica sull'evoluzione dei servizi di rendering architettonico in sei punti", og=True)

add("bonus/sismabonus", "immagine-2025-07-09-131224_orig.jpg", "Detrazioni Sismabonus per tipologia di intervento: rinforzo strutturale e ristrutturazione di condominio e abitazione", og=True)
add("bonus/tabella-detrazioni", "poster-manuale-condominio-page-0001_orig.jpg", "Tabella ENEA delle detrazioni fiscali per i condomini: aliquote dal 36% al 90% per tipo di intervento")
add("bonus/rischio-sismico", "immagine-2025-07-09-130254_orig.jpg", "Classificazione del rischio sismico delle costruzioni: dalla classe A+ alla classe G")

add("acustica/spettro-rumore", "napkin-7_orig.jpg", "Spettro di valutazione del rumore: studio previsionale, impatto acustico, rischio rumore e vibrazioni", og=True)
add("acustica/attestato", "_4932877_orig.jpg", "Attestato della Provincia di Modena: riconoscimento di tecnico competente in acustica ambientale di Matteo Casari")
add("acustica/fonometro", "1-1_orig.jpg", "Fonometro su treppiede a bordo piscina durante un collaudo acustico in opera")
add("acustica/isolamento", "991964_orig.jpg", "Cuffie antirumore attorno a una casetta: isolamento acustico degli edifici")

add("energia/casi-ape", "napkin-9_orig.jpg", "Casi di obbligo dell'Attestato di Prestazione Energetica (APE): vendita, affitto, nuove costruzioni, ristrutturazioni")
add("energia/ape-emilia-romagna", "5642321_orig.jpg", "Esempio di attestato di certificazione energetica della Regione Emilia-Romagna con classe energetica F")
add("energia/classi", "9329147_orig.jpg", "Frecce colorate delle classi energetiche degli edifici dalla A alla G", og=True)

add("giardini/percorso", "28-giardini-incubo-blog02_orig.jpg", "Giardino progettato con percorso curvo in legno, prato e aiuole in pietra", og=True)
add("giardini/pensile", "giardino-pensile-10_orig.jpg", "Giardino pensile con prato, alberi, piante e tavolo in legno visto dall'alto")
add("giardini/attestato", "attestato-e-pv15-casari-matteo-75344_orig.jpg", "Attestato di frequenza di Matteo Casari al corso Progettazione di aree ed edifici verdi")
add("giardini/giardino-moderno", "f2991694-fd0a-42e5-8243-210e8dd472eb_orig.jpg", "Giardino moderno con fioriere in cemento, ghiaia e pergola")

add("sicurezza/ruolo-studio", "napkin-10_orig.jpg", "Infografica sulla sicurezza nei cantieri: piani di sicurezza, coordinamento, controlli periodici e documentazione", og=True)
add("sicurezza/attestato", "_5829715_orig.jpg", "Attestato di frequenza di Matteo Casari al corso di coordinatore per la sicurezza in fase di progettazione ed esecuzione")
add("sicurezza/casco", "1337138_orig.jpg", "Casco giallo da cantiere, metro e tavole di progetto: sicurezza nei cantieri")
add("sicurezza/banner", "slide-sicurezza-cantieri_orig.jpeg", "Casco da cantiere con cuffie e occhiali di protezione: coordinamento della sicurezza nei cantieri edili")

add("valutazioni/edifici", "3339509_orig.jpg", "Edifici residenziali moderni illuminati al crepuscolo: stima del valore di mercato degli immobili", og=True)
add("valutazioni/standard", "immagine-2025-07-09-122902_orig.jpg", "Percorso verso valutazioni immobiliari standardizzate: standard internazionali, conformità ABI, certificazione ISO")
add("valutazioni/stima", "9911893_orig.jpg", "Casa, calcolatrice e grafico in crescita: perizie e valutazioni immobiliari")
add("valutazioni/conformita", "immagine-2025-07-09-130453_orig.jpg", "Infografica sulla conformità edilizia e urbanistica: responsabilità del venditore, dichiarazione del tecnico, obbligatorietà regionale")

add("eventi/piano-sicurezza", "napkin-12_orig.jpg", "Piano di sicurezza per eventi pubblici: misure di prevenzione, valutazione dei rischi, organizzazione e procedure di emergenza", og=True)
add("eventi/normative", "napkin-13_orig.jpg", "Evoluzione delle normative sulla sicurezza degli eventi pubblici dal 2017 al 2022")
add("eventi/misure", "napkin-14_orig.jpg", "Misure di sicurezza per eventi: sicurezza fisica, personale, segnaletica, comunicazione, gestione dell'affollamento, antincendio")
add("eventi/piazza-concerto", "occupazione-suolo-pubblico-per-l-organizzazione-di-eventi-e-manifestazioni-temporanee-imagefull_orig.png", "Concerto serale in una piazza storica gremita di pubblico: manifestazione temporanea su suolo pubblico")
add("eventi/concerto-200", "da-usare-nel-sito-jpg_orig.jpg", "Pubblico seduto sul prato davanti al palco illuminato: manifestazione di pubblico spettacolo fino a 200 persone")

# --- Sistemi costruttivi ------------------------------------------------------
lsf = sec("sistemi-costruttivi.html", "Progettare in Light")
lsf_alt = ["Struttura in Light Steel Frame: telaio in acciaio zincato di un edificio in costruzione", "Light Steel Frame, struttura in acciaio zincato a freddo per l'edilizia leggera", "Cos'è il Light Steel Frame: definizione e dati tecnici del sistema", "Stratigrafia della parete in Light Steel Frame", "Perché scegliere l'LSF: velocità, leggerezza, precisione, sismica, efficienza, sostenibilità", "Come si realizza un edificio in LSF: le cinque fasi di cantiere", "LSF a confronto con la muratura tradizionale", "Valuta l'LSF per il tuo prossimo progetto"]
for i, (f, a) in enumerate(zip(lsf, lsf_alt)):
    add(f"sistemi/lsf-{i + 1:02d}", f, a, og=i == 0)
iso = sec("sistemi-costruttivi.html", "Progettare in ISOTEX")
iso_alt = ["Blocchi cassero Isotex in legno cemento posati in cantiere con armature", "Isotex, blocchi cassero in legno cemento per pareti portanti gettate in opera", "Cos'è il sistema Isotex: definizione e dati tecnici", "Come lavora il blocco cassero Isotex", "Perché scegliere Isotex: sismica, fuoco, termica, acustica, cantiere, materiali", "Come si realizza una parete Isotex: le cinque fasi", "Isotex a confronto con il sistema a travi e pilastri", "Valuta il sistema Isotex per il tuo progetto"]
for i, (f, a) in enumerate(zip(iso, iso_alt)):
    add(f"sistemi/isotex-{i + 1:02d}", f, a, og=i == 0)

# --- Progetti -----------------------------------------------------------------
G = "progetti.html"
add("progetti/cippo-tre-martiri/prima-dopo", sec(G, 'Il Restauro del "Cippo')[0], "Cippo Tre Martiri a Cavezzo: confronto prima e dopo il restauro con la policromia in rosso RAL 3003 e 3000", og=True)
series("progetti/cimitero-san-possidonio/foto", sec(G, "Riqualificazione e Valorizzazione del Cimitero"),
       lambda n: "Cimitero di San Possidonio: nuova copertura in lamiera grecata coibentata e lucernari" if n <= 16 else "Cimitero di San Possidonio: nuovi cinerari in muratura durante i lavori")
series("progetti/rotonda-mirandola/render", sec(G, "Studio per una rotonda"), "Studio per una rotonda a Mirandola: render della sistemazione a verde con scritta MIRANDOLA")
series("progetti/villette-bassa-modenese/render", sec(G, "Studi di villette"), "Studio di villetta unifamiliare nella bassa modenese, render di progetto")
add("progetti/impatto-acustico-calderara/rilievo", sec(G, "Rilevazione Puntuale")[0], "Fonometro su treppiede durante la rilevazione dell'impatto acustico degli aeromobili a Calderara di Reno", og=True)
series("progetti/uffici-medolla/render", sec(G, "studio per degli uffici a Medolla"), "Studio per uffici a Medolla (MO): render dell'edificio vetrato in contesto invernale")
series("progetti/hotel-non-vedenti/render", sec(G, "Studio per un hotel per non vedenti"), "Studio per un hotel per non vedenti a San Felice sul Panaro: render del progetto")
kakao = sec(G, "L'intervento prevede la sostituzione")
series("progetti/dehor-kakao/esistente", kakao[:18], "Chiosco Kakao a San Felice sul Panaro: lo stato del locale e del giardino prima del nuovo dehor")
series("progetti/dehor-kakao/cantiere", kakao[18:], lambda n: ["Vista dall'alto della Rocca Estense e dell'area del chiosco Kakao", "Il lotto del chiosco Kakao accanto alla Rocca Estense di San Felice sul Panaro", "Render degli interni del nuovo dehor in acciaio e vetro", "Tavola di progetto del dehor: piante, prospetti e viste", "Elaborati grafici della variante in corso d'opera del dehor"][n - 1] if n <= 5 else "Dehor del chiosco Kakao: fasi di cantiere, dalla fondazione alla struttura in acciaio e vetro")
series("progetti/notti-saponate/foto", sec(G, "Piano di sicurezza per manifestazione"), "Notti Saponate Revival in piazza Marconi a Mirandola: allestimento dell'area dell'evento")
series("progetti/muro-via-smerieri/render", sec(G, "rendering."), "Muro di cinta in via Smerieri a Mirandola: render del ripristino")
series("progetti/villetta-classe-a-medolla/render", sec(G, "PROGETTO PER LA REALIZZAZIONE DI VILLETTA"), "Villetta singola in classe energetica A a Medolla: render con piscina")
series("progetti/obiettivo-zero/foto", sec(G, "Manifestazione di pubblico spettacolo:"), "Obiettivo Zero 2025 a Mirandola: mezzi di soccorso e forze dell'ordine in piazza durante la manifestazione")
series("progetti/feste-mirandola-2018/foto", sec(G, "Progettazione di 3 feste"), "Feste estive a Mirandola 2018: Festa del Cactus, Pastasciutta Antifascista e Cividale al Pettine")
series("progetti/fluo-moon-run/foto", sec(G, "Fluo Moon Run"), "Fluo Moon Run a San Felice sul Panaro, 21 luglio 2018")
series("progetti/fiera-di-medolla/foto", sec(G, "FIERA DI MEDOLLA"), "Fiera di Medolla 2018: area spettacoli e ristoro in piazza")
series("progetti/pattaya-camposanto/foto", sec(G, "2018. Misurazioni"), "Misurazioni fonometriche al Pattaya ristorante piscina di Camposanto (MO)")
add("progetti/zelig-palasport/fonometro", sec(G, "Spettacoli: Zelig")[0], "Fonometro nel Palasport di Mirandola per lo studio acustico degli spettacoli Zelig vs Colorado", og=True)
series("progetti/direzione-cantiere/foto", sec(G, "Collaborazione in qualità di DIRETTORE"), "Direzione di cantiere per un'impresa edile della bassa modenese, ricostruzione post-sisma Emilia 2012")
series("progetti/tim-academy-bologna/render", sec(G, "TIM ACADEMY - BOLOGNA"), "TIM Academy Bologna: render degli spazi formativi")
series("progetti/tim-academy-ancona/render", sec(G, "TIM ACADEMY - ANCONA"), "TIM Academy Ancona: render degli spazi formativi")
series("progetti/villetta-x-lam-mirandola/foto", sec(G, "costruzione di una villetta"), "Villetta unifamiliare in X-LAM: fasi di cantiere, dalla platea al riscaldamento a pavimento")
add("progetti/centro-servizi-san-felice/render", sec(G, "piano particolareggiato per la realizzazione")[0], "Piano particolareggiato per un centro servizi a San Felice sul Panaro: vista a volo d'uccello", og=True)
add("progetti/piano-canaletto/render", sec(G, "piano particolareggiato “canaletto”")[0], "Piano particolareggiato Canaletto a Finale Emilia: vista a volo d'uccello degli edifici", og=True)
series("progetti/villa-molza/foto", sec(G, "restauro di villa molza"), lambda n: ["Facciata cinquecentesca di Villa Molza a Gorghetto di Bomporto", "Villa Molza: render del progetto di restauro", "Villa Molza: render dell'edificio restaurato"][n - 1])
series("progetti/palazzina-via-tassi/render", sec(G, "progetto per la costruzione di una palazzina di 11"), "Palazzina di 11 alloggi in via Tassi a San Felice sul Panaro: render")
add("progetti/palazzina-concordia/render", sec(G, "palazzina 14 alloggi")[0], "Palazzina di 14 alloggi in stile tradizionale a Concordia sulla Secchia", og=True)
series("progetti/concorso-piazza-brunelleschi/tavola", sec(G, "concorso d'idee per la riqualificazione di piazza"), "Concorso d'idee per piazza Brunelleschi a Firenze: tavole e viste di progetto")
series("progetti/concorso-calderara/render", sec(G, "concorso d'idee per ampliamento"), "Concorso d'idee per l'ampliamento del municipio di Calderara di Reno: render")
series("progetti/concorso-villa-della-regina/render", sec(G, "concorso d'idee \"villa della regina"), "Concorso per la nuova manica accoglienza di Villa della Regina a Torino: render")
add("progetti/chiosco-dolce-vita/render", sec(G, "chiosco dolce vita")[0], "Chiosco Dolce Vita in piazza del Mercato a San Felice sul Panaro: render della veranda", og=True)

# --- Video (anteprime dei video YouTube pubblicati sul sito) -------------------
for vid, id_, alt in [
    ("GKccRABQXpY", "video/cinevalley", "CineValley – Il Villaggio del Cinema a San Felice sul Panaro, ottobre 2024"),
    ("Q-Qa_T2o4cM", "video/villaggio-fantozzi", "Villaggio Fantozzi a San Felice sul Panaro, 1 ottobre 2023"),
    ("x0VnuzdunCw", "video/supercar-napoli", "I° Supercar Napoli 2024 in piazza del Plebiscito"),
    ("ki5fMh2q0UI", "video/muro-via-smerieri", "Video del progetto del muro di cinta in via Smerieri a Mirandola"),
    ("zO_IKqQs_7E", "video/rendering-1", "Video rendering architettonico dei collaboratori dello studio"),
    ("JMqm1wwRbgs", "video/rendering-2", "Video rendering architettonico di interni"),
    ("IOzSuFwu6U8", "video/rendering-3", "Video rendering architettonico di un progetto residenziale"),
]:
    add(id_, f"yt-{vid}.jpg", alt, og=True)

# --- Blog ---------------------------------------------------------------------
add("blog/premio-calvino", "immagine-2026-08-03-155744_orig.jpg", "Skypass di Matteo Casari al Premio Italo Calvino, XXXIX edizione", og=True)
add("blog/appunti-sanfeliciani", "pagine-da-gennaio-26-1_orig.jpg", "Intervista a Matteo Casari su Skypass pubblicata su Appunti Sanfeliciani", og=True)
add("blog/sulpanaro", "whatsapp-image-2025-11-28-at-12-09-58_orig.jpeg", "Intervista a Matteo Casari su Skypass pubblicata da SulPanaro.com", og=True)
add("blog/skypass", "immagine-2025-11-08-113511_orig.jpg", "Copertina di Skypass, il primo romanzo di Matteo Casari", og=True)

json.dump(items, open(os.path.join(os.path.dirname(__file__), "media-sources.json"), "w"), ensure_ascii=False, indent=1)
print(len(items), "immagini;", sum(1 for i in items if i.get("og")), "con anteprima social")
