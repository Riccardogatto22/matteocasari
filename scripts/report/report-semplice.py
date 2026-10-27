# Report PDF semplice "Il nuovo sito di Matteo Casari Architetto" (4 pagine A4, palette e font del sito).
# Uso: python report-semplice.py <cartella_asset> <output.pdf>
#   asset: fonts/*.ttf (Fjalla One, Lato), cover.jpg, logo.png, old.jpg, new.jpg, servizi-c.jpg, strisce-c.jpg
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

# Palette del sito: nero, giallo, grigi + i quattro colori del logo
INK, INK2, SUN, STONE = HexColor("#0F0F0F"), HexColor("#1B1B1B"), HexColor("#FFC800"), HexColor("#666666")
SAND, SANDL, LINE, WHITE = HexColor("#F0EFEC"), HexColor("#F7F7F5"), HexColor("#E2E1DD"), HexColor("#FFFFFF")
SUNL = HexColor("#FFF6D6")
LOGO4 = [HexColor("#C21C41"), HexColor("#D3D02F"), HexColor("#458C40"), HexColor("#23529C")]
HEAD = "FjallaOne-Regular"
W, H = A4
M = 46
CW = W - 2 * M
TOTAL = 4


def st(size=10, lead=None, font="Lato-Regular", color=INK):
    return ParagraphStyle("s", fontName=font, fontSize=size, leading=lead or size * 1.5, textColor=color)


def para(c, text, style, x, y, w):
    """Paragrafo con il bordo superiore a y; ritorna la y del bordo inferiore."""
    p = Paragraph(text.replace("<b>", '<font name="Lato-Bold">').replace("</b>", "</font>"), style)
    _, h = p.wrap(w, 2000)
    p.drawOn(c, x, y - h)
    return y - h


def logo_bar(c, x, y, w, h):
    for i, col in enumerate(LOGO4):
        c.setFillColor(col)
        c.rect(x + i * w / 4, y, w / 4 + 0.3, h, stroke=0, fill=1)


def quad(c, x, y, s):
    h = s / 2
    for dx, dy, col in [(0, h, LOGO4[1]), (h, h, LOGO4[2]), (0, 0, LOGO4[3]), (h, 0, LOGO4[0])]:
        c.setFillColor(col)
        c.rect(x + dx, y + dy, h, h, stroke=0, fill=1)


def eyebrow(c, text, x, y, color=INK):
    quad(c, x, y - 0.6, 7)
    c.setFont("Lato-Bold", 7.8)
    c.setFillColor(color)
    c.drawString(x + 12, y, " ".join(text.upper()))


def title(c, text, y, color=INK, size=26):
    c.setFont(HEAD, size)
    c.setFillColor(color)
    c.drawString(M, y, text)


def frame(c, x, y, w, h, color=SUN, r=12, width=1.2):
    """Cornice gialla ad angoli arrotondati, come le sezioni del sito."""
    c.setStrokeColor(color)
    c.setLineWidth(width)
    c.roundRect(x, y, w, h, r, stroke=1, fill=0)


def footer(c, n):
    logo_bar(c, M, 34, CW, 1.6)
    c.setFont("Lato-Regular", 7.5)
    c.setFillColor(STONE)
    c.drawString(M, 21, "Matteo Casari Architetto  ·  Il nuovo sito  ·  a cura di BD Media")
    c.drawRightString(W - M, 21, f"{n} / {TOTAL}")


def rimage(c, path, x, y, w, h, r=8):
    c.saveState()
    p = c.beginPath()
    p.roundRect(x, y, w, h, r)
    c.clipPath(p, stroke=0, fill=0)
    c.drawImage(path, x, y, w, h, preserveAspectRatio=False, mask="auto")
    c.restoreState()


c = canvas.Canvas(OUT, pagesize=A4)
c.setTitle("Il nuovo sito di Matteo Casari Architetto")
c.setAuthor("BD Media")
c.setSubject("Criticità del vecchio sito, migliorie, cosa cambia e perché scegliere BD Media")

