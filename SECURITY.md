# Security and privacy

## Data location

- Wordbook, inbox, and backups: `~/.dsh/plugins-data/dsh-word-veil/`.
- Default behavior has no telemetry and makes no runtime network requests.
- **Context refinement** is the only model path. It is enabled by default but makes **no model calls until both provider and model are configured**. Once configured, it uses the DSH model and sends only the current sentence, Chinese term and candidate English words. It never sends the full conversation, wordbook, exam dates or file paths. An unconfigured state shows a red warning in the panel header.

## Auto-capture

- Off by default; the first-run setup asks before enabling it.
- When enabled, the Host reads `user/message` events and stores only a candidate word plus a short context fragment (not the whole message).
- You can disable it, clear the inbox, or delete the data directory at any time.

## Local routes

- The Host exposes a prefix route under `/dsh-word-veil`.
- Requests from non-loopback addresses are rejected with 403.
- Request bodies are capped; malformed input returns a JSON error and never crashes the Host.

## Reporting

Use GitHub's private vulnerability reporting on the repository's **Security** tab for anything that could expose user data or allow code execution through pack data. Do not open a public issue with exploit details.

## Pack data

- Packs are JSON data only; the Host validates them and never evaluates code from a pack.
- Pack text is rendered as text, not HTML.
