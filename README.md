# GM Tech Partner — sito web

Sito vetrina di **GM Tech Partner**, boutique di consulenza su data, AI, sviluppo
full-stack e business automation. È un sito statico (HTML, CSS e JS, senza build step),
servito da nginx in un container e pubblicato in automatico su un VPS ad ogni push su `main`.

- **Home** (`index.html`): Hero, Expertise, Network (team e collaborazioni), Contact.
- **Success Stories** (`success-stories.html`): progetti realizzati, filtrabili per area.
- **Products** (`products.html`): servizi con piano gratuito e a pagamento e librerie open source.

## Struttura del repository

```
.
├── index.html, success-stories.html, products.html  # le pagine del sito
├── css/styles.css                # design system e stili (custom properties, niente framework)
├── js/main.js                    # interazioni: menu mobile, filtri, animazioni on-scroll
├── knowledge/                    # fonte di verità dei contenuti (team, progetti, …) — non pubblicata
├── nginx/default.conf.template   # configurazione nginx del container
├── Dockerfile                    # immagine nginx con i soli file del sito
├── docker-compose.yml            # esecuzione (uguale in locale e in produzione)
├── docker-compose.override.yml   # solo locale: build dell'immagine dal working tree
├── .env.example                  # variabili d'ambiente di esempio
├── .github/
│   ├── workflows/deploy.yml      # CI/CD: build arm64 → GHCR → deploy sul VPS
│   └── scripts/remote-deploy.sh  # passi eseguiti sul VPS (pull, restart, health check, rollback)
├── .claude/agents/               # agenti Claude Code del progetto
└── exobrain/                     # symlink al repo condiviso di agenti e team (non versionato qui)
```

## Avvio in locale

### Opzione 1 — Docker (come in produzione)

Requisiti: Docker con il plugin Compose (oppure Podman con `podman-compose`).

```bash
cp .env.example .env            # solo la prima volta
docker compose up -d --build
```

Il sito è su **http://localhost:8080**.

```bash
docker compose logs -f web      # log di nginx
docker compose ps               # stato e health check
docker compose down             # stop
```

Dopo una modifica a HTML, CSS o JS rilancia `docker compose up -d --build`: i file sono
copiati nell'immagine, non montati come volume.

Per cambiare porta modifica `HOST_PORT` in `.env`. Il container ascolta solo su
`127.0.0.1`; per raggiungerlo da altri dispositivi della rete imposta `HOST_BIND=0.0.0.0`.

### Opzione 2 — server statico (sviluppo rapido)

Per vedere subito le modifiche senza ricostruire l'immagine basta un qualunque server statico
dalla root del repository:

```bash
python3 -m http.server 8090     # → http://localhost:8000
# oppure
npx serve .
```

Questa modalità non usa la configurazione nginx (header, cache, pagine di errore): prima di
fare push verifica con l'opzione Docker.

## Contenuti e knowledge base

I contenuti (persone, ruoli, progetti e le aree che verranno aggiunte) si definiscono in
`knowledge/*.md`, in italiano. Il sito li riporta in inglese.

1. Modifica o aggiungi un file in `knowledge/`.
2. Se è una nuova area, aggiungi una riga alla mappa in [knowledge/README.md](knowledge/README.md).
3. Allinea il sito con l'agente `knowledge-sync` (vedi sotto).

Le parti ancora provvisorie (nomi del team, storie dei progetti, link social) sono marcate
nel codice con `<!-- TODO: replace … -->`.

## Agenti Claude Code

| Agente           | Ruolo                                                                                          |
| ---------------- | ---------------------------------------------------------------------------------------------- |
| `coordinator`    | Orchestratore: smista le richieste agli altri agenti e chiede approvazione per commit e deploy |
| `knowledge-sync` | Allinea il sito ai file di `knowledge/`                                                        |
| `web-designer`   | Layout, design system, nuove sezioni, illustrazioni                                            |

Gli agenti condivisi (es. `vps-deploy-eng`, `reviewer`) arrivano da `exobrain/`.
Per usare il coordinatore come sessione principale: `claude --agent coordinator`.

## Deploy

Ogni push su `main` avvia [.github/workflows/deploy.yml](.github/workflows/deploy.yml):

1. **Validate:** `docker compose config` e build di prova dell'immagine.
2. **Build & push:** immagine `linux/arm64` su GHCR, taggata con lo short SHA del commit.
3. **Deploy:** copia `docker-compose.yml` e il `.env` di produzione sul VPS ed esegue
   `remote-deploy.sh` (rootless Podman, pod `pod_gmtechpartner`). Il container ascolta su
   `127.0.0.1:HOST_PORT` dietro il reverse proxy nginx del VPS, che gestisce il TLS.
4. **Health check** su `/`, `/success-stories.html` e `/products.html`; se fallisce, ripristina automaticamente la versione precedente.
5. Pulizia delle vecchie immagini su GHCR e notifica Slack.

**Rollback manuale:** da GitHub → Actions → Deploy → _Run workflow_, indicando in `image_tag`
lo short SHA di una versione già pubblicata.

**Configurazione GitHub richiesta**

- Secrets: `VPS_SSH_KEY`, `SLACK_WEBHOOK_URL`.
- Variabili obbligatorie: `VPS_HOST`, `VPS_USERNAME`, `VPS_SSH_FINGERPRINT` (SHA256 della host key).
- Variabili opzionali (sovrascrivono i default del workflow): `VPS_SSH_PORT` (22),
  `VPS_APP_DIR` (`gmtechpartner`), `HOST_PORT` (8030), `SERVER_NAME` (`gmtechpartner.it`),
  `CONTAINER_PORT` (80), `RESTART_POLICY`, `KEEP_IMAGES` (2), `KEEP_GHCR_VERSIONS`.