# ───────────────────────── PAGINA 1 · copertina ─────────────────────────
band = 300
c.drawImage(f"{A}/cover.jpg", 0, H - band, W, band, preserveAspectRatio=False)
c.setFillColor(Color(0.06, 0.06, 0.06, alpha=0.82))
c.rect(0, H - band, W, band, stroke=0, fill=1)
logo_bar(c, 0, H - 5, W, 5)
c.setFillColor(WHITE)
c.rect(M, H - 74, 42, 42, stroke=0, fill=1)
c.drawImage(f"{A}/logo.png", M, H - 74, 42, 42, mask="auto")
c.setFont(HEAD, 15)
c.setFillColor(WHITE)
c.drawString(M + 52, H - 52, "MATTEO CASARI")
c.setFont("Lato-Bold", 7)
c.drawString(M + 52, H - 66, " ".join("ARCHITETTO · MIRANDOLA"))
eyebrow(c, "Report per lo studio · ottobre 2026", M, H - 124, WHITE)
c.setFont(HEAD, 38)
c.setFillColor(WHITE)
c.drawString(M, H - 168, "Il nuovo sito di")
c.setFillColor(SUN)
c.drawString(M, H - 210, "Matteo Casari Architetto")
para(c, "Cosa non funzionava nel vecchio sito, cosa abbiamo migliorato e perché il nuovo sito lavora meglio per lo studio.",
     st(11.5, 16.5, color=HexColor("#E6E6E6")), M, H - 230, 420)

y = H - band - 36
eyebrow(c, "In breve", M, y)
y -= 14
kpi = [("24 → 61", "pagine: ogni progetto ora ha la sua"),
       ("0 → 503", "immagini descritte e ottimizzate"),
       ("1,3 MB → 182 KB", "peso della home: si apre subito"),
       ("8 → 0", "server esterni contattati all’apertura")]
gap = 10
tw = (CW - 3 * gap) / 4
for i, (num, txt) in enumerate(kpi):
    x = M + i * (tw + gap)
    c.setFillColor(SANDL)
    c.roundRect(x, y - 88, tw, 88, 10, stroke=0, fill=1)
    c.setFillColor(LOGO4[i])
    c.rect(x + 12, y - 13, 20, 3, stroke=0, fill=1)
    # "prima → dopo": valore vecchio in grigio, freccia disegnata (i font del sito non hanno →), valore nuovo in nero
    old, new = num.split(" → ")
    fs = 19 if len(num) < 12 else 15
    c.setFont(HEAD, fs)
    c.setFillColor(STONE)
    c.drawString(x + 12, y - 40, old)
    ax = x + 12 + pdfmetrics.stringWidth(old, HEAD, fs) + 5
    ay = y - 40 + fs * 0.32
    c.setStrokeColor(LOGO4[i])
    c.setLineWidth(1.6)
    c.line(ax, ay, ax + 11, ay)
    c.line(ax + 7, ay + 3.5, ax + 11, ay)
    c.line(ax + 7, ay - 3.5, ax + 11, ay)
    c.setFillColor(INK)
    c.drawString(ax + 16, y - 40, new)
    para(c, txt, st(8.6, 11.6, color=STONE), x + 12, y - 50, tw - 22)
y -= 116

eyebrow(c, "Prima e dopo: la home", M, y)
y -= 12
iw = (CW - 14) / 2
ih = iw * 500 / 800
for i, (img, cap) in enumerate([("old.jpg", "Prima: il vecchio sito su Weebly"), ("new.jpg", "Ora: il nuovo sito")]):
    x = M + i * (iw + 14)
    rimage(c, f"{A}/{img}", x, y - ih, iw, ih)
    c.setFont("Lato-Bold", 8.5)
    c.setFillColor(INK if i else STONE)
    c.drawString(x, y - ih - 14, cap)
y -= ih + 34
para(c, "<b>Cosa abbiamo tenuto:</b> logo con il toro, colori del vecchio sito (nero e giallo) e del logo, font originali, "
        "tutti i testi e tutte le foto pubblicate dallo studio. <b>Cosa abbiamo cambiato:</b> tutto il resto, per renderlo "
        "più chiaro, più veloce e più facile da trovare.", st(10.3, 15.5), M, y, CW)
footer(c, 1)
c.showPage()

