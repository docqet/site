terraform {
  required_version = "~> 1.13"

  required_providers {
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 5.29"
    }
  }

  # State lives in Google Cloud Storage, created by hand once (see the
  # README), like Exalynt's other projects. The bucket is versioned, so a bad
  # state write can be rolled back. GCS locks the state itself, so two applies
  # can't run at once.
  backend "gcs" {
    bucket = "docqet-site-tofu-state"
    prefix = "site"
  }
}

# Reads its token from CLOUDFLARE_API_TOKEN: CI sets it from the
# CLOUDFLARE_TOFU_TOKEN secret (see the README).
provider "cloudflare" {}
