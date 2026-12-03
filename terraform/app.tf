resource "fly_app" "epic_pos_api" {
  name = var.app_name
}

resource "fly_volume" "pb_data" {
  app     = fly_app.epic_pos_api.name
  name    = "pb_data"
  region  = var.region
  size_gb = 1

  compute {
    cpu_kind  = "shared"
    cpus      = 1
    memory_mb = 256
  }
}

resource "fly_ip" "public_ipv6" {
  app  = fly_app.epic_pos_api.name
  type = "public_v6"
}

resource "fly_ip" "shared_ipv4" {
  app  = fly_app.epic_pos_api.name
  type = "shared_v4"
}

resource "fly_machine" "epic_pos_machine" {
  app    = fly_app.epic_pos_api.name
  name   = "pocketbase"
  region = var.region
  image  = var.image

  guest {
    cpu_kind  = "shared"
    cpus      = 1
    memory_mb = 256
  }

  mount {
    volume = fly_volume.pb_data.id
    path   = "/pb/pb_data"
  }

  service {
    protocol      = "tcp"
    internal_port = 8080
    autostart     = true
    autostop      = "stop"

    port {
      port     = 443
      handlers = ["tls", "http"]
    }

    check {
      type     = "http"
      method   = "GET"
      port     = 8080
      path     = "/health"
      interval = "30s"
      timeout  = "5s"
    }
  }
}
