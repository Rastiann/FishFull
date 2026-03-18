"""
Générateur de table de décision pour l'analyse partitionnelle.
Supporte les sub_partitions imbriquées dans chaque partition.

Usage : python generateur_table.py <fichier_config.json> [--output fichier.html]

Structure JSON étendue — une partition peut contenir des sub_partitions :
{
  "nom": "options",
  "type": "partition",
  "partitions": [
    {
      "label": "Lieu",
      "type": "nominal",
      "sub_partitions": [
        { "label": "Array[zone]", "type": "nominal" },
        { "label": "null",        "type": "exceptionnel" }
      ]
    },
    ...
  ]
}

Dans les cas de test, référencer une sub_partition comme :
  "options": "Lieu > Array[zone]"          ← valeur unique
  "options": ["Lieu > Array[zone]", ...]   ← valeurs multiples
  (syntaxe : "<label_parent> > <label_sub>")
"""

import json
import sys
import argparse
from pathlib import Path


# ── Helpers ───────────────────────────────────────────────────────────────────

def charger_config(chemin: str) -> dict:
    with open(chemin, encoding="utf-8") as f:
        return json.load(f)


def cellule(contenu: str, rowspan: int = 1, colspan: int = 1,
            css: str = "", header: bool = False, style: str = "") -> str:
    tag = "th" if header else "td"
    attrs = []
    if rowspan > 1:
        attrs.append(f'rowspan="{rowspan}"')
    if colspan > 1:
        attrs.append(f'colspan="{colspan}"')
    if css:
        attrs.append(f'class="{css}"')
    if style:
        attrs.append(f'style="{style}"')
    attr_str = (" " + " ".join(attrs)) if attrs else ""
    return f"<{tag}{attr_str}>{contenu}</{tag}>"


def croix(active: bool) -> str:
    return '<span class="cross">✗</span>' if active else ""


def est_actif(valeur, expected: str) -> bool:
    """
    Vérifie si 'expected' correspond à la valeur d'entrée,
    que celle-ci soit une chaîne ou une liste de chaînes.
    """
    if isinstance(valeur, list):
        return expected in valeur
    return valeur == expected


def dont_care_par_cas(entree: dict, cas: list) -> list[bool]:
    """
    Retourne une liste de booléens (un par cas) indiquant si la variable
    est totalement absente des entrées du cas → affichage "don't care".
    """
    return [entree["nom"] not in cas_test["entrees"] for cas_test in cas]


# ── Comptage des lignes ───────────────────────────────────────────────────────

def nb_lignes_entree(entree: dict) -> int:
    """Nombre total de lignes HTML pour une entrée (partitions + sous-partitions)."""
    total = 0
    for p in entree["partitions"]:
        subs = p.get("sub_partitions", [])
        total += max(1, len(subs))   # au moins 1 ligne par partition
    return total


def nb_lignes_total_entrees(entrees: list) -> int:
    return sum(nb_lignes_entree(e) for e in entrees)


# ── Génération des lignes d'entrée ────────────────────────────────────────────