# ───────────────────────── PAGINA 2 · cosa cambia ─────────────────────────
y = H - 66
eyebrow(c, "Il confronto", M, y)
title(c, "Cosa cambia rispetto al vecchio sito", y - 32)
y -= 52
rows = [
    ("Indirizzo", "Sottodominio gratuito Weebly con il banner “Powered by Weebly”.", "Sito indipendente, pronto per il dominio dello studio."),
    ("Velocità", "Home pesante: 1,3 MB e 86 file da 8 server diversi.", "Home leggera: 182 KB e 7 file, tutti dal sito."),
    ("Progetti", "Tutti su un’unica pagina lunghissima, 101 immagini.", "33 progetti, ognuno con pagina, scheda e galleria."),
    ("Immagini", "Nessuna descritta per Google.", "503 immagini descritte, nitide su ogni schermo."),
    ("Google", "Nessun titolo H1, description solo in home.", "Titoli e descrizioni curati su tutte le 61 pagine."),
    ("Intelligenza artificiale", "Studio invisibile a ChatGPT, Gemini, Perplexity.", "Contenuti pensati per essere citati dalle AI."),
    ("Smartphone", "Impaginazione standard del modello Weebly.", "Menu a tutto schermo, hero a pagina intera, testi a misura."),
    ("Privacy", "Cookie di terze parti già all’apertura.", "Nessun cookie di terze parti, video solo al clic."),
    ("Contatti", "Divisi su due pagine, con l’indirizzo Skype.", "Una pagina con modulo, mappa, telefono ed email."),
]
col = [104, (CW - 104) / 2, (CW - 104) / 2]
c.setFillColor(INK)
c.roundRect(M, y - 24, CW, 24, 7, stroke=0, fill=1)
c.setFont("Lato-Bold", 8)
for i, t in enumerate(["", "PRIMA", "ORA"]):
    c.setFillColor(SUN if i == 2 else WHITE)
    c.drawString(M + 12 + sum(col[:i]), y - 15.5, " ".join(t))
y -= 24
for k, (asp, old, new) in enumerate(rows):
    pa = Paragraph(asp, st(9.4, 12, "Lato-Bold"))
    po = Paragraph(old, st(9.2, 12.6, color=STONE))
    pn = Paragraph(new, st(9.2, 12.6))
    hs = [pa.wrap(col[0] - 18, 500)[1], po.wrap(col[1] - 20, 500)[1], pn.wrap(col[2] - 20, 500)[1]]
    rh = max(hs) + 16
    c.setFillColor(SANDL if k % 2 == 0 else WHITE)
    c.rect(M, y - rh, col[0] + col[1], rh, stroke=0, fill=1)
    c.setFillColor(SUNL)
    c.rect(M + col[0] + col[1], y - rh, col[2], rh, stroke=0, fill=1)
    c.setFillColor(LOGO4[k % 4])
    c.rect(M, y - rh, 2.6, rh, stroke=0, fill=1)
    pa.drawOn(c, M + 12, y - 8 - hs[0])
    po.drawOn(c, M + col[0] + 10, y - 8 - hs[1])
    pn.drawOn(c, M + col[0] + col[1] + 10, y - 8 - hs[2])
    y -= rh
c.setStrokeColor(LINE)
c.setLineWidth(0.6)
c.line(M, y, W - M, y)

y -= 30
eyebrow(c, "Come si vede ora", M, y)
y -= 12
iw = (CW - 14) / 2
ih = iw * 400 / 800
for i, (img, cap) in enumerate([("servizi-c.jpg", "Ogni sezione ha la sua cornice gialla"), ("strisce-c.jpg", "Nei servizi le sezioni alternano bianco e nero")]):
    x = M + i * (iw + 14)
    rimage(c, f"{A}/{img}", x, y - ih, iw, ih)
    c.setFont("Lato-Bold", 8.5)
    c.setFillColor(INK)
    c.drawString(x, y - ih - 14, cap)
footer(c, 2)
c.showPage()

