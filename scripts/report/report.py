# Report PDF "Il nuovo sito di Matteo Casari Architetto" (4 pagine A4, palette, font e logo del sito).
# Uso: python report.py <cartella_asset> <output.pdf>
#   asset: fonts/*.ttf (Fjalla One, Lato), cover.jpg, logo.png, old-c.jpg, new-c.jpg, metodo-c.jpg
import sys
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor, Color
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Paragraph
from reportlab.lib.styles import ParagraphStyle

A, OUT = sys.argv[1], sys.argv[2]
for name in ["FjallaOne-Regular", "Lato-Regular", "Lato-Bold", "Lato-Black", "Lato-Italic"]:
    pdfmetrics.registerFont(TTFont(name, f"{A}/fonts/{name}.ttf"))
pdfmetrics.registerFontFamily("Lato", normal="Lato-Regular", bold="Lato-Bold", italic="Lato-Italic", boldItalic="Lato-Bold")

# Palette del sito (vecchio sito + colori del logo)
INK, INK2, SUN, BRICK, LEAF = HexColor("#0F0F0F"), HexColor("#1B1B1B"), HexColor("#FFC800"), HexColor("#8D2424"), HexColor("#508D24")
SAND, SANDL, STONE, LINE, WHITE = HexColor("#F0EFEC"), HexColor("#F7F7F5"), HexColor("#666666"), HexColor("#E2E1DD"), HexColor("#FFFFFF")
L_RED, L_YEL, L_GRN, L_BLU = HexColor("#C21C41"), HexColor("#D3D02F"), HexColor("#458C40"), HexColor("#23529C")
LOGO4 = [L_RED, L_YEL, L_GRN, L_BLU]
W, H = A4
M = 44
CW = W - 2 * M
TOTAL = 4
HEAD = "FjallaOne-Regular"


def st(size=9.2, lead=None, font="Lato-Regular", color=INK, **kw):
    return ParagraphStyle("s", fontName=font, fontSize=size, leading=lead or size * 1.45, textColor=color, **kw)


SMALL = st(8.2, 11.6, color=STONE)


def para(c, text, style, x, y, w):
    """Paragrafo con il bordo superiore a y; ritorna la y del bordo inferiore."""
    text = text.replace("<b>", '<font name="Lato-Bold">').replace("</b>", "</font>")
    p = Paragraph(text, style)
    _, h = p.wrap(w, 1000)
    p.drawOn(c, x, y - h)
    return y - h


def logo_bar(c, x, y, w, h):
    """Barra a quattro colori, come gli angoli del logo."""
    for i, col in enumerate(LOGO4):
        c.setFillColor(col)
        c.rect(x + i * w / 4, y, w / 4 + 0.3, h, stroke=0, fill=1)


def quad(c, x, y, s):
    """Marcatore a quattro quadranti (giallo, verde / blu, rosso) come il logo."""
    h = s / 2
    for (dx, dy, col) in [(0, h, L_YEL), (h, h, L_GRN), (0, 0, L_BLU), (h, 0, L_RED)]:
        c.setFillColor(col)
        c.rect(x + dx, y + dy, h, h, stroke=0, fill=1)


def eyebrow(c, text, x, y, color=BRICK):
    quad(c, x, y - 0.6, 6.4)
    c.setFont("Lato-Bold", 7.2)
    c.setFillColor(color)
    c.drawString(x + 11, y, " ".join(text.upper()))


def h2(c, text, y, accent=None, color=INK, size=24, accent_color=BRICK):
    """Titolo Fjalla One; la parte finale è colorata (come i titoli del sito)."""
    c.setFillColor(color)
    c.setFont(HEAD, size)
    c.drawString(M, y, text)
    if accent:
        x = M + pdfmetrics.stringWidth(text, HEAD, size)
        c.setFillColor(accent_color)
        c.drawString(x, y, accent)
    return y


