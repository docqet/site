locals {
  # What `npm run build` writes. Build before every plan or apply: the assets
  # are uploaded from here, and a change to any file changes the plan.
  dist = "${path.module}/../dist"
}

# The site: dist/ as static assets on a Worker. A request for a file in dist/
# gets that file; anything else goes to worker.js, which hands it to the
# assets, where not_found_handling answers with dist/404.html and a 404.
resource "cloudflare_workers_script" "site" {
  account_id         = var.account_id
  script_name        = "docqet-site"
  main_module        = "worker.js"
  content_file       = "${path.module}/worker.js"
  content_sha256     = filesha256("${path.module}/worker.js")
  compatibility_date = "2026-11-01"

  bindings = [{
    name = "ASSETS"
    type = "assets"
  }]

  assets = {
    directory = local.dist
    config = {
      html_handling      = "auto-trailing-slash"
      not_found_handling = "404-page"
      # Vite fingerprints everything under /assets/, so it can be cached for
      # good. The content security policy allows inline styles because MUI's
      # styling engine (Emotion) injects them at runtime.
      headers = <<-EOT
        /*
          Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'none'
          Strict-Transport-Security: max-age=31536000
          X-Content-Type-Options: nosniff
          Referrer-Policy: strict-origin-when-cross-origin
          Permissions-Policy: camera=(), microphone=(), geolocation=()
        /assets/*
          Cache-Control: public, max-age=31536000, immutable
      EOT
    }
  }

  observability = {
    enabled = true
  }
}

# Served only at docqet.io, not also at a workers.dev address.
resource "cloudflare_workers_script_subdomain" "site" {
  account_id       = var.account_id
  script_name      = cloudflare_workers_script.site.script_name
  enabled          = false
  previews_enabled = false
}

# docqet.io itself. Cloudflare creates and owns the apex's DNS record and
# certificate for a Worker's custom domain, so neither is declared here. It
# fails if the apex already has an A, AAAA or CNAME record: delete that first.
resource "cloudflare_workers_custom_domain" "apex" {
  account_id = var.account_id
  zone_id    = data.cloudflare_zone.site.id
  hostname   = var.zone
  service    = cloudflare_workers_script.site.script_name
}
