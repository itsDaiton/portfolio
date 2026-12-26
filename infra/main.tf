terraform {
  required_version = "~> 1.17.0"

  # State lives in HCP Terraform. Its organization is read from TF_CLOUD_ORGANIZATION.
  cloud {
    workspaces {
      name = "portfolio"
    }
  }

  required_providers {
    vercel = {
      source  = "vercel/vercel"
      version = "~> 5.33"
    }
  }
}

locals {
  manifest = yamldecode(file("${path.module}/../manifest.yml"))
}

# The deploy workflow signs in with a GitHub OIDC token, so no Vercel token is stored.
provider "vercel" {
  team = local.manifest.team
}

# No git_repository: GitHub Actions deploys, so Vercel must not build pushes as well.
resource "vercel_project" "portfolio" {
  name      = local.manifest.name
  framework = local.manifest.framework

  lifecycle {
    prevent_destroy = true
  }
}

# DNS is hosted at WEDOS, outside Terraform.
resource "vercel_project_domain" "apex" {
  project_id = vercel_project.portfolio.id
  domain     = local.manifest.domain
}

output "project_id" {
  value = vercel_project.portfolio.id
}

output "team_id" {
  value = vercel_project.portfolio.team_id
}
