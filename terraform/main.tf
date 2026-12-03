terraform {
  required_version = ">= 1.11.0"

  required_providers {
    fly = {
      source  = "ampbase-io/fly"
      version = "0.3.8"
    }
  }
}

provider "fly" {
  org_slug = "personal"
}
