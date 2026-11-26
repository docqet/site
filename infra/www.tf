# www.docqet.io redirects to docqet.io, keeping the path and query. The record
# points nowhere (100:: is the discard prefix); it only exists so www is
# proxied, and the redirect rule below sees its requests.
resource "cloudflare_dns_record" "www" {
  zone_id = data.cloudflare_zone.site.id
  name    = "www.${var.zone}"
  type    = "AAAA"
  content = "100::"
  proxied = true
  ttl     = 1
  comment = "Redirected to the apex by a rule. Managed by OpenTofu in docqet/site."
}

# The zone's one ruleset for redirects. If the zone already has one, from the
# dashboard, import it rather than creating this (see the README).
resource "cloudflare_ruleset" "redirects" {
  zone_id = data.cloudflare_zone.site.id
  name    = "Redirects"
  kind    = "zone"
  phase   = "http_request_dynamic_redirect"

  rules = [{
    ref         = "www_to_apex"
    description = "www to the apex, keeping the path and query"
    expression  = "(http.host eq \"www.${var.zone}\")"
    action      = "redirect"
    action_parameters = {
      from_value = {
        status_code           = 301
        preserve_query_string = true
        target_url = {
          expression = "concat(\"https://${var.zone}\", http.request.uri.path)"
        }
      }
    }
  }]
}
