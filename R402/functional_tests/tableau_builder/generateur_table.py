"""
Générateur de table de décision pour l'analyse partitionnelle.
Usage : python generateur_table.py <fichier_config.json> [--output fichier.html]
"""

import json
import sys
import argparse
from pathlib import Path


def charger_config(chemin: str) -> dict:
    with open(chemin, encoding="utf-8") as f:
        return json.load(f)


def cellule(contenu: str, rowspan: int = 1, colspan: int = 1,
            css: str = "", header: bool = False) -> str:
    tag = "th" if header else "td"
    attrs = []
    if rowspan > 1:
        attrs.append(f'rowspan="{rowspan}"')
    if colspan > 1:
        attrs.append(f'colspan="{colspan}"')
    if css:
        attrs.append(f'class="{css}"')
    attr_str = (" " + " ".join(attrs)) if attrs else ""
    return f"<{tag}{attr_str}>{contenu}</{tag}>"


def croix(active: bool) -> str:
    if active:
        return '<span class="cross">✗</span>'
    return ""


def generer_html(config: dict) -> str:
    entrees = config["entrees"]
    sorties = config["sorties"]
    cas = config["cas_de_test"]
    nb_cas = len(cas)
    ids = [str(c["id"]) for c in cas]

    lignes_html = []


    # Décalage des numéros de cas vers la droite
    corner_cols = 4
    entete_cas = "".join(cellule(str(i), css="case-num") for i in ids)
    lignes_html.append(
        "<tr>"
        + cellule("", colspan=corner_cols, css='corner')  # une seule cellule vide pour décaler
        + entete_cas
        + "</tr>"
    )

    # ── Bloc ENTRÉES ─────────────────────────────────────────────────────────
    total_partitions = sum(len(e["partitions"]) for e in entrees)

    for ei, entree in enumerate(entrees):
        partitions = entree["partitions"]
        for pi, partition in enumerate(partitions):
            cellules_cas = []
            for cas_test in cas:
                valeur = cas_test["entrees"].get(entree["nom"])
                active = (valeur == partition["label"])
                cellules_cas.append(cellule(croix(active), css="cell"))

            # Colonne "Entrées" (une seule fois, recouvre toutes les partitions de toutes les variables)
            if ei == 0 and pi == 0:
                col_entrees = cellule("Entrées", rowspan=total_partitions,
                                      css="section-label", header=True)
            else:
                col_entrees = ""

            # Colonne nom de la variable (recouvre ses partitions)
            if pi == 0:
                col_var = cellule(entree["nom"], rowspan=len(partitions),
                                  css="var-label")
            else:
                col_var = ""

            css_partition = "partition-except" if partition["type"] == "exceptionnel" else "partition-nom"
            col_partition = cellule(partition["label"], colspan=2, css=css_partition)

            lignes_html.append(
                f"<tr>{col_entrees}{col_var}{col_partition}"
                + "".join(cellules_cas)
                + "</tr>"
            )

    # ── Ligne séparatrice ─────────────────────────────────────────────────────
    lignes_html.append(
        f'<tr class="separator"><td colspan="{4 + nb_cas}"></td></tr>'
    )

    # ── Bloc SORTIES corrigé pour plusieurs sorties / partitions ──────────────
    total_sortie_lignes = sum(len(s.get("partitions", [s])) for s in sorties)

    for si, sortie in enumerate(sorties):
        partitions = sortie.get("partitions", [sortie])
        for pi, partition in enumerate(partitions):
            cellules_cas = []
            for cas_test in cas:
                valeur_sortie = cas_test["sortie"]
                # Si c'est une liste de sorties, on coche toutes les partitions correspondantes
                if isinstance(valeur_sortie, list):
                    active = partition["label"] in valeur_sortie
                else:
                    active = valeur_sortie == partition["label"]
                cellules_cas.append(cellule(croix(active), css="cell"))

            # "Sortie attendue" : fusionnée sur toutes les sorties
            col_sortie_label = cellule(
                "Sortie\nattendue",
                rowspan=total_sortie_lignes,
                css="section-label sortie-label",
                header=True
            ) if si == 0 and pi == 0 else ""

            # Nom de la sortie : fusionné sur ses partitions
            col_sortie_nom = cellule(sortie["nom"], rowspan=len(partitions), css="var-label") if pi == 0 else ""

            # Style de cellule selon la sortie
            css_s = "sortie-val" if "invalide" not in partition["label"].lower() else "sortie-invalid"
            col_sortie_val = cellule(partition["label"], colspan=2, css=css_s)

            lignes_html.append(
                f"<tr>{col_sortie_label}{col_sortie_nom}{col_sortie_val}" + "".join(cellules_cas) + "</tr>"
            )

    # ── Assemblage HTML ───────────────────────────────────────────────────────
    rows = "\n".join(lignes_html)
    fonction = config.get("fonction", "")
    description = config.get("description", "")

    html = f"""<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<title>Analyse partitionnelle – {fonction}</title>
<style>
  /* ── Reset & base ── */
  *, *::before, *::after {{ box-sizing: border-box; margin: 0; padding: 0; }}

  body {{
    font-family: 'Segoe UI', Arial, sans-serif;
    background: #f4f6fb;
    color: #1a1a2e;
    padding: 2rem;
  }}

  /* ── Header ── */
  header {{
    margin-bottom: 1.5rem;
  }}
  header h1 {{
    font-size: 1.25rem;
    font-weight: 700;
    color: #c0103a;
    letter-spacing: 0.02em;
  }}
  header .subtitle {{
    font-size: 0.85rem;
    color: #555;
    margin-top: 0.3rem;
  }}
  header .func {{
    display: inline-block;
    font-family: 'Courier New', monospace;
    font-size: 0.9rem;
    background: #1a1a2e;
    color: #f0f0f0;
    padding: 0.3rem 0.8rem;
    border-radius: 4px;
    margin-top: 0.6rem;
  }}

  /* ── Table wrapper ── */
  .table-wrapper {{
    overflow-x: auto;
  }}

  table {{
    border-collapse: collapse;
    font-size: 0.82rem;
    min-width: 100%;
    background: #fff;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 12px rgba(0,0,0,0.08);
  }}

  /* ── Cells ── */
  td, th {{
    border: 1px solid #d0d4e8;
    padding: 0.4rem 0.6rem;
    text-align: center;
    vertical-align: middle;
    white-space: pre-line;
  }}

  /* ── Section labels (Entrées / Sorties) ── */
  .section-label {{
    background: #1a1a2e;
    color: #fff;
    font-weight: 700;
    font-size: 0.78rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    writing-mode: vertical-rl;
    text-orientation: mixed;
    transform: rotate(180deg);
    width: 32px;
    padding: 0.6rem 0.3rem;
  }}
  .sortie-label {{ background: #c0103a; }}

  /* ── Variable label ── */
  .var-label {{
    font-weight: 600;
    background: #eef0f8;
    color: #1a1a2e;
    width: 100px;
  }}

  /* ── Partitions ── */
  .partition-nom {{
    background: #fff;
    text-align: left;
    padding-left: 0.7rem;
  }}
  .partition-except {{
    background: #fff5f7;
    color: #b00020;
    text-align: left;
    padding-left: 0.7rem;
    font-style: italic;
  }}

  /* ── Case number row ── */
  .case-num {{
    background: #1a1a2e;
    color: #a8b0d0;
    font-size: 0.75rem;
    font-weight: 600;
    min-width: 32px;
  }}

  /* ── Cross mark ── */
  .cell {{ min-width: 32px; }}
  .cross {{
    color: #c0103a;
    font-size: 1.1rem;
    font-weight: 900;
    line-height: 1;
  }}

  /* ── Sortie rows ── */
  .sortie-val {{
    background: #f0f4ff;
    font-weight: 600;
    text-align: left;
    padding-left: 0.7rem;
  }}
  .sortie-invalid {{
    background: #fff0f3;
    color: #b00020;
    font-style: italic;
    text-align: left;
    padding-left: 0.7rem;
  }}

  /* ── Separator ── */
  tr.separator td {{
    padding: 0;
    height: 4px;
    background: #c0103a;
    border: none;
  }}

  /* ── Corner cells ── */
  .corner {{
    background: #eef0f8;
    border-color: #d0d4e8;
  }}

  /* ── Footer ── */
  footer {{
    margin-top: 1rem;
    font-size: 0.75rem;
    color: #888;
    text-align: right;
  }}
</style>
</head>
<body>
<header>
  <h1>Analyse Partitionnelle – Table de Décision</h1>
  <div class="subtitle">{description}</div>
  <div class="func">{fonction}</div>
</header>
<div class="table-wrapper">
<table>
  <tbody>
    {rows}
  </tbody>
</table>
</div>
</body>
</html>
"""
    return html


def main():
    parser = argparse.ArgumentParser(
        description="Génère une table de décision (analyse partitionnelle) en HTML."
    )
    parser.add_argument("config", help="Fichier JSON de configuration")
    parser.add_argument("--output", "-o", default=None,
                        help="Fichier HTML de sortie (défaut : <config>.html)")
    args = parser.parse_args()

    config_path = Path(args.config)
    if not config_path.exists():
        print(f"Erreur : fichier introuvable : {config_path}", file=sys.stderr)
        sys.exit(1)

    config = charger_config(args.config)
    html = generer_html(config)

    BASE_DIR = Path("../tests")

    nom_fichier = Path(args.output).with_suffix(".html").name if args.output else config_path.with_suffix(".html").name
    out_path = BASE_DIR / nom_fichier
    out_path.write_text(html, encoding="utf-8")
    print(f"Table générée : {out_path}")


if __name__ == "__main__":
    main()
