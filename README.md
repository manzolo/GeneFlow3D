# GeneFlow 3D 🧬

Visualizzatore interattivo e immersivo di **DNA, RNA, trascrizione e traduzione** —
un'esperienza educativa 3D del dogma centrale della biologia molecolare.

### 🔴 [Live demo → manzolo.github.io/GeneFlow3D](https://manzolo.github.io/GeneFlow3D/)

[![Deploy](https://github.com/manzolo/GeneFlow3D/actions/workflows/deploy.yml/badge.svg)](https://github.com/manzolo/GeneFlow3D/actions/workflows/deploy.yml)
[![CI](https://github.com/manzolo/GeneFlow3D/actions/workflows/ci.yml/badge.svg)](https://github.com/manzolo/GeneFlow3D/actions/workflows/ci.yml)

Stack: **React + TypeScript + Three.js** (`@react-three/fiber` + `drei`), build con **Vite**.

---

## 🚀 Avvio rapido (Docker + Makefile)

Non serve avere Node installato in locale: tutto gira in container.

```bash
make up          # ambiente di sviluppo con hot-reload -> http://localhost:5173
```

### Comandi principali

| Comando            | Descrizione                                            |
|--------------------|--------------------------------------------------------|
| `make up`          | Avvia il dev server Vite (hot-reload) su `:5173`       |
| `make up-d`        | Come sopra, ma in background                            |
| `make build`       | Builda l'immagine di sviluppo                           |
| `make down`        | Ferma e rimuove i container di sviluppo                 |
| `make restart`     | `down` + `up`                                           |
| `make logs`        | Segue i log del container di sviluppo                   |
| `make shell`       | Apre una shell nel container                             |
| `make install`     | `npm install` dentro il container                       |
| `make lint`        | ESLint                                                  |
| `make typecheck`   | Type-check TypeScript                                   |
| `make check`       | `lint` + `typecheck`                                    |
| `make prod-build`  | Builda l'immagine di produzione (nginx)                 |
| `make prod-up`     | Serve la build statica su `:8080`                       |
| `make prod-down`   | Ferma la build di produzione                            |
| `make clean`       | Rimuove container, volumi e immagini del progetto       |
| `make help`        | Elenco completo dei comandi                              |

> Usi Docker Compose v1 standalone? `make up COMPOSE="docker-compose"`.

### Senza Docker

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # output in ./dist
```

---

## 🤖 CI/CD (GitHub Actions)

- **`.github/workflows/ci.yml`** — su ogni push/PR verso `main`/`master`:
  `lint` → `typecheck` → `build`, poi build dell'immagine Docker (con cache GHA).
- **`.github/workflows/deploy.yml`** — su push verso `main`/`master` builda e
  pubblica su **GitHub Pages** (con `VITE_BASE` impostato sul subpath del repo).

### Abilitare GitHub Pages
Settings → Pages → **Source: GitHub Actions**. Al primo push il sito sarà su
`https://<utente>.github.io/<repo>/`.

---

## 🗺️ Roadmap (dalla specifica)

- [x] Modello 3D della doppia elica + OrbitControls
- [x] Trascrizione animata (RNA polimerasi, bolla di trascrizione, mRNA)
- [x] Traduzione (ribosoma, tRNA, catena polipeptidica, folding stilizzato)
- [ ] Codice genetico esplorabile (64 codoni) + mutazioni
- [ ] Confronto tra specie (split-screen / overlay)
- [ ] Shader GLSL, particelle, modalità guida IT/EN

---

## 📁 Struttura

```
.
├── src/
│   ├── components/DNAHelix.tsx   # doppia elica 3D (base pairing A-T, G-C)
│   ├── App.tsx                   # scena, luci, OrbitControls, HUD
│   └── main.tsx
├── Dockerfile                    # build multi-stage -> nginx (produzione)
├── Dockerfile.dev                # dev server Vite
├── docker-compose.yml            # sviluppo
├── docker-compose.prod.yml       # produzione
├── Makefile                      # comandi up/build/down/...
└── .github/workflows/            # ci.yml + deploy.yml
```
