# TraLa

A modern, dynamic dashboard for Traefik services.

## ✨ Features

- **Auto-Discovery** — Automatically fetches and displays all HTTP routers from Traefik
- **Icon Auto-Detection** — Intelligently finds icons using selfh.st/icons
- **Smart Grouping** — Automatically group services based on tags
- **Light/Dark Mode** — Automatic theme based on OS settings
- **Manual Services** — Add custom services not managed by Traefik
- **Multi-Language** — Available in e.g. English, German, Dutch and French
- **Multi-Arch** — Built for amd64 and arm64 architectures
- **Multi-Host** — Aggregate services from multiple Traefik instances into one dashboard

## Screenshots

![TraLa Dashboard in Light Mode](website/src/assets/trala-light.png "TraLa dashboard showing Traefik services in light mode with a clean grid layout")

![TraLa Dashboard in Dark Mode](website/src/assets/trala-dark.png "TraLa dashboard showing Traefik services in dark mode with a responsive grid")

## 🚀 Quick Start

```yaml
services:
  trala:
    image: ghcr.io/dannybouwers/trala:latest
    environment:
      - TRAEFIK_API_HOST=http://traefik:8080
```

For the full documentation, visit **[trala.fyi](https://www.trala.fyi)**.

## 📖 Documentation

- [Quick Start](docs/README.md)
- [Setup](docs/setup.md)
- [Configuration](docs/configuration.md)
- [Icons](docs/icons.md)
- [Services](docs/services.md)
- [Multi-Host](/docs/multi_host.md)
- [Grouping](docs/grouping.md)
- [Manual Services](/docs/manual_services)
- [Search](docs/search.md)
- [Secure Traefik](/docs/secure_traefik.md)

## 🤝 Contributing

Contributions are welcome! Please read the [development guide](docs/development.md) for setup instructions. Pull requests that change application code automatically publish a `dev-pr-<N>` dev image you can pull to test unreleased work — see [Testing a Pull Request Build](docs/development.md#testing-a-pull-request-build).

## 🌐 Translations

[![Translation status](https://hosted.weblate.org/widget/trala/trala/matrix-auto.svg)](https://hosted.weblate.org/engage/trala/)

TraLa is available in multiple languages, and translations are managed through [Weblate](https://hosted.weblate.org/projects/trala/). You can:

- Submit translation suggestions as an anonymous user
- Edit existing translations if you have a registered account
- Review and translate new strings as they are added

See the [Contributing Guide](CONTRIBUTING.md) for more details on the translation workflow.

## 📜 License

MIT License — see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgements

This project was started to experience AI-assisted coding. It was initially developed in close collaboration with Google's Gemini. I provided the architectural direction, feature requirements, and debugging, while Gemini handled the bulk of the code generation. I've shared my experience in [this GitHub discussion](https://github.com/dannybouwers/trala/discussions/3).

I continued coding using [Kilo Code](https://kilo.ai), supported by mainly Qwen3, GLM, Grok Code and Mistral Devstral.

Special thanks to:

- **[Maria Letta](https://github.com/MariaLetta/free-gophers-pack)** for the wonderful Gopher logo used in the application.
- **[Ethan Sholly](https://github.com/shollyethan)** for providing the extensive, high-quality icon and apps database at [selfh.st](https://selfh.st) that powers the service icon discovery.