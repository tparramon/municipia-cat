"""Context TLS comú per a les baixades.

El magatzem de certificats del sistema no sempre té les arrels noves que fan
servir alguns portals (Sectigo R46 signa `documents.dadesobertes.gencat.cat`).
Amb certifi instal·lat, Python valida la cadena sencera; sense certifi es cau al
magatzem del sistema.
"""

from __future__ import annotations

import ssl


def context_ssl() -> ssl.SSLContext | None:
    try:
        import certifi

        return ssl.create_default_context(cafile=certifi.where())
    except Exception:
        return None
