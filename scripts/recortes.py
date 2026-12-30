#!/usr/bin/env python3
"""Prepara as capturas do manual: `recortes.py <pasta das capturas>`.

Cada captura é um PNG com um JSON do mesmo nome, com os elementos que estavam à vista: etiqueta, classe, texto, nome
e retângulo. Daqui saem os WebP de `public/ecras` e `src/recortes.json`, com o sítio que cada passo aponta.

O que um passo aponta (`at`, em `src/content.ts`):
  b:texto   botão                 i:nome    campo, pela etiqueta      c:título  painel, pelo título
  r:texto   linha de uma lista    t:texto   o menor elemento com ele  k:classe  pela classe
  e:etiqueta pela etiqueta HTML   #x,y,largura,altura                 um retângulo escolhido à mão
"""

import json
import subprocess
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SHOTS = Path(sys.argv[1])


def find(elements, at):
    kind, wanted = at[0], at[2:]
    if kind == "#":
        return [int(n) for n in at[1:].split(",")]

    def fits(e):
        tag, classes, text, label, _ = e
        if kind == "b":
            return tag in ("button", "summary") and (text.startswith(wanted) or label.startswith(wanted))
        if kind == "i":
            return tag in ("input", "select") and label.startswith(wanted)
        if kind == "c":
            return tag in ("section", "form", "aside") and text.startswith(wanted)
        if kind == "r":
            return tag in ("tr", "li", "button") and wanted in text
        if kind == "t":
            return wanted in text
        if kind == "k":
            return wanted in classes.split()
        return tag == wanted

    def area(e):
        x0, y0, x1, y1 = e[4]
        return (x1 - x0) * (y1 - y0)

    found = [e for e in elements if fits(e)]
    if not found:
        return None
    # Um botão com o texto certo vale mais do que um que só começa por ele.
    exact = [e for e in found if kind in "bi" and wanted in (e[2], e[3])]
    x0, y0, x1, y1 = min(exact or found, key=area)[4]
    return [x0, y0, x1 - x0, y1 - y0]


content = json.loads(
    subprocess.check_output(
        ["node", "--input-type=module", "-e",
         "import {chapters} from './src/content.ts'; console.log(JSON.stringify(chapters))"],
        cwd=ROOT,
    )
)
steps = [s for c in content for t in c["topics"] for s in t.get("tour", [])]
names = sorted({s["shot"] for s in steps} | {c["cover"] for c in content})
sizes, places, missing = {}, {}, []
for name in names:
    image = Image.open(SHOTS / f"{name}.png").convert("RGB")
    dump = SHOTS / f"{name}.json"
    data = json.loads(dump.read_text()) if dump.exists() else {"w": image.width, "h": image.height, "e": []}
    sizes[name] = [data["w"], data["h"]]
    image.save(ROOT / "public/ecras" / f"{name}.webp", quality=80, method=6)
    for step in steps:
        if step["shot"] == name and "at" in step:
            place = find(data["e"], step["at"])
            if place is None:
                missing.append(f"{name}: {step['at']}")
            else:
                places[f"{name}|{step['at']}"] = place
(ROOT / "src/recortes.json").write_text(json.dumps({"sizes": sizes, "places": places}, ensure_ascii=False, indent=1) + "\n")
print(len(names), "capturas,", len(places), "sítios")
if missing:
    sys.exit("Por encontrar:\n" + "\n".join(missing))
