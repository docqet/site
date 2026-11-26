data "cloudflare_zone" "site" {
  filter = {
    name    = var.zone
    account = { id = var.account_id }
  }
}

# Plain HTTP requests are redirected to HTTPS, for every hostname in the zone.
resource "cloudflare_zone_setting" "always_use_https" {
  zone_id    = data.cloudflare_zone.site.id
  setting_id = "always_use_https"
  value      = "on"
}

resource "cloudflare_zone_setting" "min_tls_version" {
  zone_id    = data.cloudflare_zone.site.id
  setting_id = "min_tls_version"
  value      = "1.2"
}
