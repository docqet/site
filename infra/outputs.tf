output "url" {
  description = "Where the site is served."
  value       = "https://${cloudflare_workers_custom_domain.apex.hostname}"
}
