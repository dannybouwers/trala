# Description

A simple, modern, and dynamic dashboard for your Traefik services. This application automatically discovers services via the Traefik API and displays them in a clean, responsive grid. It's designed to be run as a lightweight, multi-arch Docker container.

## Features

### Automation first
- **Auto-Discovery:** Automatically fetches and displays all HTTP routers from your Traefik instance.
- **Icon Auto-Detection:** Intelligently finds the best icon for each service using selfh.st/icons as the main source.
- **Smart Grouping:** Automatically group services based on tags from selfh.st/apps.
- **Light/Dark Mode:** Automatic Light/Dark mode based on your OS settings.

### Configuration Overrides
Everything automatic can be overwritten with a single YAML configuration file, providing ultimate customization control.

### Additional Features
- **Multi-Host Support:** Aggregate services from multiple Traefik instances into one dashboard. See [Multi-Host](/docs/multi_host).
- **Manual Services:** Add custom services to your dashboard that aren't managed by Traefik.
- **Service Exclusion:** Hide specific services from the dashboard using router and entry point name exclusions.
- **Live Search & Sort:** Instantly filter and sort your services by name, URL, or priority.
- **External Search:** Use the search bar to quickly search the web with your configured search engine.
- **Minimizable Blocks:** Hold a block to enter customize mode and collapse the greeting, search, sort, and group controls into compact pills. See [Customization](/docs/customization#minimizable-blocks).
- **Lightweight & Multi-Arch:** Built with Go and a minimal Alpine base, the Docker image is small and compatible with `amd64` and `arm64` architectures.
- **Multi-Language Support:** Available in e.g. English, German, Dutch and French. See [Weblate](https://hosted.weblate.org/projects/trala/) for all available languages.
- **Custom CSS:** Restyle the dashboard or hide individual interface elements by mounting your own stylesheet. See [Customization](/docs/customization).

## Quick start

Get TraLa up and running in minutes. Add TraLa to your existing `docker-compose.yml`:

```yaml
# docker-compose.yml
services:
  traefik:
    image: "traefik"
    # ... your existing traefik configuration ...
    command:
      # ...
      - "--api.insecure=true" # Required for the dashboard to access the API

  trala:
    image: ghcr.io/dannybouwers/trala:latest
    environment:
      - TRAEFIK_API_HOST=http://traefik:8080
    labels:
      # Traefik Labels to expose TraLa itself
      - "traefik.enable=true"
      - "traefik.http.routers.trala.rule=Host(`trala.your-domain.com`)"
      - "traefik.http.services.trala.loadbalancer.server.port=8080"
      - "traefik.http.services.trala.loadbalancer.server.scheme=http"
```
