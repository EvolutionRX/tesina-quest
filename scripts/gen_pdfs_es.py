"""Genera apuntes de estudio en español (PDF) por nodo + compendio completo.

Los PDFs originales en ingles se renombran a nodo-XX-original.pdf.
"""
import json
from pathlib import Path
from fpdf import FPDF
from fpdf.enums import XPos, YPos

SP = Path(__file__).parent  # correr: npx esbuild scripts/export-entry.ts --bundle --platform=node --format=cjs --outfile=scripts/export.cjs && node scripts/export.cjs scripts/content.json && python scripts/gen_pdfs_es.py
OUT = SP.parent / "public" / "papers"
FONTS = Path(r"C:\Windows\Fonts")

content = json.loads((SP / "content.json").read_text(encoding="utf-8"))
levels = {l["id"]: l for l in content["levels"]}
study = {int(k): v for k, v in content["study"].items()}

INK = (16, 16, 18)
GRAY = (95, 95, 102)
LIGHT = (217, 217, 212)
RED = (200, 16, 46)


class ApuntePDF(FPDF):
    def __init__(self):
        super().__init__(format="A4")
        self.add_font("Segoe", "", str(FONTS / "segoeui.ttf"))
        self.add_font("Segoe", "B", str(FONTS / "segoeuib.ttf"))
        self.add_font("Segoe", "I", str(FONTS / "segoeuii.ttf"))
        self.add_font("Mono", "", str(FONTS / "consola.ttf"))
        self.add_font("Mono", "B", str(FONTS / "consolab.ttf"))
        self.set_margins(22, 20, 22)
        self.set_auto_page_break(True, margin=22)

    def mc(self, h, text, align="L"):
        """multi_cell que siempre vuelve al margen izquierdo."""
        self.set_x(self.l_margin)
        self.multi_cell(0, h, text, align=align, new_x=XPos.LMARGIN, new_y=YPos.NEXT)

    def footer(self):
        self.set_y(-16)
        self.set_font("Mono", "", 7.5)
        self.set_text_color(*GRAY)
        self.cell(0, 5, "TESINA//QUEST - ARCHIVO DE CONOCIMIENTO", align="L")
        self.cell(0, 5, f"{self.page_no()}", align="R")

    def micro(self, text, color=GRAY):
        self.set_font("Mono", "B", 8)
        self.set_text_color(*color)
        self.mc(4.5, text.upper())

    def hairline(self):
        self.set_draw_color(*LIGHT)
        self.set_line_width(0.2)
        y = self.get_y() + 1.5
        self.line(22, y, 188, y)
        self.set_y(y + 3)

    def node_header(self, level):
        self.micro(f"{level['codename']}  -  APUNTE DE ESTUDIO EN ESPAÑOL")
        self.ln(1)
        self.set_font("Segoe", "B", 17)
        self.set_text_color(*INK)
        self.mc(8, level["paperTitle"])
        self.set_font("Segoe", "", 10)
        self.set_text_color(*GRAY)
        self.mc(5.5, f"{level['paperAuthors']}  ·  {level['topic']}")
        if not level["paperUrl"].startswith("local://"):
            self.set_font("Mono", "", 8)
            self.mc(5, level["paperUrl"])
        self.ln(2)
        self.hairline()

    def section(self, index, heading, paragraphs):
        if self.get_y() > 240:
            self.add_page()
        self.ln(3)
        self.micro(f"§{index}")
        self.set_font("Segoe", "B", 12.5)
        self.set_text_color(*INK)
        self.mc(6.5, heading)
        self.ln(1)
        self.set_font("Segoe", "", 10.5)
        self.set_text_color(45, 45, 50)
        for paragraph in paragraphs:
            self.mc(5.6, paragraph)
            self.ln(1.5)

    def quiz_annex(self, level):
        self.add_page()
        self.micro("ANEXO - AUTOEVALUACIÓN (RESPUESTAS AL FINAL DE CADA PREGUNTA)")
        self.ln(2)
        for i, q in enumerate(level["quiz"], 1):
            if self.get_y() > 235:
                self.add_page()
            self.set_font("Segoe", "B", 10.5)
            self.set_text_color(*INK)
            self.mc(5.6, f"{i}. {q['question']}")
            self.set_font("Segoe", "", 10)
            self.set_text_color(45, 45, 50)
            for j, option in enumerate(q["options"]):
                marker = chr(65 + j)
                self.mc(5.2, f"    {marker}) {option}")
            self.set_font("Segoe", "I", 9.5)
            self.set_text_color(*GRAY)
            correct = chr(65 + q["correctIndex"])
            self.mc(5.2, f"    Respuesta: {correct}. {q['explanation']}")
            self.ln(2.5)

    def glossary_annex(self, terms, title="ANEXO - GLOSARIO DEL NODO"):
        if not terms:
            return
        self.add_page()
        self.micro(title)
        self.ln(2)
        for term in terms:
            if self.get_y() > 250:
                self.add_page()
            self.set_font("Segoe", "B", 10)
            self.set_text_color(*INK)
            self.write(5.4, term["es"])
            self.set_font("Mono", "", 8.5)
            self.set_text_color(*GRAY)
            self.write(5.4, f"   {term['en']}")
            self.ln(5.4)
            self.set_font("Segoe", "", 9.5)
            self.set_text_color(45, 45, 50)
            self.mc(5, term["definition"])
            self.ln(1.2)