def footer(c, n):
    logo_bar(c, M, 32, CW, 1.6)
    c.setFont("Lato-Regular", 7)
    c.setFillColor(STONE)
    c.drawString(M, 19, "Matteo Casari Architetto  ·  Report sul nuovo sito  ·  a cura di BD Media")
    c.drawRightString(W - M, 19, f"{n} / {TOTAL}")


def rounded_image(c, path, x, y, w, h, r=8):
    c.saveState()
    p = c.beginPath()
    p.roundRect(x, y, w, h, r)
    c.clipPath(p, stroke=0, fill=0)
    c.drawImage(path, x, y, w, h, preserveAspectRatio=False, mask="auto")
    c.restoreState()


c = canvas.Canvas(OUT, pagesize=A4)
c.setTitle("Il nuovo sito di Matteo Casari Architetto – Report di progetto")
c.setAuthor("BD Media")
c.setSubject("Perché il nuovo sito è migliore del vecchio matteocasariarchitetto.weebly.com: criticità, migliorie, tema e palette")

# ───────────────────────── PAGINA 1 ─────────────────────────
band = 310
c.drawImage(f"{A}/cover.jpg", 0, H - band, W, band, preserveAspectRatio=False)
c.setFillColor(Color(0.06, 0.06, 0.06, alpha=0.8))
c.rect(0, H - band, W, band, stroke=0, fill=1)
logo_bar(c, 0, H - 5, W, 5)
c.setFillColor(WHITE)
c.rect(M, H - 72, 40, 40, stroke=0, fill=1)
c.drawImage(f"{A}/logo.png", M, H - 72, 40, 40, mask="auto")
c.setFont(HEAD, 15)
c.setFillColor(HexColor("#7FC24A"))
c.drawString(M + 50, H - 50, "MATTEO")
c.setFillColor(WHITE)
c.drawString(M + 50 + pdfmetrics.stringWidth("MATTEO ", HEAD, 15), H - 50, "CASARI")
c.setFont("Lato-Bold", 7)
c.setFillColor(HexColor("#CFCFCF"))
c.drawString(M + 50, H - 64, " ".join("ARCHITETTO · MIRANDOLA"))
eyebrow(c, "Report di progetto · ottobre 2026", M, H - 122, SUN)
c.setFont(HEAD, 38)
c.setFillColor(WHITE)
c.drawString(M, H - 166, "Il nuovo sito di")
c.setFillColor(SUN)
c.drawString(M, H - 208, "Matteo Casari Architetto")
para(c, "Perché il nuovo sito è migliore di quello vecchio su Weebly: cosa abbiamo trovato, cosa abbiamo migliorato e come abbiamo costruito tema e palette.",
     st(10.8, 15.5, color=HexColor("#E6E6E6")), M, H - 226, 400)
c.setFont("Lato-Regular", 7.5)
c.setFillColor(HexColor("#BDBDBD"))
c.drawString(M, H - band + 18, "Prima: matteocasariarchitetto.weebly.com  ·  Studio di architettura a Mirandola (MO)")

y = H - band - 38
eyebrow(c, "In breve", M, y)
y -= 14
kpi = [("61", "pagine, contro le 24 di prima: ogni progetto ha la sua"),
       ("503", "immagini originali recuperate, tutte nel contesto giusto"),
       ("182 KB", "il peso della home, contro 1,3 MB del vecchio sito"),
       ("0", "server esterni all’apertura della home (prima erano 8)")]
gap = 10
tw = (CW - 3 * gap) / 4
for i, (num, txt) in enumerate(kpi):
    x = M + i * (tw + gap)
    c.setFillColor(SANDL)
    c.roundRect(x, y - 92, tw, 92, 8, stroke=0, fill=1)
    c.setFillColor(LOGO4[i])
    c.rect(x + 12, y - 12, 18, 3, stroke=0, fill=1)
    c.setFont(HEAD, 25)
    c.setFillColor(INK)
    c.drawString(x + 12, y - 42, num)
    para(c, txt, st(7.8, 10.6), x + 12, y - 50, tw - 22)