def lignes_entree(entree: dict, cas: list,
                  col_entrees_html: str) -> list[str]:
    """
    Génère les <tr> pour une entrée (variable).
    col_entrees_html : cellule "Entrées" fusionnée (déjà rendue, ou "" si déjà émise).

    Pour chaque cas où la variable n'apparaît pas dans les entrées,
    une cellule "don't care" (—) est émise en rowspan sur toutes les lignes
    de la variable (première ligne seulement, les suivantes sont sautées).
    """
    lignes = []
    partitions = entree["partitions"]
    total_lignes_var = nb_lignes_entree(entree)
    dc = dont_care_par_cas(entree, cas)   # dc[i] = True → cas i est "don't care"

    premiere_ligne_var = True
    ligne_index = 0   # ligne courante dans le bloc de la variable (0-based)

    for pi, partition in enumerate(partitions):
        subs = partition.get("sub_partitions", [])
        nb_sub = max(1, len(subs))

        css_p = ("partition-except"
                 if partition.get("type") == "exceptionnel"
                 else "partition-nom")

        sub_iter = [None] if not subs else subs

        for si, sub in enumerate(sub_iter):
            cellules_cas = []
            for ci, cas_test in enumerate(cas):
                if dc[ci]:
                    # Don't-care : cellule fusionnée émise uniquement sur la 1re ligne
                    if ligne_index == 0:
                        cellules_cas.append(
                            cellule('<span class="dont-care"></span>',
                                    rowspan=total_lignes_var, css="cell dont-care-cell",
                                    style="border-bottom: 2px solid #7a82b0;")
                        )
                    # lignes suivantes : rien (rowspan couvre déjà)
                else:
                    if sub is None:
                        active = est_actif(cas_test["entrees"].get(entree["nom"], ""),
                                           partition["label"])
                    else:
                        expected = f"{partition['label']} > {sub['label']}"
                        active = est_actif(cas_test["entrees"].get(entree["nom"], ""),
                                           expected)
                    cellules_cas.append(cellule(croix(active), css="cell"))

            col_var = (cellule(entree["nom"], rowspan=total_lignes_var,
                               css="var-label")
                       if premiere_ligne_var else "")

            if sub is None:
                # Partition simple
                col_part = cellule(partition["label"], css=css_p)
                col_sub  = cellule("—", css="sub-partition-empty")
            else:
                # Partition avec sous-partitions
                col_part = (cellule(partition["label"], rowspan=nb_sub, css=css_p)
                            if si == 0 else "")
                css_sub = ("sub-partition-except"
                           if sub.get("type") == "exceptionnel"
                           else "sub-partition-nom")
                col_sub = cellule(sub["label"], css=css_sub)

            is_last = (ligne_index == total_lignes_var - 1)
            tr_class = ' class="var-last-row"' if is_last else ""
            lignes.append(
                f"<tr{tr_class}>"
                + col_entrees_html
                + col_var
                + col_part
                + col_sub
                + "".join(cellules_cas)
                + "</tr>"
            )
            col_entrees_html = ""
            premiere_ligne_var = False
            ligne_index += 1

    return lignes


# ── Génération HTML complète ──────────────────────────────────────────────────

