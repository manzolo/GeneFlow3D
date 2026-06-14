# GeneFlow 3D 🧬

> 🇮🇹 Italiano · 🇬🇧 [English below](#-english)

Visualizzatore interattivo e immersivo di **DNA, RNA, trascrizione e traduzione** —
un'esperienza educativa 3D del dogma centrale della biologia molecolare.
An interactive, immersive 3D visualizer of **DNA, RNA, transcription and translation**.

### 🔴 [Live demo → manzolo.github.io/GeneFlow3D](https://manzolo.github.io/GeneFlow3D/)

[![Deploy](https://github.com/manzolo/GeneFlow3D/actions/workflows/deploy.yml/badge.svg)](https://github.com/manzolo/GeneFlow3D/actions/workflows/deploy.yml)
[![CI](https://github.com/manzolo/GeneFlow3D/actions/workflows/ci.yml/badge.svg)](https://github.com/manzolo/GeneFlow3D/actions/workflows/ci.yml)

Stack: **React + TypeScript + Three.js** (`@react-three/fiber` + `drei`), build con **Vite**.

---

## 🇮🇹 Italiano

### ✨ Funzionalità

- **🧬 Esplora** — doppia elica del DNA 3D navigabile (OrbitControls), con **solco
  maggiore e minore** e selettore delle tre forme canoniche **B / A / Z**
  (destrorsa, compatta, sinistrorsa).
- **✍️ Trascrizione** — RNA polimerasi che apre la bolla di trascrizione e sintetizza
  l'mRNA base per base (T→U), con particelle ed evidenziazione del codone.
- **🧫 Traduzione** — ribosoma a due subunità, tRNA che portano gli amminoacidi,
  catena polipeptidica che cresce e si ripiega (α-elica stilizzata).
- **📋 Codice genetico** — tabella interattiva dei **64 codoni** cliccabile, con
  amminoacido, categoria chimica e codoni sinonimi.
- **⚖️ Confronto tra specie** — stesso gene in umano / topo / batterio / pianta,
  con differenze di sequenza evidenziate e proteina risultante (mutazioni
  sinonime vs non-sinonime).
- **🇮🇹/🇬🇧 Bilingue** — interfaccia completa in italiano (default) e inglese.

### 🚀 Avvio rapido (Docker + Makefile)

Non serve avere Node installato in locale: tutto gira in container.

```bash
make up          # ambiente di sviluppo con hot-reload -> http://localhost:5173
```

| Comando            | Descrizione                                            |
|--------------------|--------------------------------------------------------|
| `make up`          | Avvia il dev server Vite (hot-reload) su `:5173`       |
| `make up-d`        | Come sopra, ma in background                            |
| `make build`       | Builda l'immagine di sviluppo                           |
| `make down`        | Ferma e rimuove i container di sviluppo                 |
| `make restart`     | `down` + `up`                                           |
| `make logs`        | Segue i log del container di sviluppo                   |
| `make shell`       | Apre una shell nel container                             |
| `make lint`        | ESLint                                                  |
| `make typecheck`   | Type-check TypeScript                                   |
| `make check`       | `lint` + `typecheck`                                    |
| `make prod-build`  | Builda l'immagine di produzione (nginx)                 |
| `make prod-up`     | Serve la build statica su `:8080`                       |
| `make clean`       | Rimuove container, volumi e immagini del progetto       |
| `make help`        | Elenco completo dei comandi                              |

> Usi Docker Compose v1 standalone? `make up COMPOSE="docker-compose"`.

Senza Docker: `npm install && npm run dev`.

### 🤖 CI/CD (GitHub Actions)

- **`ci.yml`** — su push/PR verso `main`: `lint` → `typecheck` → `build`, poi build
  dell'immagine Docker (cache GHA). Action su runtime **Node.js 24**.
- **`deploy.yml`** — su push verso `main` pubblica su **GitHub Pages**
  (`VITE_BASE` impostato sul subpath del repo).

---

## 🇬🇧 English

### ✨ Features

- **🧬 Explore** — navigable 3D DNA double helix (OrbitControls), with **major and
  minor grooves** and a selector for the three canonical forms **B / A / Z**
  (right-handed, compact, left-handed).
- **✍️ Transcription** — RNA polymerase opening the transcription bubble and
  synthesizing mRNA base by base (T→U), with particles and codon highlighting.
- **🧫 Translation** — two-subunit ribosome, tRNAs delivering amino acids, a
  polypeptide chain that grows and folds (stylized α-helix).
- **📋 Genetic code** — interactive, clickable table of the **64 codons**, showing
  amino acid, chemical category and synonymous codons.
- **⚖️ Species comparison** — same gene across human / mouse / bacterium / plant,
  with sequence differences highlighted and the resulting protein
  (synonymous vs non-synonymous mutations).
- **🇮🇹/🇬🇧 Bilingual** — full UI in Italian (default) and English.

### 🚀 Quick start (Docker + Makefile)

No local Node needed — everything runs in containers.

```bash
make up          # dev server with hot-reload -> http://localhost:5173
```

Run `make help` for all commands. Without Docker: `npm install && npm run dev`.

### Enable GitHub Pages
Settings → Pages → **Source: GitHub Actions**. The site is published at
`https://<user>.github.io/<repo>/`.

---

## 🗺️ Roadmap (dalla specifica / from the spec)

- [x] Modello 3D della doppia elica + OrbitControls (con solchi e forme B/A/Z)
- [x] Trascrizione animata (RNA polimerasi, bolla di trascrizione, mRNA)
- [x] Traduzione (ribosoma, tRNA, catena polipeptidica, folding stilizzato)
- [x] Codice genetico esplorabile (64 codoni) + confronto tra specie
- [x] Interfaccia bilingue IT/EN
- [ ] Shader GLSL, mutazioni interattive, modalità guida, libreria geni

---

## 🙏 Crediti & Fonti / Credits & Sources

**Consulenza biologica / Biology advisor:** 🧬 **Giada Magni** — biologa presso il
**CNR-IFAC**, per le preziosissime informazioni scientifiche (solco maggiore/minore,
forme A/B/Z del DNA e altri dettagli di accuratezza). / biologist at **CNR-IFAC**, for
the invaluable scientific guidance (major/minor grooves, A/B/Z DNA forms and other
accuracy details).

**Fonti dei dati / Data sources:**

- [NCBI GenBank](https://www.ncbi.nlm.nih.gov/gene) — sequenze geniche (es. HBB / β-globina)
- [UniProt](https://www.uniprot.org/) — sequenze proteiche
- [NCBI — The Genetic Codes](https://www.ncbi.nlm.nih.gov/Taxonomy/Utils/wprintgc.cgi) — tabella standard dei codoni
- [RCSB PDB](https://www.rcsb.org/) — strutture 3D di acidi nucleici e proteine

---

## 📁 Struttura / Structure

```
src/
├── biology/        # genetica (codoni, traduzione), geometria elica (B/A/Z), layout
├── state/          # store zustand (modalità, lingua, animazione, specie)
├── i18n/           # dizionari IT/EN + hook useT
└── components/     # DNAHelix, RNAPolymerase, Ribosome, tRNA, tabella codoni, ...
```
