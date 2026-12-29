.PHONY: help build check check-links check-templates check-tutos serve push

help: ## Show help
	@grep -E '^[a-zA-Z_-]+:.*?##' $(MAKEFILE_LIST)

build: ## Build static site (all .md + assets -> dist/)
	@npm --prefix site run build

check-links: ## Audit all source and built-site links
	@bash scripts/check_links.sh

check-templates: ## Audit template references
	@bash scripts/check_templates.sh

check-tutos: ## Audit tutorial references
	@bash scripts/check_tutos.sh

check: check-links check-templates check-tutos ## Run all audits

serve: ## Serve dist/ locally on port 8765
	@python3 -m http.server 8765 --directory dist

push: ## Push main sequentially: gitlab FIRST, then github
	@echo "--> Pushing to gitlab..."
	git push gitlab main
	@echo "--> Pushing to github..."
	git push github main
