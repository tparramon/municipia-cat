"""Cataleg de seccions del portal de transparencia i la seva correspondencia
amb els datasets oberts de l'AOC.

El cataleg (`cataleg/transparencia.json`) es generic: son les seccions que
publica la plantilla de transparencia de l'AOC/seu-e. El que canvia d'un
municipi a un altre es si te dades o no.

Aquest modul tambe fixa, per a cada dataset, el nom curt del tipus de document
que generem a `dades/<tipus>/<municipi>/`. Els noms son estables perque la web
i el MCP els puguin referenciar.
"""

from __future__ import annotations

import json
from dataclasses import dataclass
from pathlib import Path

ARREL = Path(__file__).resolve().parents[2]
CATALEG = Path(__file__).resolve().parents[1] / "cataleg" / "transparencia.json"


@dataclass(frozen=True)
class Tipus:
    """Com es desa un dataset al repositori."""

    id: str
    prefix: str
    mode: str  # "documents" | "taula"
    titol: str
    # Filtres addicionals sobre el datastore, a mes del codi d'ens.
    filtres: dict[str, str] | None = None


# dataset AOC -> tipus propi. L'ordre no importa.
TIPUS: dict[str, Tipus] = {
    # Informacio institucional
    "iio-ii-dades-generals-ens": Tipus("dades-generals", "DG", "taula", "Dades generals de l'ens"),
    "iio-ii-dades-eadministracio-ens": Tipus(
        "dades-administracio", "DA", "taula", "Dades d'e-Administracio"
    ),
    "iio-ii-padro-municipal-habitants-per-municipi-any-i-sexe": Tipus(
        "padro-habitants", "PH", "taula", "Padro municipal d'habitants"
    ),
    "iio-ii-organismes-dependents": Tipus(
        "organismes", "OR", "taula", "Organismes dependents o vinculats"
    ),
    "iio-ii-organismes-que-el-formen": Tipus("organismes", "OR", "taula", "Organismes"),
    "iio-ii-organismes-dels-que-forma-part": Tipus(
        "organismes", "OR", "taula", "Organismes dels que forma part"
    ),
    "iio-op-carrecs-electes": Tipus("carrecs-electes", "CE", "taula", "Carrecs electes"),
    "iio-op-cartipas": Tipus("cartipas", "CT", "documents", "Cartipas"),
    "iio-p-convocatories-personal": Tipus(
        "convocatories-personal", "CP", "documents", "Convocatories de personal"
    ),
    "iio-p-convocatories-personal-resultats": Tipus(
        "resultats-personal", "RP", "documents", "Resultats de les convocatories"
    ),
    "iio-p-convenis-funcionarials-laborals-sindicals": Tipus(
        "convenis-personal", "CV", "documents", "Convenis de personal"
    ),
    # Gestio economica
    "ge-p-pressupostos-i-plantilles": Tipus("pressupost", "PR", "documents", "Pressupost"),
    "ge-p-pressupostos-per-principals-ingressos-tributaris": Tipus(
        "pressupost-ingressos", "PI", "taula", "Pressupost: ingressos"
    ),
    "ge-p-pressupostos-per-programes-detallat": Tipus(
        "pressupost-despeses",
        "PD",
        "taula",
        "Pressupost: despeses per programa",
        {"TIPUS_PARTIDA": "D", "TIPUS_CLASSIF": "F"},
    ),
    "ge-p-liquidacions-per-programes-detallat": Tipus(
        "liquidacio-despeses",
        "LD",
        "taula",
        "Liquidacio: despeses per programa",
        {"TIPUS_PARTIDA": "D", "TIPUS_CLASSIF": "F"},
    ),
    "liquidacio-del-pressupost-execucio-per-capitols": Tipus(
        "liquidacio-capitols", "LC", "taula", "Liquidacio: execucio per capitols"
    ),
    "registre-de-convenis-de-col-laboracio-i-cooperacio": Tipus(
        "convenis-col-laboracio", "CVL", "documents", "Convenis de col·laboracio"
    ),
    "ge-p-liquidacions-per-principals-ingressos-tributaris": Tipus(
        "liquidacio-ingressos", "LI", "taula", "Liquidacio: ingressos"
    ),

    "ge-p-compliment-obj-estabilitat-pressupostaria": Tipus(
        "estabilitat", "ES", "taula", "Estabilitat pressupostaria"
    ),
    "ge-ge-endeutament": Tipus("endeutament", "EN", "taula", "Endeutament"),
    "ge-ge-termini-pagament-proveidors": Tipus("pmp", "PM", "taula", "Periode mitja de pagament"),
    "ge-ge-cost-efectiu-serveis-minhap": Tipus(
        "cost-efectiu", "CEF", "taula", "Cost efectiu dels serveis"
    ),
    "resum-indicadors-economics-ens": Tipus(
        "indicadors-economics", "IE", "taula", "Indicadors economics"
    ),
    # Accio de govern i normativa
    "agn-ag-actes-de-ple": Tipus("actes-de-ple", "AP", "documents", "Actes de Ple"),
    "agn-n-ordenances-reguladores-i-reglaments": Tipus(
        "ordenances-reguladores", "OR", "documents", "Ordenances reguladores i reglaments"
    ),
    "agn-n-estatuts": Tipus("estatuts", "ET", "documents", "Estatuts"),
    "agn-n-plecs-de-clausules-generals": Tipus(
        "plecs-clausules", "PC", "documents", "Plecs de clausules generals"
    ),
    "agn-npp-tipus-impositius": Tipus("tipus-impositius", "TI", "taula", "Tipus impositius"),
    "agn-ag-calendaris-i-padrons-fiscals": Tipus(
        "calendaris-padrons", "CF", "documents", "Calendaris i padrons fiscals"
    ),
    # Contractes, convenis i subvencions
    "cc-c-convocatories-subvencions-i-ajuts": Tipus(
        "convocatories-subvencions", "CS", "documents", "Convocatories de subvencions"
    ),
    "cc-c-concessions-subvencions-i-ajuts-minhap": Tipus(
        "subvencions-atorgades", "SA", "taula", "Subvencions atorgades"
    ),
}