# ───────────────────────── PAGINA 3 · criticità ─────────────────────────
y = H - 66
eyebrow(c, "Analisi del vecchio sito", M, y)
title(c, "Le criticità trovate e come le abbiamo risolte", y - 32)
y -= 48
groups = [
    ("Farsi trovare su Google e dalle AI", [
        ("Nessun titolo principale (H1) in nessuna delle 24 pagine.", "Un titolo H1 chiaro in ogni pagina."),
        ("Descrizione per Google presente solo in home (1 pagina su 24).", "Titolo e descrizione unici per tutte le 61 pagine."),
        ("Titoli attaccati (“MirandolaMATTEO CASARI”) e pagina bonus ancora chiamata “ecobonus 110%”.", "Titoli puliti e aggiornati, della lunghezza giusta per Google."),
        ("Nessuna immagine descritta: 165 senza testo o con “Picture”.", "503 immagini descritte una per una, con la loro sitemap."),
        ("Nessuna informazione strutturata per Google e per le AI.", "Dati strutturati su studio, servizi, progetti e FAQ, più llms.txt per le AI."),
    ]),
    ("Velocità e affidabilità", [
        ("Home da 1,3 MB e 86 file, da 8 server esterni.", "Home da 182 KB e 7 file, tutto servito dal sito."),
        ("Banner “Powered by Weebly” e icona “W” nella scheda del browser.", "Nessuna pubblicità di terzi, icona ricavata dal logo."),
    ]),
    ("Contenuti e navigazione", [
        ("Tutti i progetti su un’unica pagina con 101 immagini.", "33 pagine progetto con scheda, galleria e filtri per categoria."),
        ("Sistemi costruttivi spiegati solo con 16 schede-immagine.", "Testi trascritti e leggibili, schede originali in galleria."),
        ("Contatti divisi su due pagine, con l’indirizzo Skype.", "Una sola pagina con modulo, mappa e contatti cliccabili."),
    ]),
    ("Privacy e grafica", [
        ("Google Analytics dismesso, contatore visite e YouTube con cookie già all’apertura.", "Nessun cookie di terze parti; i video partono solo al clic."),
        ("Grafica standard Weebly, colori del logo non valorizzati.", "Palette del sito e del logo, cornici, strisce e pulsanti animati."),
    ]),
]
n = 0
pw = (CW - 34) * 0.5
sw = (CW - 34) - pw - 14
for gname, items in groups:
    c.setFillColor(INK)
    c.roundRect(M, y - 19, CW, 19, 6, stroke=0, fill=1)
    c.setFont("Lato-Bold", 7.8)
    c.setFillColor(SUN)
    c.drawString(M + 12, y - 12.8, " ".join(gname.upper()))
    y -= 25
    for prob, sol in items:
        col_ = LOGO4[n % 4]
        n += 1
        pp = Paragraph(prob, st(9.9, 13.4))
        ps = Paragraph(f"<font color='#0F0F0F' name='Lato-Bold'>›</font>&nbsp; {sol}", st(9.9, 13.4, "Lato-Bold"))
        hp = pp.wrap(pw, 400)[1]
        hs = ps.wrap(sw, 400)[1]
        rh = max(hp, hs)
        c.setFillColor(col_)
        c.circle(M + 10, y - 7, 8.5, stroke=0, fill=1)
        c.setFont("Lato-Bold", 8)
        c.setFillColor(INK if n % 4 == 2 else WHITE)
        c.drawCentredString(M + 10, y - 9.8, str(n))
        pp.drawOn(c, M + 28, y - hp)
        c.setFillColor(SUNL)
        c.roundRect(M + 28 + pw + 8, y - hs - 4, sw + 10, hs + 6, 4, stroke=0, fill=1)
        ps.drawOn(c, M + 28 + pw + 14, y - hs)
        y -= rh + 14
    y -= 8
footer(c, 3)
c.showPage()

