# Terraform

Uses the community `ampbase-io/fly` provider pinned to 0.3.8 and Fly's Machines
API. Terraform 1.11 or newer is required.

The development defaults are:

- One Machine with 1 shared CPU and 256 MB RAM in `iad` (Ashburn).
- One 1 GB volume mounted at `/pb/pb_data`, placed for the same Machine size.
- Free shared public IPv4 and public IPv6, both managed by Terraform.
- HTTPS on port 443, forwarded to PocketBase on port 8080.
- A `GET /health` check every 30 seconds.
- Autostop when idle and autostart on incoming requests. The first request after
  a stop has a cold start; persistent volume and stopped rootfs storage remain
  billable. Background jobs do not run while the Machine is stopped.

To keep the Machine always running, set `service.autostop` to `"off"` in
`app.tf`. If more RAM is needed, update both `guest.memory_mb` and the volume's
`compute.memory_mb` to match.

## Deploy

The provider requires an organization-scoped token in `FLY_API_TOKEN`. The
provider's `org_slug` is set to `personal` in `main.tf`.

The app `epic-pos-api` already exists, and its private registry contains the
Linux AMD64 image `registry.fly.io/epic-pos-api:dev-001`. From this directory:

```sh
terraform init
terraform plan -var='image=registry.fly.io/epic-pos-api:dev-001'
terraform apply -var='image=registry.fly.io/epic-pos-api:dev-001'
```

Terraform does not build or push images. For later versions, build and push a
new tag from the project root, then supply that image to Terraform:

```sh
fly auth docker
docker build --platform linux/amd64 -t registry.fly.io/epic-pos-api:dev-002 .
docker push registry.fly.io/epic-pos-api:dev-002
```

## Existing resources and state

The old local state was backed up outside the repository and removed during the
provider migration. The existing app and IPv6 address were left on Fly.
`imports.tf` adopts those specific existing resources on the next apply; retain
it until that import succeeds. Remove or adjust those import declarations when
using this configuration for a different app.

No Machine or volume existed at the time of the reset. The next apply creates
them and allocates shared IPv4. Review the plan before applying.

Terraform currently uses local state. Configure HCP Terraform or another remote
backend before sharing state with GitHub Actions. Commit `.terraform.lock.hcl`;
local state, plans, and variable files are excluded from version control.

Provider documentation: https://github.com/ampbase-io/terraform-provider-fly
