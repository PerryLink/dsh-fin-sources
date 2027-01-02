<div align="center">

# dsh-fin-sources

**Plugin de governança de fontes financeiras somente leitura e limites CUA SOP para DSH 0.4.x**

DSH 0.4.x · v0.1.7 · Skill-Only · Zero configuração

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · **Português** · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

`dsh-fin-sources` (Cordis ID: `perrylink-fin-sources`) é um plugin leve skill-only que registra a skill `finance-sources` e o comando `/finance-sources` para impor a prioridade de leitura em três níveis ("Exportação oficial / API → Arquivos locais autorizados → CUA SOP aprovado por humano") em bancos, ERP, notas fiscais e Zotero, marcando etapas sem pré-requisitos como «não executado».

## Recursos principais

- **Prioridade somente leitura em 3 níveis**: Prioriza exportações oficiais e arquivos locais antes de qualquer automação de tela.
- **Inventário unificado de fontes**: Cobre bancos, ERP (`dsh-kingdee`), notas eletrônicas (`dsh-einvoice`) e Zotero (`dsh-zotero-bridge`) com formato, aprovação, hash de evidência e lacunas.
- **Portões rigorosos de CUA SOP**: Permite CUA somente leitura apenas após login manual e aprovação humana G0–G3.
- **Degradação explícita**: Indica claramente «não executado» quando faltam plugins pré-requisito.

## Pontos de entrada

| Tipo | Nome | Descrição |
| --- | --- | --- |
| Skill | `finance-sources` | Define a ordem de leitura e os limites de aprovação CUA SOP para fontes financeiras. |
| Command | `/finance-sources` | Inicia o inventário de fontes do período, hashes de evidência e verificação de lacunas. |

## Instalação

Requisitos: DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`, Node.js `^24.22.3 || >=26.13.1` (ESM puro, zero dependências em runtime).

```bash
dsh plugin --profile <name> add dsh-fin-sources
```

Combine conforme necessário com `dsh-finops-suite`, `dsh-cua-industry-sop` e `dsh-finclose-workbench`, ou teste o fluxo com a amostra sintética `samples/bank.csv`.

## Configuração

Este plugin é zero-config e não expõe chaves Schemastery `Config`, variáveis de ambiente próprias ou armazenamento local. Veja [docs/configuration.md](docs/configuration.md) para pacotes complementares.

## Segurança e privacidade

- **Fronteira estritamente somente leitura**: Proíbe gravações, aprovações, edições cadastrais, pagamentos automáticos, declarações fiscais ou emissão de notas.
- **Zero contato com credenciais**: Nunca lê, salva ou repassa senhas, OTPs, UKeys, CAPTCHAs ou chaves de API.
- **Sem rede e minimização de dados**: Sem banco local, chamadas de rede ou de modelo; extratos brutos não entram em logs ou capturas.

## Documentação e licença

- Resumo de mercado (chinês): [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Resumo de mercado (inglês): [docs/MARKET-en.md](docs/MARKET-en.md)
- Roteiro de capturas: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Configuração e ecossistema: [docs/configuration.md](docs/configuration.md) · [docs/family.md](docs/family.md)
- Licença: Apache-2.0, consulte [LICENSE](LICENSE)