def build_node_pdf(level_id):
    level = levels[level_id]
    sections = study[level_id]
    pdf = ApuntePDF()
    pdf.add_page()
    pdf.node_header(level)
    for i, section in enumerate(sections, 1):
        pdf.section(i, section["heading"], section["paragraphs"])
    pdf.quiz_annex(level)
    pdf.glossary_annex(level["terms"])
    out = OUT / f"nodo-{level_id:02d}.pdf"
    pdf.output(str(out))
    return out, len(pdf.pages)


# 1. Renombrar los extractos originales en ingles.
for level_id in range(10):
    src = OUT / f"nodo-{level_id:02d}.pdf"
    dst = OUT / f"nodo-{level_id:02d}-original.pdf"
    if src.exists() and not dst.exists():
        src.rename(dst)

# 2. Generar apuntes en espanol por nodo.
for level_id in sorted(study.keys()):
    out, pages = build_node_pdf(level_id)
    assert pages <= 30, f"nodo {level_id} excede 30 paginas ({pages})"
    print(f"{out.name}: {pages} paginas, {out.stat().st_size // 1024} KB")

# 3. Compendio completo.
comp = ApuntePDF()
comp.add_page()
comp.ln(30)
comp.set_font("Mono", "B", 11)
comp.set_text_color(*GRAY)
comp.cell(0, 8, "TESINA//QUEST", align="C")
comp.ln(12)
comp.set_font("Segoe", "B", 26)
comp.set_text_color(*INK)
comp.multi_cell(0, 12, "Compendio de Estudio\nSistemas Multi-Agente y LLMs", align="C")
comp.ln(4)
comp.set_font("Segoe", "", 11)
comp.set_text_color(*GRAY)
comp.multi_cell(
    0, 6,
    "Apuntes en español de los 11 nodos: la guía de Wooldridge, nueve papers de arXiv "
    "y la síntesis final, con autoevaluaciones y glosario bilingüe completo.",
    align="C",
)
for level_id in sorted(study.keys()):
    level = levels[level_id]
    comp.add_page()
    comp.node_header(level)
    for i, section in enumerate(study[level_id], 1):
        comp.section(i, section["heading"], section["paragraphs"])
    comp.quiz_annex(level)

all_terms = []
seen = set()
for level in content["levels"]:
    for term in level["terms"]:
        key = term["en"].lower()
        if key not in seen:
            seen.add(key)
            all_terms.append(term)
all_terms.sort(key=lambda t: t["es"].lower())
comp.glossary_annex(all_terms, title=f"GLOSARIO BILINGÜE COMPLETO ({len(all_terms)} TÉRMINOS)")
comp.output(str(OUT / "compendio.pdf"))
print(f"compendio.pdf: {len(comp.pages)} paginas, {(OUT / 'compendio.pdf').stat().st_size // 1024} KB")
print("OK")


