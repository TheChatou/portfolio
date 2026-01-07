# **************************************************************************** #
#  Vite + React + TypeScript - Makefile
# **************************************************************************** #

NAME        := portfolio
PKG_MANAGER := npm

# Default target
.PHONY: all
all: help

# ---------------------------------------------------------------------------- #
# Core
# ---------------------------------------------------------------------------- #

.PHONY: install
install:
	$(PKG_MANAGER) install

.PHONY: dev
dev:
	$(PKG_MANAGER) run dev

.PHONY: build
build:
	$(PKG_MANAGER) run build

.PHONY: preview
preview:
	$(PKG_MANAGER) run preview

# ---------------------------------------------------------------------------- #
# Quality
# ---------------------------------------------------------------------------- #

.PHONY: lint
lint:
	$(PKG_MANAGER) run lint

# If you add tests later (vitest, etc.), this will work once package.json has "test"
.PHONY: test
test:
	-$(PKG_MANAGER) run test

# ---------------------------------------------------------------------------- #
# Cleaning
# ---------------------------------------------------------------------------- #

.PHONY: clean
clean:
	rm -rf dist

.PHONY: fclean
fclean: clean
	rm -rf node_modules
	rm -f package-lock.json

.PHONY: re
re: fclean install

# ---------------------------------------------------------------------------- #
# Helpers
# ---------------------------------------------------------------------------- #

.PHONY: status
status:
	@echo "Project: $(NAME)"
	@echo "Node: $$(node -v 2>/dev/null || echo 'not found')"
	@echo "NPM : $$(npm -v 2>/dev/null || echo 'not found')"
	@echo "Pwd : $$(pwd)"
	@echo "Git : $$(git rev-parse --abbrev-ref HEAD 2>/dev/null || echo 'no git repo')"

.PHONY: help
help:
	@echo ""
	@echo "Targets:"
	@echo "  install  - install dependencies"
	@echo "  dev      - start dev server"
	@echo "  build    - build production bundle"
	@echo "  preview  - preview production build locally"
	@echo "  lint     - run linter (if configured)"
	@echo "  test     - run tests (if configured)"
	@echo "  clean    - remove dist/"
	@echo "  fclean   - remove dist/, node_modules/, package-lock.json"
	@echo "  re       - full reinstall (fclean + install)"
	@echo "  status   - show environment info"
	@echo ""