y -= 120

eyebrow(c, "Prima e dopo: la home", M, y)
y -= 12
iw = (CW - 14) / 2
ih = iw * 500 / 800
for i, (img, cap) in enumerate([("old-c.jpg", "Prima – il vecchio sito su Weebly"), ("new-c.jpg", "Dopo – il nuovo sito")]):
    x = M + i * (iw + 14)
    rounded_image(c, f"{A}/{img}", x, y - ih, iw, ih)
    c.setFont("Lato-Bold", 7.6)
    c.setFillColor(INK if i else STONE)
    c.drawString(x, y - ih - 13, cap)
y -= ih + 30
para(c, "Abbiamo mantenuto <b>l’identità dello studio</b>: il logo con il toro, la favicon ricavata dal logo, il nero e il giallo del vecchio sito, "
        "il verde e il rosso di “Matteo Casari @rchitetto”, i font originali, tutti i testi e tutte le foto. "
        "Su questa base il sito è diventato <b>più chiaro, veloce e facile da trovare</b>, su computer e smartphone.",
     st(9.5, 14), M, y, CW)
y -= 70
# indice del report
idx = [("02", "Il confronto", "punto per punto, prima e dopo"), ("03", "Tema e palette", "colori, font e struttura"), ("04", "Perché è meglio", "e cosa serve per andare online")]
iw3 = (CW - 2 * 10) / 3
for i, (n, t, d) in enumerate(idx):
    x = M + i * (iw3 + 10)
    c.setStrokeColor(LINE)
    c.setLineWidth(0.6)
    c.roundRect(x, y - 50, iw3, 50, 8, stroke=1, fill=0)
    c.setFillColor(LOGO4[i + 1])
    c.rect(x, y - 50, 3, 50, stroke=0, fill=1)
    c.setFont(HEAD, 20)
    c.setFillColor(INK)
    c.drawString(x + 14, y - 32, n)
    c.setFont("Lato-Bold", 9)
    c.drawString(x + 46, y - 22, t)
    c.setFont("Lato-Regular", 7.8)
    c.setFillColor(STONE)
    c.drawString(x + 46, y - 35, d)
footer(c, 1)
c.showPage()

