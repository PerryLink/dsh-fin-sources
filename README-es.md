<div align="center">

# dsh-fin-sources

**Plugin de gobernanza de fuentes financieras de solo lectura y límites CUA SOP para DSH 0.4.x**

DSH 0.4.x · v0.1.6 · Skill-Only · Sin configuración

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · **Español** · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

`dsh-fin-sources` (Cordis ID: `perrylink-fin-sources`) es un plugin ligero skill-only que registra la habilidad `finance-sources` y el comando `/finance-sources` para imponer una prioridad de solo lectura en tres niveles ("Exportación oficial / API → Archivos locales autorizados → CUA SOP con aprobación humana") sobre bancos, ERP, facturas electrónicas y Zotero, marcando explícitamente como «no ejecutado» cualquier paso sin herramientas previas.

## Capacidades principales

- **Prioridad de solo lectura en 3 niveles**: Prefiere exportaciones oficiales y archivos locales antes que la automatización de pantalla.
- **Inventario unificado de fuentes**: Cubre bancos, ERP (`dsh-kingdee`), facturas (`dsh-einvoice`) y Zotero (`dsh-zotero-bridge`) con formato, estado de aprobación, hash de evidencia y brechas.
- **Puertas estrictas CUA SOP**: Solo habilita CUA de solo lectura tras inicio de sesión manual y aprobación humana G0–G3.
- **Degradación explícita**: Reporta como «no ejecutado» los pasos sin complementos previos, evitando falsos positivos.

## Puntos de entrada

| Tipo | Nombre | Descripción |
| --- | --- | --- |
| Skill | `finance-sources` | Define la prioridad de ingesta de solo lectura y los límites de aprobación CUA SOP. |
| Command | `/finance-sources` | Inicia el inventario de fuentes del periodo, registro de hashes y detección de brechas. |

## Instalación

Requisitos: DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`, Node.js `^24.22.3 || >=26.13.1` (ESM puro, sin dependencias en ejecución).

```bash
dsh plugin --profile <name> add dsh-fin-sources
```

Puede combinarse con `dsh-finops-suite`, `dsh-cua-industry-sop` y `dsh-finclose-workbench`, o probarse con el ejemplo sintético `samples/bank.csv`.

## Configuración

Este plugin no requiere configuración y no expone claves Schemastery `Config`, variables de entorno propias ni almacenamiento local. Consulte [docs/configuration.md](docs/configuration.md) para ver combinaciones de paquetes previos.

## Seguridad y privacidad

- **Límite estricto de solo lectura**: Prohíbe escrituras, aprobaciones, ediciones maestras, pagos automáticos, declaraciones fiscales o emisión de facturas.
- **Cero manejo de credenciales**: Nunca lee, guarda ni transmite contraseñas, OTP, UKey, CAPTCHA ni claves API.
- **Sin red y minimización de datos**: No añade almacenamiento, llamadas externas ni invocaciones de modelo; los detalles crudos no entran en logs ni capturas.

## Documentación y licencia

- Resumen de mercado (chino): [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Resumen de mercado (inglés): [docs/MARKET-en.md](docs/MARKET-en.md)
- Guion de capturas: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Configuración y ecosistema: [docs/configuration.md](docs/configuration.md) · [docs/family.md](docs/family.md)
- Licencia: Apache-2.0, ver [LICENSE](LICENSE)
