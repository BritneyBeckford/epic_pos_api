# Existing resources retained on Fly when local state was reset. The next
# apply adopts them into ampbase-io/fly state rather than creating duplicates.
import {
  to = fly_app.epic_pos_api
  id = var.app_name
}

import {
  to = fly_ip.public_ipv6
  id = "${var.app_name}/2a09:8280:1::237:bc08:0"
}