# ───────────────────────── PAGINA 4 · perché noi ─────────────────────────
band_h = 404
c.setFillColor(INK)
c.rect(0, H - band_h, W, band_h, stroke=0, fill=1)
logo_bar(c, 0, H - 5, W, 5)
y = H - 66
eyebrow(c, "BD Media", M, y, WHITE)
title(c, "Perché scegliere noi", y - 32, WHITE)
reasons = [
    ("Contenuti 100% vostri", "Testi, foto, logo e colori arrivano solo dal vostro sito: niente immagini prese a caso, niente frasi generiche."),
    ("Riconoscibile subito", "Il toro, il nero e il giallo, i colori del logo: la vostra identità, finalmente ordinata."),
    ("Veloce e sicuro", "Niente piattaforma da aggiornare, niente pubblicità di terzi, apertura immediata anche da smartphone."),
    ("Fatto per farsi trovare", "SEO completa su Google e contenuti pronti per gli assistenti AI che consigliano i professionisti."),
    ("Il vostro lavoro in vetrina", "33 progetti con pagina, foto e scheda: restauri, opere pubbliche, case, eventi e cantieri."),
    ("Pronto a crescere", "Nuovi progetti e articoli si aggiungono in pochi minuti, senza rifare il sito."),
]
gx, gy = 12, 12
cw2 = (CW - 2 * gx) / 3
ch = 128
top = y - 52
for i, (t, d) in enumerate(reasons):
    x = M + (i % 3) * (cw2 + gx)
    yy = top - (i // 3) * (ch + gy)
    c.setFillColor(INK2)
    c.roundRect(x, yy - ch, cw2, ch, 10, stroke=0, fill=1)
    frame(c, x, yy - ch, cw2, ch, r=10, width=1)
    c.setFillColor(LOGO4[i % 4])
    c.rect(x + 14, yy - 16, 22, 3, stroke=0, fill=1)
    c.setFont(HEAD, 13)
    c.setFillColor(SUN)
    c.drawString(x + 14, yy - 36, f"{i + 1:02d}")
    para(c, t, st(11.5, 14, HEAD, WHITE), x + 14, yy - 42, cw2 - 28)
    para(c, d, st(8.6, 11.8, color=HexColor("#CFCFCF")), x + 14, yy - 64, cw2 - 28)

y = H - band_h - 34
eyebrow(c, "La palette del sito", M, y)
y -= 12
sw_ = [("#0F0F0F", "Nero", WHITE), ("#FFC800", "Giallo", INK), ("#666666", "Grigio", WHITE), ("#F7F7F5", "Sabbia", INK),
       ("#C21C41", "Rosso logo", WHITE), ("#D3D02F", "Giallo logo", INK), ("#458C40", "Verde logo", WHITE), ("#23529C", "Blu logo", WHITE)]
bw = (CW - 7 * 6) / 8
for i, (hx, name, tc) in enumerate(sw_):
    x = M + i * (bw + 6)
    c.setFillColor(HexColor(hx))
    c.setStrokeColor(LINE)
    c.setLineWidth(0.8)
    c.roundRect(x, y - 44, bw, 44, 7, stroke=1 if hx == "#F7F7F5" else 0, fill=1)
    c.setFillColor(tc)
    c.setFont("Lato-Bold", 7)
    c.drawString(x + 6, y - 15, name)
    c.setFont("Lato-Regular", 6.5)
    c.drawString(x + 6, y - 37, hx)
y -= 58
para(c, "Nero e giallo del vecchio sito come base, i quattro colori del logo come accenti. Titoli in <b>Fjalla One</b> e testi in <b>Lato</b>, gli stessi font di prima.",
     st(9.3, 13.5, color=STONE), M, y, CW)
y -= 50

eyebrow(c, "Per andare online", M, y)
y -= 16
todo = [
    "Approvare le domande frequenti, scritte solo con le informazioni del vostro sito.",
    "Scegliere il dominio definitivo e darci l’accesso per collegarlo.",
    "Dirci se volete mostrare orari di ricevimento e indirizzo PEC.",
    "Far verificare privacy e cookie policy al vostro consulente.",
]
for i, t in enumerate(todo):
    c.setFillColor(LOGO4[i % 4])
    c.circle(M + 7, y - 6.5, 7, stroke=0, fill=1)
    c.setFont("Lato-Bold", 7.5)
    c.setFillColor(INK if i == 1 else WHITE)
    c.drawCentredString(M + 7, y - 9.2, str(i + 1))
    y = para(c, t, st(10, 14), M + 22, y + 1, CW - 22) - 9

y -= 6
c.setFillColor(SANDL)
c.roundRect(M, y - 56, CW, 56, 12, stroke=0, fill=1)
frame(c, M, y - 56, CW, 56, r=12, width=1.2)
c.setFont(HEAD, 16)
c.setFillColor(INK)
c.drawString(M + 18, y - 25, "Studio di architettura a Mirandola, dal 2005.")
c.setFont("Lato-Regular", 9)
c.setFillColor(STONE)
c.drawString(M + 18, y - 42, "Il nuovo sito è pronto: manca solo il vostro ok per pubblicarlo.")
footer(c, 4)
c.save()
print("PDF creato:", OUT)