# Un mateix dataset pot alimentar dues seccions amb filtres diferents. El
# pressupost publica a la mateixa taula les despeses per programa (F) i les
# despeses per classificacio economica (E); la web les ha de mostrar separades.
TIPUS_PER_SECCIO: dict[tuple[str, str], Tipus] = {
    (
        "ge-p-pressupostos-per-programes-detallat",
        "gestio-economica/pressupost/pressupost/despeses-classificacio-economica",
    ): Tipus(
        "pressupost-despeses-economica",
        "PE",
        "taula",
        "Pressupost: despeses per classificacio economica",
        {"TIPUS_PARTIDA": "D", "TIPUS_CLASSIF": "E"},
    ),
    (
        "ge-p-liquidacions-per-programes-detallat",
        "gestio-economica/pressupost/liquidacio-del-pressupost/despeses-classificacio-economica",
    ): Tipus(
        "liquidacio-despeses-economica",
        "LE",
        "taula",
        "Liquidacio: despeses per classificacio economica",
        {"TIPUS_PARTIDA": "D", "TIPUS_CLASSIF": "E"},
    ),
}


def carrega(ruta: Path | None = None) -> dict:
    return json.loads((ruta or CATALEG).read_text(encoding="utf-8"))


def seccions(cataleg: dict | None = None) -> list[dict]:
    """Retorna totes les seccions planes, amb familia i bloc resolts."""

    cataleg = cataleg or carrega()
    out: list[dict] = []
    for familia in cataleg["familes"]:
        for bloc in familia["blocs"]:
            for seccio in bloc["seccions"]:
                out.append(
                    {
                        "id": seccio["id"],
                        "nom": seccio["nom"],
                        "url": seccio["url"],
                        "datasets": seccio.get("datasets", []),
                        "familia_id": familia["id"],
                        "familia_nom": familia["nom"],
                        "bloc_id": bloc["id"],
                        "bloc_nom": bloc["nom"],
                    }
                )
    return out


def seccions_amb_dades(cataleg: dict | None = None) -> list[dict]:
    return [s for s in seccions(cataleg) if s["datasets"]]


def per_tipus(cataleg: dict | None = None) -> dict[str, dict]:
    """Agrupa els datasets pel tipus de document que generen.

    Tres datasets poden acabar al mateix tipus (els tres d'organismes). Es
    processen junts perque la web nomes ha de coneixer un tipus.
    """

    grup: dict[str, dict] = {}
    for seccio in seccions_amb_dades(cataleg):
        for dataset in seccio["datasets"]:
            tipus = tipus_de(dataset, seccio["id"])
            if tipus is None:
                continue
            entrada = grup.setdefault(
                tipus.id,
                {"tipus": tipus, "seccio": seccio, "datasets": []},
            )
            entrada["datasets"].append(dataset)
    return grup


def index_per_dataset() -> dict[str, dict]:
    """dataset -> seccio, per saber on penja cada tipus."""

    index: dict[str, dict] = {}
    for seccio in seccions():
        for dataset in seccio["datasets"]:
            index[dataset] = seccio
    return index


def tipus_de(dataset: str, seccio_id: str | None = None) -> Tipus | None:
    if seccio_id:
        propi = TIPUS_PER_SECCIO.get((dataset, seccio_id))
        if propi is not None:
            return propi
    return TIPUS.get(dataset)