# ───────────────────────── PAGINA 2 ─────────────────────────
y = H - 70
eyebrow(c, "Il confronto", M, y)
h2(c, "Cosa cambia rispetto al ", y - 30, "vecchio sito")
y -= 54
rows = [
    ("Indirizzo e marchio", "Sottodominio gratuito “.weebly.com”, banner “Powered by Weebly” sempre in basso e icona “W” di Weebly nella scheda del browser.",
     "Sito indipendente, pronto per un dominio dello studio, senza pubblicità di terzi. Favicon ricavata dal logo con il toro."),
    ("Velocità", "Home da 1,3 MB e 86 richieste, caricate da 8 server diversi (Weebly, Google Analytics, YouTube, un contatore di visite).",
     "Home da 182 KB e 7 richieste, tutto dal sito stesso: si apre subito anche con la rete del cellulare."),
    ("Progetti", "Un’unica pagina lunghissima con 101 immagini e 41 titoli: difficile da consultare e impossibile da far trovare progetto per progetto.",
     "33 progetti, ognuno con la sua pagina, una scheda (luogo, anno, tipologia), una galleria a tutto schermo e i filtri per categoria."),
    ("Immagini", "Nessuna immagine descritta: testo alternativo vuoto o generico (“Picture”, “Foto”) in tutte le pagine.",
     "503 immagini originali in formato WebP, ognuna descritta e messa accanto al testo a cui si riferisce. Sitemap delle immagini per Google Immagini."),
    ("Testi dentro le immagini", "Light Steel Frame e Isotex spiegati solo con 16 schede in formato immagine, che Google e le AI non possono leggere.",
     "Il contenuto delle schede è stato trascritto in testo vero. Le schede originali restano visibili in una galleria."),
    ("Google (SEO)", "Nessun titolo H1, description solo in home, titoli attaccati (“MirandolaMATTEO CASARI”), pagina bonus ancora intitolata “ecobonus 110%”.",
     "Un H1 per pagina, title e description unici su 61 pagine, dati strutturati (studio, architetto, servizi, progetti, FAQ, articoli), sitemap."),
    ("Intelligenza artificiale (GEO)", "Niente di pensato per ChatGPT, Perplexity, Gemini & co.",
     "File llms.txt e llms-full.txt, accesso aperto ai crawler delle AI e FAQ su ogni servizio: lo studio può essere citato nelle risposte delle AI."),
    ("Privacy", "Google Analytics in una versione dismessa, contatore visite e video YouTube caricati all’apertura, con cookie di terze parti.",
     "Nessun cookie di terze parti. I video si caricano solo al clic (youtube-nocookie). Pagine privacy e cookie incluse."),
    ("Contatti", "Contatti divisi tra due pagine, ancora con l’indirizzo Skype.",
     "Una sola pagina “Contatti e dove siamo” con modulo di richiesta, mappa, telefono ed email cliccabili."),
]
col = [96, (CW - 96) / 2, (CW - 96) / 2]
c.setFillColor(INK)
c.roundRect(M, y - 22, CW, 22, 6, stroke=0, fill=1)
c.setFont("Lato-Bold", 7.4)
for i, t in enumerate(["ASPETTO", "PRIMA", "ORA"]):
    c.setFillColor(SUN if i == 2 else WHITE)
    c.drawString(M + 10 + sum(col[:i]), y - 14.5, " ".join(t))
y -= 22
for k, (asp, old, new) in enumerate(rows):
    pa = Paragraph(asp, st(8.6, 11.2, "Lato-Bold"))
    po = Paragraph(old, st(8.1, 11.2, color=STONE))
    pn = Paragraph(new, st(8.1, 11.2))
    hs = [pa.wrap(col[0] - 16, 500)[1], po.wrap(col[1] - 18, 500)[1], pn.wrap(col[2] - 18, 500)[1]]
    rh = max(hs) + 11
    if k % 2 == 0:
        c.setFillColor(SANDL)
        c.rect(M, y - rh, CW, rh, stroke=0, fill=1)
    c.setFillColor(HexColor("#FFF8DD"))
    c.rect(M + col[0] + col[1], y - rh, col[2], rh, stroke=0, fill=1)
    c.setFillColor(LOGO4[k % 4])
    c.rect(M, y - rh, 2.4, rh, stroke=0, fill=1)
    pa.drawOn(c, M + 10, y - 5.5 - hs[0])
    po.drawOn(c, M + col[0] + 8, y - 5.5 - hs[1])
    pn.drawOn(c, M + col[0] + col[1] + 8, y - 5.5 - hs[2])
    y -= rh
c.setStrokeColor(LINE)
c.setLineWidth(0.6)
c.line(M, y, W - M, y)
y -= 16
para(c, "I servizi conservano lo stesso nome di pagina del vecchio sito, senza “.html”. Quando il nuovo sito verrà collegato al dominio definitivo, "
        "i <b>redirect già pronti</b> porteranno automaticamente i vecchi indirizzi alle nuove pagine.", SMALL, M, y, CW)
