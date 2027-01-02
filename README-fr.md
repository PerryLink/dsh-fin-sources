<div align="center">

# dsh-fin-sources

**Plugin de gouvernance des sources financières en lecture seule et limites CUA SOP pour DSH 0.4.x**

DSH 0.4.x · v0.1.7 · Skill-Only · Zéro configuration

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · **Français** · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

`dsh-fin-sources` (Cordis ID : `perrylink-fin-sources`) est un plugin skill-only léger qui enregistre la compétence `finance-sources` et la commande `/finance-sources` pour imposer une priorité de lecture en trois niveaux (« Export officiel / API → Fichiers locaux autorisés → CUA SOP approuvé ») sur les flux bancaires, ERP, factures électroniques et Zotero, en signalant explicitement « non exécuté » si un prérequis manque.

## Fonctionnalités clés

- **Priorité lecture seule à 3 niveaux** : Privilégie les exports officiels et fichiers locaux avant toute automatisation d'écran.
- **Inventaire unifié des sources** : Couvre banques, ERP (`dsh-kingdee`), factures (`dsh-einvoice`) et Zotero (`dsh-zotero-bridge`) avec format, statut d'approbation, empreinte et lacunes.
- **Portes CUA SOP strictes** : Autorise la CUA en lecture seule uniquement après connexion manuelle et validation humaine G0–G3.
- **Dégradation explicite** : Signale « non exécuté » lorsqu'un outil préalable est absent, sans jamais simuler un import réussi.

## Points d'entrée

| Type | Nom | Description |
| --- | --- | --- |
| Skill | `finance-sources` | Impose l'ordre d'ingestion en lecture seule et les limites d'approbation CUA SOP. |
| Command | `/finance-sources` | Lance l'inventaire des sources de la période, les empreintes de preuve et l'analyse des écarts. |

## Installation

Prérequis : DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`, Node.js `^24.22.3 || >=26.13.1` (ESM pur, zéro dépendance runtime).

```bash
dsh plugin --profile <name> add dsh-fin-sources
```

Associez selon vos besoins `dsh-finops-suite`, `dsh-cua-industry-sop` et `dsh-finclose-workbench`, ou testez le flux avec l'exemple synthétique `samples/bank.csv`.

## Configuration

Ce plugin fonctionne sans configuration et n'expose aucune clé Schemastery `Config`, variable d'environnement dédiée ni stockage local. Voir [docs/configuration.md](docs/configuration.md) pour les combinaisons de paquets.

## Sécurité et confidentialité

- **Frontière strictement lecture seule** : Interdit écritures, validations, modifications maîtres, virements automatiques, déclarations fiscales ou émissions de factures.
- **Zéro manipulation d'identifiants** : Ne lit, ne stocke et ne transmet jamais mots de passe, OTP, UKey, CAPTCHA ou clés API.
- **Hors ligne et minimisation** : Aucun stockage, appel réseau ou appel modèle propre ; les relevés bruts restent hors contexte, journaux et captures.

## Documentation et licence

- Présentation marché (chinois) : [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Présentation marché (anglais) : [docs/MARKET-en.md](docs/MARKET-en.md)
- Scénario de captures : [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Configuration et écosystème : [docs/configuration.md](docs/configuration.md) · [docs/family.md](docs/family.md)
- Licence : Apache-2.0, voir [LICENSE](LICENSE)
