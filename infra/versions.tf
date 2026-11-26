terraform {
  required_version = ">= 1.10"

  required_providers {
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 5.29"
    }
  }

  # State lives in an R2 bucket on the same Cloudflare account. R2 speaks S3,
  # so this is the S3 backend pointed at it: the endpoint comes from
  # AWS_ENDPOINT_URL_S3 and the R2 API token's keys from AWS_ACCESS_KEY_ID and
  # AWS_SECRET_ACCESS_KEY (see the README). The skips turn off the AWS-only
  # checks R2 doesn't support.
  backend "s3" {
    bucket = "docqet-tofu-state"
    key    = "site/terraform.tfstate"
    region = "auto"

    use_lockfile                = true
    use_path_style              = true
    skip_credentials_validation = true
    skip_region_validation      = true
    skip_requesting_account_id  = true
    skip_metadata_api_check     = true
    skip_s3_checksum            = true
  }
}

# Reads its token from CLOUDFLARE_API_TOKEN.
provider "cloudflare" {}