y -= 50
eyebrow(c, "Numeri a confronto", M, y)
y -= 16
bars = [
    ("Peso della home", 1338, 182, "1,3 MB", "182 KB"),
    ("Richieste per aprire la home", 86, 7, "86", "7"),
    ("Server esterni contattati", 8, 0, "8", "0"),
    ("Pagine con titolo H1", 0, 61, "0 su 24", "61 su 61"),
    ("Pagine con description", 1, 61, "1 su 24", "61 su 61"),
    ("Immagini con descrizione", 0, 503, "0", "503"),
]
lab_w, bw = 150, (CW - 150 - 60)
for name, old, new, ol, nl in bars:
    mx = max(old, new) or 1
    c.setFont("Lato-Bold", 8.2)
    c.setFillColor(INK)
    c.drawString(M, y - 9, name)
    for j, (v, lbl, colr) in enumerate([(old, ol, HexColor("#B9B9B9")), (new, nl, SUN)]):
        yy = y - 6 - j * 9 - 2
        c.setFillColor(SAND)
        c.rect(M + lab_w, yy - 3, bw, 6.5, stroke=0, fill=1)
        c.setFillColor(colr)
        c.rect(M + lab_w, yy - 3, max(bw * v / mx, 1.5), 6.5, stroke=0, fill=1)
        c.setFont("Lato-Bold" if j else "Lato-Regular", 7.2)
        c.setFillColor(INK if j else STONE)
        c.drawString(M + lab_w + bw + 6, yy - 1.5, lbl)
    y -= 24
c.setFont("Lato-Regular", 7.2)
c.setFillColor(STONE)
c.setFillColor(HexColor("#B9B9B9")); c.rect(M + lab_w, y - 4, 8, 6, stroke=0, fill=1)
c.setFillColor(STONE); c.drawString(M + lab_w + 12, y - 3, "vecchio sito")
c.setFillColor(SUN); c.rect(M + lab_w + 70, y - 4, 8, 6, stroke=0, fill=1)
c.setFillColor(STONE); c.drawString(M + lab_w + 82, y - 3, "nuovo sito (misurato il 2 ottobre 2026)")
footer(c, 2)
c.showPage()

# ───────────────────────── PAGINA 3 ─────────────────────────
y = H - 70
eyebrow(c, "Tema e palette", M, y)
h2(c, "I colori di sempre, ", y - 30, "usati meglio")
y -= 50
para(c, "Non abbiamo inventato una nuova immagine: abbiamo preso <b>i colori del vecchio sito e quelli del logo</b> e li abbiamo organizzati in un sistema coerente. "
        "Ogni colore ha un compito preciso, così il sito risulta riconoscibile, ordinato e leggibile.", st(9.2, 13.4), M, y, CW)
y -= 46

# campioni colore
sw_old = [("#0F0F0F", "Nero", "header, footer, sezioni scure", WHITE),
          ("#FFC800", "Giallo", "menu attivo, pulsanti, titoli su nero", INK),
          ("#8D2424", "Rosso scuro", "titoli e link su fondo chiaro", WHITE),
          ("#508D24", "Verde", "“Matteo” nel marchio", WHITE),
          ("#666666", "Grigio", "testi secondari", WHITE)]
sw_logo = [("#C21C41", "Rosso logo", "", WHITE), ("#D3D02F", "Giallo logo", "", INK),
           ("#458C40", "Verde logo", "", WHITE), ("#23529C", "Blu logo", "", WHITE)]
c.setFont("Lato-Bold", 7.6)
c.setFillColor(STONE)
c.drawString(M, y, "DAL VECCHIO SITO")
c.drawString(M + CW * 0.62 + 6, y, "DAL LOGO")
y -= 8
sw_w = (CW * 0.62 - 4 * 6) / 5
for i, (hx, name, use, tc) in enumerate(sw_old):
    x = M + i * (sw_w + 6)
    c.setFillColor(HexColor(hx))
    c.roundRect(x, y - 62, sw_w, 62, 6, stroke=0, fill=1)
    if hx == "#FFC800":
        pass
    c.setFillColor(tc)
    c.setFont("Lato-Bold", 7.6)
    c.drawString(x + 7, y - 15, name)
    c.setFont("Lato-Regular", 6.8)
    c.drawString(x + 7, y - 55, hx)
    para(c, use, st(6.8, 8.6, color=STONE), x, y - 66, sw_w)
