variable "account_id" {
  description = "The Cloudflare account that owns the docqet.io zone and runs the Worker. Required, with no default: set TF_VAR_account_id."
  type        = string
}

variable "zone" {
  description = "The zone the site is served from, at its apex."
  type        = string
  default     = "docqet.io"
}
