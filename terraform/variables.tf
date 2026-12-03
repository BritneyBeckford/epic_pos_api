variable "app_name" {
  description = "Globally unique Fly application name."
  type        = string
  default     = "epic-pos-api"
}

variable "region" {
  description = "Fly region for both the Machine and its persistent volume."
  type        = string
  default     = "iad"
}

variable "image" {
  description = "Published Linux AMD64 image built from this project's Dockerfile (prefer an immutable tag or digest)."
  type        = string
  nullable    = false

  validation {
    condition     = trimspace(var.image) != ""
    error_message = "Provide a published Docker image reference for the PocketBase application."
  }
}