lx = M + CW * 0.62 + 6
lw = (CW - CW * 0.62 - 6 - 3 * 4) / 4
for i, (hx, name, _, tc) in enumerate(sw_logo):
    x = lx + i * (lw + 4)
    c.setFillColor(HexColor(hx))
    c.roundRect(x, y - 62, lw, 62, 6, stroke=0, fill=1)
    c.setFillColor(tc)
    c.setFont("Lato-Bold", 6.6)
    c.drawString(x + 5, y - 15, name.split()[0])
    c.setFont("Lato-Regular", 6.2)
    c.drawString(x + 5, y - 55, hx)
para(c, "accenti di identità: barra a quattro colori, marcatori, numeri e categorie", st(6.8, 8.6, color=STONE), lx, y - 66, CW - CW * 0.62 - 6)
y -= 104

# come li usiamo + screenshot
eyebrow(c, "Come si vedono sul sito", M, y)
y -= 12
ih = CW * 300 / 800
rounded_image(c, f"{A}/metodo-c.jpg", M, y - ih, CW, ih)
y -= ih + 12
uses = [
    (L_RED, "Barra a quattro colori", "In cima a ogni pagina e sopra il footer, riprende gli angoli del logo."),
    (L_YEL, "Marcatore a quadranti", "Il quadratino accanto a ogni sottotitolo è il logo in miniatura."),
    (L_GRN, "Numeri e fasi", "Le quattro fasi del metodo e le schede dei servizi usano i quattro colori, a rotazione."),
    (L_BLU, "Categorie dei progetti", "Ogni categoria ha il suo colore: si riconosce a colpo d’occhio, anche nei filtri."),
]
uw = (CW - 3 * 10) / 4
top = y
for i, (colr, t, d) in enumerate(uses):
    x = M + i * (uw + 10)
    c.setFillColor(colr)
    c.rect(x, top - 3, 22, 3, stroke=0, fill=1)
    para(c, t, st(8.6, 11, "Lato-Bold"), x, top - 9, uw)
    para(c, d, st(7.7, 10.4, color=STONE), x, top - 23, uw)
y = top - 74

# tipografia e struttura
eyebrow(c, "Font e struttura", M, y)
y -= 14
c.setFont(HEAD, 22)
c.setFillColor(INK)
c.drawString(M, y - 20, "Fjalla One")
c.setFont("Lato-Regular", 7.6)
c.setFillColor(STONE)
c.drawString(M, y - 33, "titoli: lo stesso font del vecchio sito")
c.setFont("Lato-Regular", 18)
c.setFillColor(INK)
c.drawString(M + 150, y - 20, "Lato")
c.setFont("Lato-Regular", 7.6)
c.setFillColor(STONE)
c.drawString(M + 150, y - 33, "testi: originale, ospitato sul sito")
para(c, "<b>Struttura compatta, senza spazi vuoti.</b> Come nel sito di riferimento: foto a tutta larghezza, sezioni brevi che si alternano chiare e scure, "
        "in home tre elementi per sezione e un pulsante per vedere il resto. Menu fisso con tutti i servizi, menu a tutto schermo su smartphone, "
        "animazioni leggere che si disattivano per chi le ha escluse nelle impostazioni.", st(8.2, 11.6), M + 300, y, CW - 300)
footer(c, 3)
c.showPage()

