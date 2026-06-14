# ============================================================================
#  GeneFlow 3D — Makefile
#  Comandi Docker per sviluppo e produzione.
# ============================================================================

# docker compose v2 (plugin). Per la v1 standalone usa: COMPOSE="docker-compose"
COMPOSE      ?= docker compose
DC_DEV       := $(COMPOSE) -f docker-compose.yml
DC_PROD      := $(COMPOSE) -f docker-compose.prod.yml
IMAGE        ?= geneflow3d:latest

# Colori per l'help
CYAN  := \033[36m
RESET := \033[0m

.DEFAULT_GOAL := help

## ----------------------------------------------------------------------------
## Sviluppo (Vite dev server con hot-reload)
## ----------------------------------------------------------------------------

.PHONY: up
up: ## Avvia l'ambiente di sviluppo in background e mostra la URL
	$(DC_DEV) up -d --build
	@echo ""
	@echo "  $(CYAN)GeneFlow 3D è in esecuzione$(RESET) 🧬"
	@echo "  Locale:  http://localhost:5173"
	@echo "  Rete:    http://$$(hostname -I 2>/dev/null | awk '{print $$1}'):5173"
	@echo ""
	@echo "  Log:   make logs"
	@echo "  Stop:  make down"
	@echo ""

.PHONY: up-fg
up-fg: ## Avvia lo sviluppo in foreground (log a schermo)
	$(DC_DEV) up

.PHONY: build
build: ## Builda l'immagine di sviluppo
	$(DC_DEV) build

.PHONY: down
down: ## Ferma e rimuove i container di sviluppo
	$(DC_DEV) down

.PHONY: restart
restart: down up ## Riavvia l'ambiente di sviluppo

.PHONY: logs
logs: ## Mostra i log (follow) del container di sviluppo
	$(DC_DEV) logs -f

.PHONY: shell
shell: ## Apre una shell dentro il container di sviluppo
	$(DC_DEV) exec dev sh

## ----------------------------------------------------------------------------
## Produzione (build statica servita da nginx)
## ----------------------------------------------------------------------------

.PHONY: prod-build
prod-build: ## Builda l'immagine di produzione
	$(DC_PROD) build

.PHONY: prod-up
prod-up: ## Avvia la build di produzione (http://localhost:8080)
	$(DC_PROD) up -d

.PHONY: prod-down
prod-down: ## Ferma la build di produzione
	$(DC_PROD) down

.PHONY: prod-logs
prod-logs: ## Log della build di produzione
	$(DC_PROD) logs -f

## ----------------------------------------------------------------------------
## Qualità del codice (eseguiti dentro l'immagine, niente Node locale richiesto)
## ----------------------------------------------------------------------------

.PHONY: install
install: ## Installa le dipendenze npm dentro il container
	$(DC_DEV) run --rm dev npm install

.PHONY: lint
lint: ## Esegue ESLint
	$(DC_DEV) run --rm dev npm run lint

.PHONY: typecheck
typecheck: ## Esegue il type-check TypeScript
	$(DC_DEV) run --rm dev npm run typecheck

.PHONY: check
check: lint typecheck ## Lint + typecheck

## ----------------------------------------------------------------------------
## Manutenzione
## ----------------------------------------------------------------------------

.PHONY: clean
clean: ## Rimuove container, volumi e immagini del progetto
	$(DC_DEV) down -v --remove-orphans
	$(DC_PROD) down -v --remove-orphans
	-docker rmi $(IMAGE)

.PHONY: prune
prune: ## Pulizia aggressiva del sistema Docker (ATTENZIONE)
	docker system prune -af

.PHONY: help
help: ## Mostra questo aiuto
	@echo ""
	@echo "GeneFlow 3D — comandi disponibili:"
	@echo ""
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | \
		awk 'BEGIN {FS = ":.*?## "}; {printf "  $(CYAN)%-14s$(RESET) %s\n", $$1, $$2}'
	@echo ""
