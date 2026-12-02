# Configuration

TraLa can be configured using a YAML configuration file and environment variables. Environment variables take precedence over settings in the configuration file.

## Configuration File

A sample configuration file:

```yaml
# configuration.yml
version: 4.0

# Environment settings
environment:
  # Icon settings
  selfhst_icon_url: https://cdn.jsdelivr.net/gh/selfhst/icons/

  # Search engine URL
  search_engine_url: https://duckduckgo.com/?q=

  # Refresh interval in seconds
  refresh_interval_seconds: 30

  # Log level: info, debug
  log_level: info

  # Language: ISO 639-1 codes (e.g. en, de, nl, fr)
  language: nl

  # Smart grouping configuration
  grouping:
    enabled: true
    columns: 3
    tag_frequency_threshold: 0.9
    min_services_per_group: 2

  # Traefik API configuration (single or multiple instances)
  traefik:
    # Legacy single-instance format
    api_host: http://traefik:8080
    enable_basic_auth: false
    insecure_skip_verify: false
    basic_auth:
      username: username
      password: password
      password_file: /run/secrets/basic_auth_password

    # Multi-instance format (recommended for more than one Traefik proxy)
    # instances:
    #   - name: public
    #     api_host: http://traefik:8080
    #   - name: arr
    #     api_host: http://traefik-arr:8080
    #     enable_basic_auth: true
    #     basic_auth:
    #       username: proxy
    #       password_file: /run/secrets/basic_auth_password
```

### Mounting the Configuration File

To use a configuration file with Docker, mount it into the container:

```yaml
# docker-compose.yml
services:
  trala:
    image: trala
    volumes:
      - ./configuration.yml:/config/configuration.yml:ro
```

## Custom CSS

TraLa can load an optional user-provided stylesheet from `/config/custom.css`, served at `/custom.css`. This is a fixed path — no configuration key is required — and it can be used to restyle the dashboard or hide individual interface elements such as the search bar, sort controls, greeting, or footer.

```yaml
# docker-compose.yml
services:
  trala:
    volumes:
      - ./custom.css:/config/custom.css:ro
```

See [Customization](/docs/customization) for details, mounting options, and ready-to-use snippets (including hiding interface elements).

## Environment Variables

Environment variables override settings from the configuration file. Variable names are derived by converting the YAML key path under `environment.` to uppercase and replacing dots with underscores (e.g. `environment.grouping.columns` → `GROUPING_COLUMNS`). Every `environment.*` option follows this rule, so new options gain environment variable support automatically.

### Docker Compose Example

Here's how to configure TraLa using environment variables in Docker Compose:

```yaml
# docker-compose.yml
services:
  trala:
    image: trala
    environment:
      - TRAEFIK_API_HOST=http://traefik:8080
      - REFRESH_INTERVAL_SECONDS=30
      - LOG_LEVEL=info
      - LANGUAGE=en
      - GROUPING_ENABLED=true
      - GROUPING_COLUMNS=3
```

### Common Variables