# ───────────────────────── PAGINA 4 ─────────────────────────
band_h = 410
c.setFillColor(INK)
c.rect(0, H - band_h, W, band_h, stroke=0, fill=1)
logo_bar(c, 0, H - 5, W, 5)
y = H - 70
eyebrow(c, "BD Media", M, y, SUN)
h2(c, "Perché il nostro sito ", y - 30, "è meglio", color=WHITE, accent_color=SUN)
reasons = [
    ("Contenuti 100% dello studio", "Testi, foto, logo e colori arrivano solo dal vostro sito: nessuna immagine presa a caso da internet, nessuna frase generica."),
    ("Riconoscibile al primo sguardo", "Il toro, il nero e il giallo, i quattro colori del logo: la stessa identità, finalmente ordinata e coerente su ogni pagina."),
    ("Veloce e sicuro", "Sito statico: niente piattaforma da aggiornare, niente pubblicità di terzi, caricamento immediato anche da smartphone."),
    ("Fatto per farsi trovare", "SEO tecnica completa e GEO: lo studio è leggibile da Google e dagli assistenti AI che consigliano i professionisti."),
    ("Vent’anni di lavoro in vetrina", "33 progetti con pagina, foto e scheda: restauri, opere pubbliche, case, eventi, acustica e cantieri post-sisma."),
    ("Pronto a crescere", "Contenuti ordinati e codice su Netlify: nuovi progetti e articoli si aggiungono in pochi minuti."),
]
gx, gy = 12, 12
cw2 = (CW - 2 * gx) / 3
ch = 124
top = y - 54
for i, (t, d) in enumerate(reasons):
    col_i, row_i = i % 3, i // 3
    x = M + col_i * (cw2 + gx)
    yy = top - row_i * (ch + gy)
    c.setFillColor(INK2)
    c.setStrokeColor(HexColor("#2E2E2E"))
    c.setLineWidth(0.6)
    c.roundRect(x, yy - ch, cw2, ch, 8, stroke=1, fill=1)
    c.setFillColor(LOGO4[i % 4])
    c.rect(x + 14, yy - 14, 20, 3, stroke=0, fill=1)
    c.setFont(HEAD, 12)
    c.setFillColor(SUN)
    c.drawString(x + 14, yy - 32, f"{i + 1:02d}")
    para(c, t, st(10.6, 13, HEAD, WHITE), x + 14, yy - 38, cw2 - 28)
    para(c, d, st(7.7, 10.6, color=HexColor("#C8C8C8")), x + 14, yy - 66, cw2 - 28)

y = H - band_h - 36
eyebrow(c, "Per andare online", M, y)
h2(c, "Cosa ci serve ", y - 28, "dallo studio", size=20)
y -= 46
todo = [
    "Approvare le FAQ, scritte usando solo le informazioni già presenti sul sito.",
    "Scegliere il dominio definitivo (oggi il sito è su un sottodominio Weebly) e darci l’accesso per collegarlo.",
    "Orari di ricevimento e indirizzo PEC, se volete mostrarli: sul vecchio sito gli orari non c’erano.",
    "Se disponibili, le foto in alta risoluzione dei progetti più recenti: alcune immagini originali sono piccole.",
    "Validare privacy e cookie policy con il vostro consulente.",
    "Dopo la pubblicazione: chiudere il sito Weebly o lasciarvi solo un collegamento al nuovo sito.",
]
for i, t in enumerate(todo):
    c.setFillColor(LOGO4[i % 4])
    c.circle(M + 6, y - 6, 6, stroke=0, fill=1)
    c.setFont("Lato-Bold", 6.8)
    c.setFillColor(INK if i % 4 == 1 else WHITE)
    c.drawCentredString(M + 6, y - 8.4, str(i + 1))
    yb = para(c, t, st(8.8, 12.2), M + 20, y, CW - 20)
    y = yb - 11

y -= 6
c.setFillColor(SAND)
c.roundRect(M, y - 54, CW, 54, 8, stroke=0, fill=1)
c.setFillColor(SUN)
c.roundRect(M, y - 54, 5, 54, 2, stroke=0, fill=1)
c.setFont(HEAD, 15)
c.setFillColor(INK)
c.drawString(M + 18, y - 24, "Studio di architettura a Mirandola, dal 2005.")
c.setFont("Lato-Regular", 8)
c.drawString(M + 18, y - 40, "Il nuovo sito è pronto: manca solo il vostro ok per pubblicarlo sul dominio dello studio.")
footer(c, 4)
c.save()
print("PDF creato:", OUT)
