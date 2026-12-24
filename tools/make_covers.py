"""Generates designed SVG covers (1600x900) for projects without good screenshots.
All numbers come from each project's README or write-up."""
import math
import os
import random

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "img", "covers")
os.makedirs(OUT, exist_ok=True)

W, H = 1600, 900
SANS = "'Inter','Helvetica Neue',Helvetica,Arial,sans-serif"
MONO = "'JetBrains Mono',SFMono-Regular,Menlo,Consolas,monospace"
BG = "#0e1118"
PANEL = "#151a24"
LINE = "#262d3b"
TEXT = "#e9ebf1"
MUTED = "#8e96a8"
AMBER = "#f5c451"
CORAL = "#ff7a59"
BLUE = "#7aa2ff"
GREEN = "#5fd3a5"
VIOLET = "#c79bff"


def esc(s):
    return str(s).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def frame(body, accent):
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">
<defs>
  <radialGradient id="glow" cx="18%" cy="12%" r="75%"><stop offset="0" stop-color="{accent}" stop-opacity=".22"/><stop offset="1" stop-color="{accent}" stop-opacity="0"/></radialGradient>
  <pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1.1" fill="#ffffff" fill-opacity=".06"/></pattern>
</defs>
<rect width="{W}" height="{H}" fill="{BG}"/>
<rect width="{W}" height="{H}" fill="url(#dots)"/>
<rect width="{W}" height="{H}" fill="url(#glow)"/>
{body}
</svg>"""


def text(x, y, s, size=28, fill=TEXT, weight=500, font=SANS, anchor="start", extra=""):
    return f'<text x="{x}" y="{y}" font-family="{font}" font-size="{size}" font-weight="{weight}" fill="{fill}" text-anchor="{anchor}" {extra}>{esc(s)}</text>'


def panel(x, y, w, h, r=22, fill=PANEL, stroke=LINE):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" stroke="{stroke}" stroke-width="2"/>'


def window(x, y, w, h, title):
    dots = "".join(f'<circle cx="{x + 34 + i * 26}" cy="{y + 30}" r="7" fill="{c}"/>' for i, c in enumerate(["#ff5f57", "#febc2e", "#28c840"]))
    return panel(x, y, w, h) + f'<line x1="{x}" y1="{y + 60}" x2="{x + w}" y2="{y + 60}" stroke="{LINE}" stroke-width="2"/>' + dots + text(x + w / 2, y + 39, title, 20, MUTED, 500, MONO, "middle")


# ---------------------------------------------------------------- trading
def trading():
    random.seed(7)
    body = []
    # chart panel
    cx, cy, cw, ch = 70, 70, 1000, 600
    body.append(panel(cx, cy, cw, ch))
    body.append(text(cx + 36, cy + 56, "NIFTY · 1m", 22, MUTED, 500, MONO))
    body.append(text(cx + cw - 36, cy + 56, "paper · live · backtest: one code path", 20, MUTED, 400, MONO, "end"))
    # grid
    for i in range(1, 6):
        yy = cy + 90 + i * 80
        body.append(f'<line x1="{cx + 30}" y1="{yy}" x2="{cx + cw - 30}" y2="{yy}" stroke="{LINE}" stroke-dasharray="4 8"/>')
    # random-walk candles (illustration)
    n, x0, step = 46, cx + 50, 20
    price, closes = 100.0, []
    candles = []
    for i in range(n):
        o = price
        drift = 0.35 * math.sin(i / 6.0) + random.uniform(-1.6, 1.7)
        c = o + drift
        hi = max(o, c) + random.uniform(0.2, 1.4)
        lo = min(o, c) - random.uniform(0.2, 1.4)
        candles.append((o, c, hi, lo))
        closes.append(c)
        price = c
    allp = [v for cd in candles for v in cd]
    pmin, pmax = min(allp), max(allp)
    top, bot = cy + 110, cy + 470
    Y = lambda p: bot - (p - pmin) / (pmax - pmin) * (bot - top)
    for i, (o, c, hi, lo) in enumerate(candles):
        x = x0 + i * step
        col = GREEN if c >= o else CORAL
        body.append(f'<line x1="{x}" y1="{Y(hi):.1f}" x2="{x}" y2="{Y(lo):.1f}" stroke="{col}" stroke-width="2"/>')
        y1, y2 = Y(max(o, c)), Y(min(o, c))
        body.append(f'<rect x="{x - 6}" y="{y1:.1f}" width="12" height="{max(2, y2 - y1):.1f}" rx="2" fill="{col}"/>')
        vol = random.uniform(15, 70)
        body.append(f'<rect x="{x - 6}" y="{cy + ch - 40 - vol:.1f}" width="12" height="{vol:.1f}" fill="{col}" fill-opacity=".28"/>')
    # vwap-like line
    pts, run = [], 0
    for i, c in enumerate(closes):
        run += c
        pts.append(f"{x0 + i * step},{Y(run / (i + 1)):.1f}")
    body.append(f'<polyline points="{" ".join(pts)}" fill="none" stroke="{AMBER}" stroke-width="3" stroke-dasharray="2 0"/>')
    body.append(text(x0 + (n - 1) * step + 14, float(pts[-1].split(",")[1]) + 6, "VWAP", 18, AMBER, 600, MONO))
    # entry/exit markers
    for i, lab, col in [(12, "ENTRY", BLUE), (31, "EXIT", VIOLET)]:
        x = x0 + i * step
        body.append(f'<line x1="{x}" y1="{top - 10}" x2="{x}" y2="{bot + 10}" stroke="{col}" stroke-width="2" stroke-dasharray="6 6"/>')
        body.append(f'<rect x="{x - 42}" y="{top - 44}" width="84" height="30" rx="8" fill="{col}" fill-opacity=".18" stroke="{col}"/>')
        body.append(text(x, top - 23, lab, 16, col, 700, MONO, "middle"))

    # strategies panel
    sx, sy, sw, sh = 1110, 70, 420, 600
    body.append(panel(sx, sy, sw, sh))
    body.append(text(sx + 36, sy + 70, "29", 92, TEXT, 700))
    body.append(text(sx + 36, sy + 112, "live strategies", 26, MUTED, 500))
    rows = [("Index options", 22, AMBER), ("Equities", 4, BLUE), ("MCX commodities", 2, VIOLET), ("Futures", 1, GREEN)]
    yy = sy + 180
    for name, k, col in rows:
        body.append(text(sx + 36, yy, name, 22, TEXT, 500))
        body.append(text(sx + sw - 36, yy, str(k), 22, col, 700, MONO, "end"))
        body.append(f'<rect x="{sx + 36}" y="{yy + 16}" width="{sw - 72}" height="10" rx="5" fill="{LINE}"/>')
        body.append(f'<rect x="{sx + 36}" y="{yy + 16}" width="{(sw - 72) * k / 22:.1f}" height="10" rx="5" fill="{col}"/>')
        yy += 86
    body.append(text(sx + 36, sy + sh - 70, "Backtester replays the real", 20, MUTED, 400))
    body.append(text(sx + 36, sy + sh - 42, "strategy code on a virtual clock", 20, MUTED, 400))

    # stat strip
    stats = [("~50,800", "lines of Python"), ("394", "commits, solo"), ("216", "tests in CI"), ("1 GB", "free-tier VM, 6 days a week")]
    bw = (W - 140 - 3 * 24) / 4
    for i, (v, l) in enumerate(stats):
        bx = 70 + i * (bw + 24)
        body.append(panel(bx, 700, bw, 130, 18))
        body.append(text(bx + 28, 760, v, 42, TEXT, 700))
        body.append(text(bx + 28, 800, l, 20, MUTED, 400))
    return frame("\n".join(body), AMBER)


# ---------------------------------------------------------------- shipgate
def shipgate():
    b = [window(90, 70, 1420, 760, "python -m taskfactory run")]
    stages = [
        ("1 prepare", "pallets/click 8.5.1 pinned, 2,434 tests pass"),
        ("2 analyze", "AST map of the public API and tests"),
        ("3 propose", "8 candidate features, novelty + diversity checks"),
        ("4 generate", "spec, reference patch, feature tests"),
        ("5 validate", "Docker, no network: F2P, P2P, 3 reruns, mutation >= 0.70"),
        ("6 package", "Harbor task folders"),
        ("7 harbor", "lint clean · nop 0.0 · oracle 1.0"),
    ]
    y = 190
    for s, d in stages:
        b.append(text(150, y, "✓", 26, GREEN, 700, MONO))
        b.append(text(195, y, s, 26, TEXT, 600, MONO))
        b.append(text(420, y, d, 24, MUTED, 400, MONO))
        y += 50
    y += 20
    b.append(f'<line x1="150" y1="{y - 20}" x2="1450" y2="{y - 20}" stroke="{LINE}" stroke-width="2"/>')
    b.append(text(150, y + 18, "task", 20, MUTED, 600, MONO))
    b.append(text(1000, y + 18, "F2P", 20, MUTED, 600, MONO, "end"))
    b.append(text(1200, y + 18, "mutation", 20, MUTED, 600, MONO, "end"))
    b.append(text(1450, y + 18, "reward", 20, MUTED, 600, MONO, "end"))
    tasks = [("click-command-aliases", 19, "0.99"), ("click-duration-type", 42, "0.99"), ("click-option-constraints", 21, "0.96"), ("click-response-files", 22, "1.00"), ("click-help-sections", 13, "1.00")]
    y += 58
    for name, f2p, m in tasks:
        b.append(text(150, y, name, 22, TEXT, 500, MONO))
        b.append(text(1000, y, str(f2p), 22, BLUE, 600, MONO, "end"))
        b.append(text(1200, y, m, 22, AMBER, 600, MONO, "end"))
        b.append(text(1450, y, "1.0", 22, GREEN, 600, MONO, "end"))
        y += 38
    return frame("\n".join(b), BLUE)


# ---------------------------------------------------------------- insiderpulse
def insiderpulse():
    b = []
    nodes = [
        (110, "SEC EDGAR", "8-K · Form 4 · 13F", "polled every 10 s", BLUE),
        (600, "Claude summary", "headline · sentiment · tags", "materiality 0 to 100", AMBER),
        (1090, "Alerts", "Telegram · Discord · Email", "under 60 s from filing", GREEN),
    ]
    for x, t, s1, s2, col in nodes:
        b.append(panel(x, 250, 400, 260, 26))
        b.append(f'<rect x="{x}" y="250" width="400" height="8" rx="4" fill="{col}"/>')
        b.append(text(x + 36, 340, t, 40, TEXT, 700))
        b.append(text(x + 36, 395, s1, 24, MUTED, 400))
        b.append(text(x + 36, 460, s2, 24, col, 600, MONO))
    for x in (520, 1010):
        b.append(f'<path d="M{x} 380 H{x + 70}" stroke="{MUTED}" stroke-width="3"/><path d="M{x + 58} 368 L{x + 74} 380 L{x + 58} 392" fill="none" stroke="{MUTED}" stroke-width="3"/>')
    b.append(text(110, 170, "8-K", 72, TEXT, 700, MONO))
    b.append(text(290, 170, "filed. Summarized. Delivered.", 40, MUTED, 500))
    b.append(panel(110, 590, 1380, 200, 26))
    b.append(text(150, 660, "Cluster-buy detection", 30, TEXT, 600))
    b.append(text(150, 705, "2+ insiders buying the same ticker within 14 days", 24, MUTED, 400))
    for i in range(14):
        x = 1000 + i * 34
        hit = i in (3, 6, 7, 11)
        b.append(f'<rect x="{x}" y="640" width="24" height="100" rx="6" fill="{CORAL if hit else LINE}" fill-opacity="{1 if hit else .9}"/>')
    b.append(text(1000, 770, "day 1", 18, MUTED, 400, MONO))
    b.append(text(1466, 770, "day 14", 18, MUTED, 400, MONO, "end"))
    return frame("\n".join(b), CORAL)


# ---------------------------------------------------------------- saathi
def saathi():
    b = [text(110, 300, "साथी", 210, TEXT, 700, "'Kohinoor Devanagari','Noto Sans Devanagari',sans-serif")]
    b.append(text(116, 380, "Welfare schemes, found by voice", 40, MUTED, 500))
    langs = ["English", "हिंदी", "বাংলা", "தமிழ்", "తెలుగు", "मराठी"]
    x = 116
    for l in langs:
        w = 40 + len(l) * 17
        b.append(f'<rect x="{x}" y="430" width="{w}" height="56" rx="28" fill="{PANEL}" stroke="{LINE}" stroke-width="2"/>')
        b.append(text(x + w / 2, 467, l, 24, TEXT, 500, SANS, "middle"))
        x += w + 14
    steps = [("Speak one line", BLUE), ("Profile", VIOLET), ("Rules engine", AMBER), ("Schemes + reasons", GREEN), ("Steps to apply", CORAL)]
    x, y = 116, 600
    for i, (s, col) in enumerate(steps):
        w = 48 + len(s) * 13.5
        b.append(f'<rect x="{x}" y="{y}" width="{w}" height="70" rx="16" fill="{col}" fill-opacity=".14" stroke="{col}" stroke-width="2"/>')
        b.append(text(x + w / 2, y + 44, s, 24, TEXT, 600, SANS, "middle"))
        x += w
        if i < len(steps) - 1:
            b.append(f'<path d="M{x + 8} {y + 35} H{x + 40}" stroke="{MUTED}" stroke-width="3"/><path d="M{x + 30} {y + 25} L{x + 42} {y + 35} L{x + 30} {y + 45}" fill="none" stroke="{MUTED}" stroke-width="3"/>')
            x += 46
    b.append(text(116, 760, "Eligibility is decided by auditable rules in code. Works offline.", 26, MUTED, 400))
    return frame("\n".join(b), AMBER)


# ---------------------------------------------------------------- cs lab
def cslab():
    b = []
    # stacked cards
    for i, (dx, dy, rot) in enumerate([(26, 30, 4), (12, 14, 2)]):
        b.append(f'<g transform="rotate({rot} 560 450)">' + panel(170 + dx, 150 + dy, 780, 560, 28, "#121722") + "</g>")
    b.append(panel(170, 150, 780, 560, 28))
    b.append(text(220, 225, "Networks · IP addresses & subnets · level 1", 22, MUTED, 500, MONO))
    b.append(text(220, 330, "How many addresses are", 46, TEXT, 700))
    b.append(text(220, 390, "in a /24 subnet?", 46, TEXT, 700))
    b.append(f'<rect x="220" y="450" width="680" height="76" rx="14" fill="{BG}" stroke="{GREEN}" stroke-width="2"/>')
    b.append(text(250, 500, "256", 34, GREEN, 700, MONO))
    b.append(text(870, 500, "✓ correct", 22, GREEN, 600, MONO, "end"))
    b.append(text(220, 590, "32 − 24 = 8 host bits, and 2⁸ = 256.", 26, MUTED, 400))
    b.append(text(220, 650, "Next review in 3 days", 22, AMBER, 600, MONO))
    stats = [("1,940", "cards"), ("104", "decks"), ("11", "subjects"), ("171", "lessons")]
    y = 190
    for v, l in stats:
        b.append(text(1090, y + 70, v, 76, TEXT, 700))
        b.append(text(1094, y + 108, l, 26, MUTED, 400))
        y += 160
    return frame("\n".join(b), GREEN)


# ---------------------------------------------------------------- coursework
def coursework():
    tiles = [
        ("xv6", "Copy-on-write fork and page swapping in the kernel", "C", GREEN),
        ("CUDA", "LeNet-5 with custom kernels and streams", "C++", AMBER),
        ("MPI", "Maze generation and solving across processes", "C++", BLUE),
        ("OCaml", "Lexer, parser, SECD machine, Prolog interpreter", "OCaml", VIOLET),
        ("FP-tree", "Lossless compression of transaction data", "C++", CORAL),
        ("UDP", "Reliable transfer with congestion control", "Python", GREEN),
    ]
    b = [text(90, 120, "IIT Delhi · systems coursework", 30, MUTED, 500, MONO)]
    tw, th, gap = 450, 320, 35
    for i, (h, d, lang, col) in enumerate(tiles):
        x = 90 + (i % 3) * (tw + gap)
        y = 170 + (i // 3) * (th + gap)
        b.append(panel(x, y, tw, th, 24))
        b.append(text(x + 34, y + 100, h, 64, col, 700))
        words, line, lines = d.split(), "", []
        for w in words:
            if len(line) + len(w) > 26:
                lines.append(line)
                line = w
            else:
                line = (line + " " + w).strip()
        lines.append(line)
        for k, ln in enumerate(lines):
            b.append(text(x + 34, y + 165 + k * 36, ln, 26, TEXT, 500))
        b.append(text(x + 34, y + th - 34, lang, 20, MUTED, 500, MONO))
    return frame("\n".join(b), GREEN)


def arrow(x1, y, x2, col=MUTED):
    return (f'<path d="M{x1} {y} H{x2 - 4}" stroke="{col}" stroke-width="3"/>'
            f'<path d="M{x2 - 14} {y - 10} L{x2} {y} L{x2 - 14} {y + 10}" fill="none" stroke="{col}" stroke-width="3"/>')


def chip(x, y, label, col, size=24, h=60, pad=26, fill_op=".14"):
    w = pad * 2 + len(label) * size * 0.56
    return (f'<rect x="{x}" y="{y}" width="{w:.0f}" height="{h}" rx="14" fill="{col}" fill-opacity="{fill_op}" stroke="{col}" stroke-width="2"/>'
            + text(x + w / 2, y + h / 2 + size * 0.36, label, size, TEXT, 600, SANS, "middle")), w


def stat_row(stats, y=730, x0=90, total=1420, h=110):
    out = []
    n = len(stats)
    bw = (total - (n - 1) * 22) / n
    for i, (v, l) in enumerate(stats):
        bx = x0 + i * (bw + 22)
        out.append(panel(bx, y, bw, h, 18))
        out.append(text(bx + 26, y + 52, v, 38, TEXT, 700))
        out.append(text(bx + 26, y + 88, l, 19, MUTED, 400))
    return "\n".join(out)


# ---------------------------------------------------------------- local llm
def local_llm():
    b = [panel(90, 80, 760, 600, 26)]
    b.append(text(130, 140, "Tiny Storyteller · 31M", 22, MUTED, 500, MONO))
    words = ("Once upon a time, there was a little girl named Mia who found a shiny key. "
             "She was very happy and excited to find the key. She walked around her house and searched in her room.").split()
    shade = {"excited": AMBER, "walked": CORAL, "searched": CORAL, "room.": AMBER, "shiny": AMBER}
    size, cw_ = 29, 29 * 0.6
    x, y = 130, 215
    for k, w in enumerate(words):
        wd = len(w) * cw_
        if x + wd > 815:
            x, y = 130, y + 60
        col = shade.get(w)
        if col:
            b.append(f'<rect x="{x - 5:.0f}" y="{y - 31}" width="{wd + 10:.0f}" height="44" rx="7" fill="{col}" fill-opacity=".2"/>')
            b.append(f'<rect x="{x - 5:.0f}" y="{y + 9}" width="{wd + 10:.0f}" height="3" fill="{col}"/>')
        b.append(text(x, y, w, size, TEXT if k > 13 else MUTED, 500, MONO))
        x += wd + cw_
    b.append(f'<rect x="{x:.0f}" y="{y - 28}" width="16" height="36" fill="{AMBER}"/>')
    # scaling chart, real points from the project
    cx, cy, cw, ch = 890, 80, 620, 600
    b.append(panel(cx, cy, cw, ch, 26))
    b.append(text(cx + 36, cy + 60, "Scaling, bits per byte", 22, MUTED, 500, MONO))
    pts = [(1.3, .699), (3.4, .644), (7.4, .615), (11, .603), (19, .590), (31, .581)]
    lx = lambda p: cx + 70 + (math.log10(p) - math.log10(1.3)) / (math.log10(31) - math.log10(1.3)) * (cw - 150)
    ly = lambda v: cy + 130 + (0.705 - v) / (0.705 - 0.575) * (ch - 220)
    for g in (0.70, 0.65, 0.60):
        b.append(f'<line x1="{cx + 50}" y1="{ly(g):.0f}" x2="{cx + cw - 40}" y2="{ly(g):.0f}" stroke="{LINE}" stroke-dasharray="4 8"/>')
        b.append(text(cx + 46, ly(g) - 8, f"{g:.2f}", 16, MUTED, 400, MONO, "end"))
    b.append(f'<polyline points="{" ".join(f"{lx(p):.0f},{ly(v):.0f}" for p, v in pts)}" fill="none" stroke="{BLUE}" stroke-width="5" stroke-linejoin="round"/>')
    for p, v in pts:
        b.append(f'<circle cx="{lx(p):.0f}" cy="{ly(v):.0f}" r="9" fill="{BLUE}" stroke="{PANEL}" stroke-width="3"/>')
        b.append(text(lx(p), ly(v) - 22, f"{p:g}M", 17, TEXT, 600, MONO, "middle"))
    b.append(text(cx + cw - 40, cy + ch - 34, "1.3M to 31M parameters", 18, MUTED, 400, MONO, "end"))
    b.append(stat_row([("31M", "parameters, from scratch"), ("0.58", "bits per byte, from 1.26"), ("1.7×", "MLX faster than PyTorch"), ("100+", "experiments, predicted first")]))
    return frame("\n".join(b), BLUE)


# ---------------------------------------------------------------- yantramitra
def yantramitra():
    b = []
    mx, my = 300, 330
    for r, op in [(210, .05), (165, .09), (122, .16)]:
        b.append(f'<circle cx="{mx}" cy="{my}" r="{r}" fill="{BLUE}" fill-opacity="{op}"/>')
    b.append(f'<circle cx="{mx}" cy="{my}" r="84" fill="{BLUE}"/>')
    b.append(f'<rect x="{mx - 18}" y="{my - 48}" width="36" height="62" rx="18" fill="#fff"/>')
    b.append(f'<path d="M{mx - 34} {my - 2} a34 34 0 0 0 68 0" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>')
    b.append(f'<line x1="{mx}" y1="{my + 32}" x2="{mx}" y2="{my + 50}" stroke="#fff" stroke-width="6" stroke-linecap="round"/>')
    for k in range(26):
        hgt = 14 + 46 * abs(math.sin(k * 0.9) * math.cos(k * 0.33))
        b.append(f'<rect x="{170 + k * 10}" y="{600 - hgt / 2:.0f}" width="5" height="{hgt:.0f}" rx="2.5" fill="{BLUE}" fill-opacity=".8"/>')
    b.append(text(mx, 665, "Listening · Telugu", 22, MUTED, 500, MONO, "middle"))
    # conversation
    x0 = 600
    b.append(f'<rect x="{x0 + 200}" y="90" width="710" height="96" rx="22" fill="{BLUE}"/>')
    b.append(text(x0 + 230, 130, "Kiln ID fan lo vibration ekkuva undi,", 26, "#fff", 500))
    b.append(text(x0 + 230, 166, "last time em chesaru?", 26, "#fff", 500))
    b.append(panel(x0, 210, 780, 132, 22))
    b.append(text(x0 + 30, 254, "Present vibration 6.58 mm/s, alarm limit paar ayindi.", 26, TEXT, 500))
    b.append(text(x0 + 30, 292, "Last time impeller clean chesi trim balance chesaru.", 24, MUTED, 400))
    b.append(text(x0 + 30, 326, "Source: WO-48213 · impeller cleaned, trim balanced", 18, AMBER, 500, MONO))
    b.append(f'<rect x="{x0 + 560}" y="366" width="350" height="64" rx="20" fill="{BLUE}"/>')
    b.append(text(x0 + 735, 407, "Work order bana do.", 26, "#fff", 500, SANS, "middle"))
    b.append(f'<rect x="{x0}" y="456" width="910" height="200" rx="22" fill="{PANEL}" stroke="{GREEN}" stroke-width="3"/>')
    b.append(text(x0 + 32, 506, "WO-51878 · OPEN", 24, GREEN, 700, MONO))
    b.append(text(x0 + 32, 556, "Replace DE bearing, Kiln-2 ID fan", 34, TEXT, 700))
    b.append(text(x0 + 32, 600, "Read back, confirmed by voice, verified against the maintenance API", 22, MUTED, 400))
    b.append(text(x0 + 878, 506, "✓ verified", 22, GREEN, 600, MONO, "end"))
    b.append(stat_row([("26/27", "voice tests passed in plant noise"), ("1.8 s", "to first spoken word"), ("5", "languages, code-mixed"), ("3/3", "interruptions handled")], y=730))
    return frame("\n".join(b), BLUE)


# ---------------------------------------------------------------- vayu
def vayu():
    b = [panel(90, 80, 430, 600, 26)]
    b.append(text(130, 140, "Cities · AQI", 22, MUTED, 500, MONO))
    cities = [("Delhi", 158, CORAL), ("Jakarta", 127, "#ff9f43"), ("Mumbai", 110, "#ff9f43"), ("Bangkok", 100, AMBER), ("Manila", 93, AMBER), ("Bengaluru", 91, AMBER)]
    y = 200
    for n, v, col in cities:
        b.append(text(130, y, n, 28, TEXT, 500))
        b.append(f'<rect x="{410}" y="{y - 32}" width="74" height="44" rx="10" fill="{col}"/>')
        b.append(text(447, y - 2, str(v), 24, "#17130a", 700, SANS, "middle"))
        y += 78
    px, pw = 560, 950
    b.append(panel(px, 80, pw, 600, 26))
    b.append(f'<circle cx="{px + 120}" cy="210" r="78" fill="none" stroke="{LINE}" stroke-width="14"/>')
    circ = 2 * math.pi * 78
    b.append(f'<circle cx="{px + 120}" cy="210" r="78" fill="none" stroke="{CORAL}" stroke-width="14" stroke-dasharray="{circ * .63:.0f} {circ:.0f}" transform="rotate(-90 {px + 120} 210)" stroke-linecap="round"/>')
    b.append(text(px + 120, 222, "158", 46, CORAL, 700, SANS, "middle"))
    b.append(text(px + 120, 254, "Unhealthy", 18, MUTED, 500, SANS, "middle"))
    b.append(text(px + 240, 180, "Delhi: limit outdoor activity", 34, TEXT, 700))
    b.append(text(px + 240, 222, "Avoid outdoor exertion and keep windows closed.", 24, MUTED, 400))
    b.append(text(px + 240, 256, "Forecast peak: AQI 218 around 08:30.", 24, MUTED, 400))
    # history + forecast curve (illustration)
    gx, gy, gw, gh = px + 50, 330, pw - 100, 290
    hist, fc = [], []
    for k in range(70):
        v = 120 + 40 * math.sin(k / 4.5) + 25 * math.sin(k / 1.7 + 1)
        hist.append((gx + k * (gw * .72 / 69), gy + gh - (v - 40) / 200 * gh))
    for k in range(25):
        v = 150 + 45 * math.sin(k / 5 + 2)
        fc.append((gx + gw * .72 + k * (gw * .28 / 24), gy + gh - (v - 40) / 200 * gh))
    band_top = " ".join(f"{x:.0f},{y - 18 - k * 1.6:.0f}" for k, (x, y) in enumerate(fc))
    band_bot = " ".join(f"{x:.0f},{y + 18 + k * 1.6:.0f}" for k, (x, y) in reversed(list(enumerate(fc))))
    b.append(f'<polygon points="{band_top} {band_bot}" fill="{BLUE}" fill-opacity=".16"/>')
    b.append(f'<polyline points="{" ".join(f"{x:.0f},{y:.0f}" for x, y in hist)}" fill="none" stroke="#38d9f5" stroke-width="3.5"/>')
    b.append(f'<polyline points="{" ".join(f"{x:.0f},{y:.0f}" for x, y in fc)}" fill="none" stroke="{BLUE}" stroke-width="3.5" stroke-dasharray="10 8"/>')
    b.append(f'<line x1="{gx + gw * .72:.0f}" y1="{gy - 10}" x2="{gx + gw * .72:.0f}" y2="{gy + gh}" stroke="{MUTED}" stroke-dasharray="4 6"/>')
    b.append(text(gx, gy + gh + 34, "7-day history", 18, MUTED, 400, MONO))
    b.append(text(gx + gw, gy + gh + 34, "24 h forecast", 18, BLUE, 600, MONO, "end"))
    b.append(stat_row([("6", "cities, 12 stations"), ("24 h", "forecast with confidence band"), ("MAD", "z-score episode detection"), ("< 1 s", "question to decision")], y=730))
    return frame("\n".join(b), CORAL)


# ---------------------------------------------------------------- campaign agent
def campaign():
    b = []
    b.append(panel(90, 250, 250, 170, 22))
    b.append(text(215, 320, "Budget", 30, TEXT, 700, SANS, "middle"))
    b.append(text(215, 360, "request", 30, TEXT, 700, SANS, "middle"))
    b.append(arrow(345, 335, 420))
    b.append(f'<rect x="425" y="120" width="560" height="430" rx="26" fill="{PANEL}" stroke="#d97757" stroke-width="3"/>')
    b.append(text(465, 180, "Claude agent loop", 34, TEXT, 700))
    b.append(text(465, 216, "reads data as of the cutoff date", 20, MUTED, 400, MONO))
    tools = ["get_brief", "query_metrics", "list_ads", "ab_results", "inspect_image", "video_frames", "placements", "limits", "pending", "budget_caps", "creatives", "submit_plan"]
    for k, t in enumerate(tools):
        tx, ty = 465 + (k % 3) * 170, 250 + (k // 3) * 66
        b.append(f'<rect x="{tx}" y="{ty}" width="156" height="50" rx="12" fill="{BG}" stroke="{LINE}" stroke-width="2"/>')
        b.append(text(tx + 78, ty + 32, t, 16, "#d97757" if t == "submit_plan" else MUTED, 500, MONO, "middle"))
    b.append(arrow(990, 335, 1065))
    b.append(panel(1070, 160, 440, 150, 22))
    b.append(text(1100, 222, "Plan validator", 30, TEXT, 700))
    b.append(text(1100, 262, "repair loop · rule-based fallback", 20, MUTED, 400, MONO))
    b.append(f'<path d="M1290 315 V365" stroke="{MUTED}" stroke-width="3"/><path d="M1280 352 L1290 366 L1300 352" fill="none" stroke="{MUTED}" stroke-width="3"/>')
    b.append(panel(1070, 370, 440, 150, 22))
    b.append(text(1100, 432, "Evaluator", 30, TEXT, 700))
    b.append(text(1100, 472, "evidence · reasoning · LLM judge", 20, MUTED, 400, MONO))
    b.append(text(90, 640, "HackerRank Orchestrate · December 2026", 26, MUTED, 500, MONO))
    b.append(stat_row([("500", "budget requests"), ("12", "agent tools"), ("37/37", "sample allocations"), ("270/270", "sample metrics")], y=700, h=120))
    return frame("\n".join(b), "#d97757")


# ---------------------------------------------------------------- notes
def notes():
    b = []
    spines = [("Systems", BLUE), ("System design", AMBER), ("Data structures", GREEN), ("AI and ML", VIOLET), ("Data", CORAL),
              ("Infrastructure", BLUE), ("Dev practices", GREEN), ("Foundations", AMBER), ("Behavioral", VIOLET)]
    x = 100
    for k, (t, col) in enumerate(spines):
        w = 82 + (k % 3) * 10
        h = 560 + (k % 4) * 30
        y = 760 - h
        b.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="10" fill="{col}" fill-opacity=".16" stroke="{col}" stroke-width="2"/>')
        b.append(f'<rect x="{x}" y="{y + 30}" width="{w}" height="6" fill="{col}" fill-opacity=".7"/>')
        b.append(text(x + w / 2 + 9, y + 70, t, 26, TEXT, 600, SANS, "start", f'transform="rotate(90 {x + w / 2 + 9} {y + 70})"'))
        x += w + 16
    b.append(f'<rect x="90" y="760" width="{x - 80}" height="14" rx="4" fill="{LINE}"/>')
    sx = 1110
    for k, (v, l) in enumerate([("1,200+", "pages, bookmarked by topic"), ("38", "editions"), ("240+", "flashcards")]):
        y = 230 + k * 190
        b.append(text(sx, y, v, 92, TEXT, 700))
        b.append(text(sx + 4, y + 44, l, 26, MUTED, 400))
    b.append(text(sx, 120, "Typeset in LaTeX", 24, AMBER, 600, MONO))
    return frame("\n".join(b), VIOLET)


# ---------------------------------------------------------------- virtual try-on
def tryon():
    b = []
    def field(x, y, w, h, bend, col):
        out = [panel(x, y, w, h, 22)]
        for i in range(6):
            for j in range(7):
                px, py = x + 40 + i * (w - 80) / 5, y + 40 + j * (h - 80) / 6
                ang = math.sin(i * .7 + j * .4) * bend
                dx, dy = 22 * math.cos(ang), 22 * math.sin(ang)
                out.append(f'<line x1="{px - dx:.0f}" y1="{py - dy:.0f}" x2="{px + dx:.0f}" y2="{py + dy:.0f}" stroke="{col}" stroke-width="3" stroke-linecap="round"/>')
                out.append(f'<circle cx="{px + dx:.0f}" cy="{py + dy:.0f}" r="4" fill="{col}"/>')
        return "\n".join(out)
    b.append(field(90, 110, 420, 440, 1.3, CORAL))
    b.append(text(300, 600, "Warped garment features", 24, MUTED, 500, SANS, "middle"))
    b.append(arrow(530, 330, 640))
    b.append(f'<rect x="650" y="250" width="300" height="160" rx="24" fill="{BLUE}" fill-opacity=".16" stroke="{BLUE}" stroke-width="3"/>')
    b.append(text(800, 345, "AdaIN", 52, TEXT, 700, SANS, "middle"))
    b.append(arrow(960, 330, 1070))
    b.append(field(1080, 110, 420, 440, 0.35, GREEN))
    b.append(text(1290, 600, "Refined garment features", 24, MUTED, 500, SANS, "middle"))
    b.append(panel(90, 660, 1410, 150, 22))
    b.append(text(800, 752, "AdaIN(x, y) = σ(y) · (x − μ(x)) / σ(x) + μ(y)", 40, TEXT, 500, "Georgia,'Times New Roman',serif", "middle"))
    return frame("\n".join(b), GREEN)


# ---------------------------------------------------------------- maze game
def maze():
    random.seed(11)
    cols, rows, cell = 24, 13, 50
    ox, oy = 100, 110
    walls = {(c, r): [True, True, True, True] for c in range(cols) for r in range(rows)}  # N E S W
    seen, stack = {(0, 0)}, [(0, 0)]
    while stack:
        c, r = stack[-1]
        nb = [(c, r - 1, 0, 2), (c + 1, r, 1, 3), (c, r + 1, 2, 0), (c - 1, r, 3, 1)]
        nb = [n for n in nb if 0 <= n[0] < cols and 0 <= n[1] < rows and (n[0], n[1]) not in seen]
        if not nb:
            stack.pop()
            continue
        nc, nr, d, od = random.choice(nb)
        walls[(c, r)][d] = False
        walls[(nc, nr)][od] = False
        seen.add((nc, nr))
        stack.append((nc, nr))
    b = [f'<rect x="{ox - 20}" y="{oy - 20}" width="{cols * cell + 40}" height="{rows * cell + 40}" rx="22" fill="{PANEL}" stroke="{LINE}" stroke-width="2"/>']
    segs = []
    for (c, r), w in walls.items():
        x, y = ox + c * cell, oy + r * cell
        if w[0]: segs.append(f"M{x} {y}h{cell}")
        if w[1]: segs.append(f"M{x + cell} {y}v{cell}")
        if w[2]: segs.append(f"M{x} {y + cell}h{cell}")
        if w[3]: segs.append(f"M{x} {y}v{cell}")
    b.append(f'<path d="{"".join(segs)}" stroke="#3a4356" stroke-width="5" stroke-linecap="round"/>')
    # a few campus spots
    for (c, r, col) in [(5, 3, GREEN), (11, 8, AMBER), (18, 2, VIOLET), (20, 10, CORAL), (8, 11, BLUE)]:
        b.append(f'<rect x="{ox + c * cell + 9}" y="{oy + r * cell + 9}" width="{cell - 18}" height="{cell - 18}" rx="6" fill="{col}" fill-opacity=".35"/>')
    b.append(f'<circle cx="{ox + cell / 2}" cy="{oy + cell / 2}" r="15" fill="{AMBER}"/>')
    b.append(f'<circle cx="{ox + (cols - .5) * cell}" cy="{oy + (rows - .5) * cell}" r="15" fill="{BLUE}"/>')
    b.append(text(ox, 820, "Player 1", 24, AMBER, 700, MONO))
    b.append(text(ox + 160, 820, "vs", 24, MUTED, 500, MONO))
    b.append(text(ox + 210, 820, "Player 2", 24, BLUE, 700, MONO))
    b.append(text(ox + cols * cell, 820, "IIT Delhi campus · C++ · SDL2 · sockets", 24, MUTED, 500, MONO, "end"))
    return frame("\n".join(b), AMBER)


# ---------------------------------------------------------------- curriculum to video
def video():
    b = []
    steps = [("scenes.py", BLUE), ("Gemini TTS", VIOLET), ("HTML + SVG", AMBER), ("HyperFrames", GREEN), ("MP4", CORAL)]
    x = 100
    for k, (t, col) in enumerate(steps):
        c, w = chip(x, 100, t, col, 26, 70)
        b.append(c)
        x += w
        if k < len(steps) - 1:
            b.append(arrow(x + 10, 135, x + 52))
            x += 62
    # film strip of scenes
    fy = 230
    b.append(f'<rect x="90" y="{fy}" width="1420" height="330" rx="20" fill="#0a0c11" stroke="{LINE}" stroke-width="2"/>')
    for k in range(34):
        b.append(f'<rect x="{110 + k * 41.5:.0f}" y="{fy + 14}" width="22" height="14" rx="3" fill="{LINE}"/>')
        b.append(f'<rect x="{110 + k * 41.5:.0f}" y="{fy + 302}" width="22" height="14" rx="3" fill="{LINE}"/>')
    scenes = ["OPERATING SYSTEMS", "Processes", "Paging", "Scheduling"]
    for k, t in enumerate(scenes):
        sx = 120 + k * 345
        b.append(f'<rect x="{sx}" y="{fy + 46}" width="320" height="238" rx="12" fill="{PANEL}" stroke="{LINE}" stroke-width="2"/>')
        if k == 0:
            b.append(text(sx + 160, fy + 160, t, 26, TEXT, 800, SANS, "middle"))
            b.append(f'<rect x="{sx + 110}" y="{fy + 180}" width="100" height="4" rx="2" fill="{BLUE}"/>')
        else:
            b.append(text(sx + 24, fy + 86, t, 22, BLUE, 600))
            for j in range(4):
                b.append(f'<rect x="{sx + 24}" y="{fy + 110 + j * 40}" width="80" height="28" rx="6" fill="none" stroke="{BLUE}" stroke-opacity=".7" stroke-width="2"/>')
                b.append(f'<rect x="{sx + 216}" y="{fy + 110 + ((j + k) % 4) * 40}" width="80" height="28" rx="6" fill="none" stroke="{GREEN}" stroke-opacity=".7" stroke-width="2"/>')
                b.append(f'<line x1="{sx + 104}" y1="{fy + 124 + j * 40}" x2="{sx + 216}" y2="{fy + 124 + ((j + k) % 4) * 40}" stroke="{MUTED}" stroke-opacity=".6" stroke-width="2"/>')
    # narration waveform
    for k in range(140):
        hgt = 8 + 60 * abs(math.sin(k * .37) * math.sin(k * .11 + 1))
        b.append(f'<rect x="{100 + k * 10}" y="{625 - hgt / 2:.0f}" width="5" height="{hgt:.0f}" rx="2.5" fill="{VIOLET}" fill-opacity=".75"/>')
    b.append(stat_row([("42", "animated scenes"), ("~10 min", "1080p at 30 fps"), ("8", "narration parts"), ("0", "stock footage")], y=700, h=120))
    return frame("\n".join(b), BLUE)


# ---------------------------------------------------------------- llm serve
def llm_serve():
    random.seed(3)
    b = [panel(90, 80, 760, 600, 26)]
    b.append(text(130, 140, "Continuous batching · 8 seats", 22, MUTED, 500, MONO))
    # each row is a seat, each block one answer (illustration)
    cols = [AMBER, BLUE, GREEN, VIOLET, CORAL]
    for r in range(8):
        y, x, k = 185 + r * 54, 190, r
        b.append(text(130, y + 26, str(r + 1), 20, MUTED, 500, MONO))
        while x < 800:
            w = min(random.randint(70, 230), 810 - x)
            if w > 24:
                b.append(f'<rect x="{x}" y="{y}" width="{w - 6}" height="38" rx="9" fill="{cols[k % 5]}" fill-opacity=".85"/>')
            x, k = x + w, k + 1
    b.append(text(190, 648, "a seat is filled the moment it is free", 20, MUTED, 400, MONO))
    # tokens per second, 192 people at once, same memory
    cx, cy, cw, ch = 890, 80, 620, 600
    b.append(panel(cx, cy, cw, ch, 26))
    b.append(text(cx + 36, cy + 60, "Tokens/s, 192 people at once", 22, MUTED, 500, MONO))
    for i, (name, v, col) in enumerate([("llm-serve", 302, AMBER), ("vLLM, same memory", 628, BLUE)]):
        y = cy + 150 + i * 170
        b.append(text(cx + 36, y, name, 28, TEXT, 600))
        b.append(f'<rect x="{cx + 36}" y="{y + 24}" width="{v / 628 * 430:.0f}" height="66" rx="12" fill="{col}"/>')
        b.append(text(cx + 36 + v / 628 * 430 + 18, y + 71, str(v), 38, col, 700))
    b.append(text(cx + 36, cy + ch - 80, "Tesla T4 · Qwen3-0.6B", 20, MUTED, 400, MONO))
    b.append(text(cx + 36, cy + ch - 46, "same memory for conversations", 20, MUTED, 400, MONO))
    b.append(stat_row([("48%", "of vLLM's speed when full"), ("~650", "lines of Python"), ("1.8×", "from continuous batching"), ("≤ 32 s", "to recover from failures")]))
    return frame("\n".join(b), AMBER)


# ---------------------------------------------------------------- vllm pull request
def vllm_pr():
    line = "WARNING Attempted to load weight model.layers.{}.{} with dtype bfloat16 into float16"
    names = ["self_attn.q_proj.weight", "self_attn.k_proj.weight", "mlp.up_proj.weight", "mlp.down_proj.weight", "input_layernorm.weight"]
    b = [window(90, 70, 1420, 340, "before: 171 warnings")]
    for i in range(7):
        b.append(text(130, 175 + i * 32, line.format(i // 5, names[i % 5]), 21, CORAL, 400, MONO, extra=f'fill-opacity="{1 - i * .12:.2f}"'))
    b.append(window(90, 440, 1420, 250, "after: 2 warnings"))
    b.append(text(130, 550, "WARNING Attempted to load 170 weight(s) with dtype bfloat16 into float16 in Qwen3Model", 23, GREEN, 500, MONO))
    b.append(text(130, 596, "WARNING Attempted to load 1 weight(s) with dtype bfloat16 into float16 in Qwen3ForCausalLM", 23, GREEN, 500, MONO))
    b.append(text(130, 650, "the full list stays available in debug mode", 20, MUTED, 400, MONO))
    b.append(stat_row([("171 → 2", "warnings at startup"), ("1 file", "+32 / -10 lines"), ("24 of 24", "test answers identical"), ("Open", "pull request, in review")]))
    return frame("\n".join(b), GREEN)


# ---------------------------------------------------------------- faultline
def faultline():
    b = [window(90, 80, 760, 600, "live incident")]
    b.append(text(130, 215, "Buying is failing", 52, CORAL, 700))
    b.append(text(130, 262, "noticed 6 s after it broke", 22, MUTED, 400, MONO))
    b.append(text(130, 340, "Most likely cause", 24, MUTED, 500))
    b.append(text(130, 384, "A wrong setting in the database", 36, TEXT, 600))
    b.append(panel(130, 425, 680, 140, 16, BG))
    b.append(text(158, 470, "evidence · orders ERROR", 20, MUTED, 500, MONO))
    b.append(text(158, 505, "cannot execute INSERT in a", 23, AMBER, 500, MONO))
    b.append(text(158, 537, "read-only transaction", 23, AMBER, 500, MONO))
    b.append(text(130, 630, "Rules unsure, so the AI was asked. A person decides.", 22, MUTED, 400))
    # one square per incident, right answers first
    b.append(panel(890, 80, 620, 600, 26))
    b.append(text(926, 140, "Right answers, 25 fresh incidents", 22, MUTED, 500, MONO))
    for i, (name, n, col) in enumerate([("Rules", 14, BLUE), ("AI", 18, VIOLET), ("Rules first", 19, GREEN)]):
        x = 926 + i * 190
        b.append(text(x, 222, name, 28, TEXT, 600))
        for k in range(25):
            fill, op = (col, ".9") if k < n else (LINE, "1")
            b.append(f'<rect x="{x + k % 5 * 33}" y="{260 + k // 5 * 50}" width="27" height="42" rx="6" fill="{fill}" fill-opacity="{op}"/>')
        b.append(text(x, 580, f"{n * 4}%", 50, col, 700))
    b.append(text(926, 640, "rules first, AI only when unsure", 20, MUTED, 400, MONO))
    b.append(stat_row([("55", "test incidents"), ("14", "kinds of fault"), ("64%", "fewer AI investigations"), ("4 to 17 s", "to notice")]))
    return frame("\n".join(b), CORAL)


# ---------------------------------------------------------------- raft-kv
def raft_kv():
    b = [panel(90, 80, 760, 600, 26)]
    b.append(text(130, 140, "The network splits in two", 22, MUTED, 500, MONO))
    # five servers and their logs, the split between the third and the fourth (illustration)
    for i, (name, role, n) in enumerate([("s1", "follows", 11), ("s3", "follows", 11), ("s4", "leader", 11), ("s2", "old leader", 7), ("s5", "follows", 7)]):
        y, col = 175 + i * 92 + (26 if i > 2 else 0), {"leader": GREEN, "old leader": AMBER}.get(role, LINE)
        b.append(panel(130, y, 680, 74, 14, BG, col))
        b.append(text(152, y + 34, name, 24, TEXT, 600, MONO))
        b.append(text(152, y + 58, role, 16, MUTED, 400, MONO))
        for k in range(n):
            new = i > 2 and k == n - 1
            b.append(f'<rect x="{290 + k * 45}" y="{y + 17}" width="38" height="40" rx="8" fill="{CORAL if new else GREEN}" fill-opacity="{1 if new else .85}"/>')
    b.append(f'<line x1="130" y1="459" x2="810" y2="459" stroke="{CORAL}" stroke-width="4" stroke-dasharray="16 12"/>')
    # one square per planted bug
    b.append(panel(890, 80, 620, 600, 26))
    b.append(text(926, 140, "238 bugs planted in its own code", 22, MUTED, 500, MONO))
    for k in range(238):
        fill, op = (GREEN, ".85") if k < 192 else (LINE, "1")
        b.append(f'<rect x="{926 + k % 20 * 27.5:.1f}" y="{172 + k // 20 * 30}" width="22" height="24" rx="5" fill="{fill}" fill-opacity="{op}"/>')
    b.append(text(926, 592, "192 caught", 40, GREEN, 700))
    b.append(text(926, 640, "the other 46 seem to do no harm", 20, MUTED, 400, MONO))
    b.append(stat_row([("40,000×", "faster than real time"), ("0 of 10,000", "pretend worlds wrong"), ("1,994 vs 2,224", "writes/s against etcd"), ("1.35 s", "to replace a dead leader")]))
    return frame("\n".join(b), GREEN)


ALL = [("trading", trading), ("shipgate", shipgate), ("insiderpulse", insiderpulse), ("saathi", saathi), ("cs-lab", cslab),
       ("coursework", coursework), ("local-llm", local_llm), ("llm-serve", llm_serve), ("raft-kv", raft_kv), ("faultline", faultline), ("vllm-pr", vllm_pr), ("yantramitra", yantramitra), ("vayu", vayu), ("campaign-agent", campaign),
       ("notes", notes), ("virtual-try-on", tryon), ("maze-game", maze), ("curriculum-to-video", video)]

for name, fn in ALL:
    with open(os.path.join(OUT, name + ".svg"), "w") as f:
        f.write(fn())
    print("wrote", name)
