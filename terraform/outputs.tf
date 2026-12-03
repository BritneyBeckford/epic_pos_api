output "app_name" {
  description = "Fly application name."
  value       = fly_app.epic_pos_api.name
}

output "app_url" {
  description = "Public HTTPS endpoint, accessible over shared IPv4 and IPv6."
  value       = "https://${fly_app.epic_pos_api.name}.fly.dev"
}

output "health_url" {
  description = "PocketBase health route."
  value       = "https://${fly_app.epic_pos_api.name}.fly.dev/health"
}