| Environment Variable | Description | Default |
|---------------------|-------------|---------|
| `TRAEFIK_API_HOST` | The full base URL of your Traefik API | (required) |
| `REFRESH_INTERVAL_SECONDS` | Auto-refresh interval | `30` |
| `SEARCH_ENGINE_URL` | Search engine URL | `https://www.google.com/search?q=` |
| `LOG_LEVEL` | Log level: `info` or `debug` | `info` |
| `LANGUAGE` | Language: ISO 639-1 code (see [Weblate](https://hosted.weblate.org/projects/trala/) for available translations) | `en` |
| `SELFHST_ICON_URL` | Base URL for icon endpoint | `https://cdn.jsdelivr.net/gh/selfhst/icons/` |

### Grouping Variables

| Environment Variable | Description | Default |
|---------------------|-------------|---------|
| `GROUPING_ENABLED` | Enable smart grouping | `true` |
| `GROUPING_COLUMNS` | Number of columns (1-6) | `3` |
| `GROUPING_TAG_FREQUENCY_THRESHOLD` | Tag frequency threshold (0.0-1.0) | `0.9` |
| `GROUPING_MIN_SERVICES_PER_GROUP` | Min services per group | `2` |

> [!NOTE]
> `GROUPED_COLUMNS` is a deprecated alias of `GROUPING_COLUMNS` and will be removed in a future release. Prefer `GROUPING_COLUMNS`.

### Traefik API Variables

| Environment Variable | Description | Default |
|---------------------|-------------|---------|
| `TRAEFIK_API_HOST` | The full base URL of your Traefik API | (required) |
| `TRAEFIK_ENABLE_BASIC_AUTH` | Enable basic auth | `false` |
| `TRAEFIK_INSECURE_SKIP_VERIFY` | Skip SSL verification | `false` |
| `TRAEFIK_BASIC_AUTH_USERNAME` | Basic auth username | - |
| `TRAEFIK_BASIC_AUTH_PASSWORD` | Basic auth password | - |
| `TRAEFIK_BASIC_AUTH_PASSWORD_FILE` | Path to password file | - |

These variables apply to the **first** instance in single-instance mode. In multi-instance mode they are ignored with a warning — use the indexed `TRAEFIK_INSTANCES_<n>_*` form instead (see [Multiple Instances via Environment Variables](#multiple-instances-via-environment-variables) below).

### Multiple Instances via Environment Variables

Traefik instances can also be configured with indexed environment variables of the form `TRAEFIK_INSTANCES_<n>_<OPTION>`, where `<n>` is the 1-based instance number (e.g. `TRAEFIK_INSTANCES_1_API_HOST=http://traefik:8080`). These variables merge with the `instances` list from the configuration file by index.

See [Multi-Host Support](/docs/multi_host#configuring-instances-with-environment-variables) for the full variable table and the merge rules.


## Traefik Configuration

TraLa connects to one or more [Traefik instances](/docs/multi_host). Both the legacy single-instance format and the new multi-instance list are supported.

### Single Instance (legacy)

```yaml
# configuration.yml
environment:
  traefik:
    api_host: http://traefik:8080
    enable_basic_auth: false
    insecure_skip_verify: false
    basic_auth:
      username: username
      password: password
      password_file: /run/secrets/basic_auth_password
```

### Multiple Instances

```yaml
# configuration.yml
environment:
  traefik:
    instances:
      - name: public
        api_host: http://traefik:8080
      - name: arr
        api_host: http://traefik-arr:8080
        enable_basic_auth: true
        basic_auth:
          username: proxy
          password_file: /run/secrets/basic_auth_password
```

When an `instances` list is present (with more than one entry), TraLa runs in **multi-host mode**, which adds a per-host view and a "Mix Hosts" toggle in the dashboard. See [Multi-Host Support](/docs/multi_host) for details.

> [!NOTE]
> The legacy `TRAEFIK_*` environment variables override file values for the **single-instance** format only. In multi-host mode they are ignored with a warning — use the indexed `TRAEFIK_INSTANCES_<n>_*` variables instead (see [Multi-Host Support](/docs/multi_host#configuring-instances-with-environment-variables)).

## Language Settings

TraLa supports multiple languages. Translations are managed via [Weblate](https://hosted.weblate.org/projects/trala/). Languages are set using [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) two-letter language codes.

Available languages include, but are not limited to:

- `en` — English (default)
- `de` — German
- `nl` — Dutch
- `fr` — French

Set the language using the `LANGUAGE` environment variable or the `language` key in the configuration file.

To contribute a new translation, visit the [TraLa project on Weblate](https://hosted.weblate.org/engage/trala/).

## Logging

Set the log level using the `LOG_LEVEL` environment variable:

- `info` — Default, shows informational messages
- `debug` — Verbose logging, useful for troubleshooting icon-finding issues

To view the effective configuration at startup, enable debug logging.