def generer_html(config: dict) -> str:
    entrees  = config["entrees"]
    sorties  = config["sorties"]
    cas      = config["cas_de_test"]
    nb_cas   = len(cas)
    ids      = [str(c["id"]) for c in cas]

    lignes_html = []

    # ── En-tête : numéros de cas ──────────────────────────────────────────
    # Colonnes fixes : Entrées | Variable | Partition | Sub-partition | cas…
    corner_cols = 4
    entete_cas = "".join(cellule(str(i), css="case-num") for i in ids)
    lignes_html.append(
        "<tr>"
        + cellule("", colspan=corner_cols, css="corner")
        + entete_cas
        + "</tr>"
    )

    # ── Bloc ENTRÉES ──────────────────────────────────────────────────────
    total_lignes = nb_lignes_total_entrees(entrees)

    for ei, entree in enumerate(entrees):
        col_entrees_html = (
            cellule("Entrées", rowspan=total_lignes,
                    css="section-label", header=True)
            if ei == 0 else ""
        )
        lignes_html.extend(lignes_entree(entree, cas, col_entrees_html))

    # ── Séparateur ────────────────────────────────────────────────────────
    lignes_html.append(
        f'<tr class="separator"><td colspan="{corner_cols + nb_cas}"></td></tr>'
    )

    # ── Bloc SORTIES ──────────────────────────────────────────────────────
    total_sortie_lignes = sum(len(s.get("partitions", [s])) for s in sorties)

    for si, sortie in enumerate(sorties):
        partitions = sortie.get("partitions", [sortie])
        for pi, partition in enumerate(partitions):
            cellules_cas = []
            for cas_test in cas:
                valeur_sortie = cas_test["sortie"]
                if isinstance(valeur_sortie, list):
                    active = partition["label"] in valeur_sortie
                else:
                    active = (valeur_sortie == partition["label"])
                cellules_cas.append(cellule(croix(active), css="cell"))

            col_sortie_label = (
                cellule("ORACLE", rowspan=total_sortie_lignes,
                        css="section-label sortie-label", header=True)
                if si == 0 and pi == 0 else ""
            )
            col_sortie_nom = (
                cellule(sortie["nom"], rowspan=len(partitions), css="var-label")
                if pi == 0 else ""
            )
            css_s = ("sortie-invalid"
                     if partition.get("type") == "exceptionnel"
                     else "sortie-val")
            # Occupe les 2 colonnes partition + sub-partition
            col_sortie_val = cellule(partition["label"], colspan=2, css=css_s)

            lignes_html.append(
                f"<tr>"
                + col_sortie_label
                + col_sortie_nom
                + col_sortie_val
                + "".join(cellules_cas)
                + "</tr>"
            )

    # ── Assemblage HTML ───────────────────────────────────────────────────
    rows      = "\n".join(lignes_html)
    fonction  = config.get("fonction", "")
    description = config.get("description", "")

    html = f"""<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<title>Analyse partitionnelle – {fonction}</title>
<style>
  *, *::before, *::after {{ box-sizing: border-box; margin: 0; padding: 0; }}

  body {{
    font-family: 'Segoe UI', Arial, sans-serif;
    background: #f4f6fb;
    color: #1a1a2e;
    padding: 2rem;
  }}

  header {{ margin-bottom: 1.5rem; }}
  header h1 {{
    font-size: 1.25rem;
    font-weight: 700;
    color: #c0103a;
    letter-spacing: 0.02em;
  }}
  header .subtitle {{ font-size: 0.85rem; color: #555; margin-top: 0.3rem; }}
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

  .table-wrapper {{ overflow-x: auto; }}

  table {{
    border-collapse: collapse;
    font-size: 0.82rem;
    min-width: 100%;
    background: #fff;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 12px rgba(0,0,0,0.08);
  }}

  td, th {{
    border: 1px solid #d0d4e8;
    padding: 0.4rem 0.6rem;
    text-align: center;
    vertical-align: middle;
    white-space: pre-line;
  }}

  /* Section labels verticaux */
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

  .var-label {{
    font-weight: 600;
    background: #eef0f8;
    color: #1a1a2e;
    width: 100px;
  }}

  /* Partitions parentes */
  .partition-nom {{
    background: #fff;
    text-align: left;
    padding-left: 0.7rem;
    font-weight: 500;
  }}
  .partition-except {{
    background: #fff5f7;
    color: #b00020;
    text-align: left;
    padding-left: 0.7rem;
    font-style: italic;
    font-weight: 500;
  }}

  /* Sous-partitions */
  .sub-partition-nom {{
    background: #f7f9ff;
    text-align: left;
    padding-left: 1.4rem;
    font-size: 0.78rem;
    color: #2a2a50;
    border-left: 3px solid #b0b8e0;
  }}
  .sub-partition-except {{
    background: #fff8f8;
    color: #b00020;
    text-align: left;
    padding-left: 1.4rem;
    font-size: 0.78rem;
    font-style: italic;
    border-left: 3px solid #e8a0b0;
  }}
  /* Colonne sub vide (partition sans sous-partitions) */
  .sub-partition-empty {{
    color: #bbb;
    font-size: 0.75rem;
    background: #fafafa;
  }}

  .case-num {{
    background: #1a1a2e;
    color: #a8b0d0;
    font-size: 0.75rem;
    font-weight: 600;
    min-width: 32px;
  }}

  .cell {{ min-width: 32px; }}
  .cross {{
    color: #c0103a;
    font-size: 1.1rem;
    font-weight: 900;
    line-height: 1;
  }}

  /* Don't care */
  .dont-care-cell {{
    background: #fff;
    vertical-align: middle;
    position: relative;
  }}
  .dont-care {{
    display: block;
    position: absolute;
    top: 6px; bottom: 6px;
    left: 50%;
    width: 2px;
    background: #c0103a;
    transform: translateX(-50%);
    border-radius: 1px;
  }}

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

  tr.separator td {{
    padding: 0;
    height: 4px;
    background: #c0103a;
    border: none;
  }}

  tr.var-last-row td, tr.var-last-row th {{
    border-bottom: 2px solid #7a82b0;
  }}

  .corner {{
    background: #eef0f8;
    border-color: #d0d4e8;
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


# ── Main ──────────────────────────────────────────────────────────────────────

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
    html   = generer_html(config)

    BASE_DIR = Path("../tests")
    BASE_DIR.mkdir(parents=True, exist_ok=True)

    nom_fichier = (Path(args.output).with_suffix(".html").name
                   if args.output
                   else config_path.with_suffix(".html").name)
    out_path = BASE_DIR / nom_fichier
    out_path.write_text(html, encoding="utf-8")
    print(f"Table générée : {out_path}")


if __name__ == "__main__":
    main()