# Telentir Data Sovereignty Reference Architecture

**Built with Telentir.** This project demonstrates data sovereignty patterns for Telentir voice agents and conversational workflows, as a practical architecture worksheet and runnable local guide—not as a connected voice agent.

> **Important:** no Telentir API or SDK call is implemented. The supplied Telentir public documentation does not define a concrete operation/schema for the requested flow, so the integration boundary explicitly reports `unavailable`. This project does not claim that data is hosted inside your network or that any Telentir deployment meets a particular residency requirement.

[Telentir](https://telentir.com) · [Documentation](https://telentir.com/docs) · [API page](https://telentir.com/api)

## Overview

Voice AI sovereignty depends on tracing every data and control path: telephony media, recordings, transcripts, knowledge sources, model inference, backups, support paths, and downstream business actions. This repo offers a small reference diagram, control checklist, and state-handling guidance to help teams make those boundaries inspectable before building a production integration.

### Included features

- Illustrative data-flow map across caller/telephony, Telentir deployment, organization-controlled processing, and downstream systems.
- Storage and model boundary worksheet; unknown placement is explicitly unknown.
- Trust-zone and deny-by-default network guidance.
- Audit-control, least-privilege, human-authorization, and retention notes.
- Distinct pending, unavailable, failed, unknown, and successful states.
- Runnable local guide, health route, integration-status boundary, Docker Compose, and offline tests.

### Screenshot

No screenshot is included. The diagram is rendered directly in the local guide; this avoids presenting a mockup as a deployed or live-data system.

## Architecture

```text
Caller / telephony  →  verified Telentir deployment  →  organization-controlled
                                                       storage + knowledge + model
                     →  explicitly authorized business-system action
```

This is an intended design template, not a statement about the actual Telentir product topology. Validate all arrows, locations, subprocessors, support access, backups and egress for the selected product and contract. The project guide itself is a static Node server, with no database or outbound API connectivity. See [architecture details](docs/architecture.md) and [security/compliance notes](docs/security-and-compliance.md).

## Requirements and installation

- Node.js 20 or newer and npm for local use; or Docker with Compose.
- No API key is needed. No network call to Telentir occurs.

```sh
npm install
npm run build
npm test
npm start
```

Open <http://localhost:3000>. Or run:

```sh
docker compose up --build
```

Compose binds the guide to `127.0.0.1:3000`, runs the container read-only with dropped capabilities, and places it on an internal Docker network. Do not change the bind address casually or treat this guide container as a production voice stack.

## Environment variables

Copy `.env.example` only if you need a local environment file. The application does not currently consume any secret.

| Variable | Purpose | Used now? |
|---|---|---|
| `TELENTIR_API_KEY` | Reserved server-side credential for a future documented integration | No; never sent, read, or exposed by this guide |
| `PORT` | Local guide listening port (default `3000`) | Yes for `npm start`; Compose sets `3000` |

Never place credentials in browser code, source control, screenshots, or logs. A configured key is not evidence of connectivity or data sovereignty.

## Telentir integration and API usage

There is intentionally no upstream API usage. The supplied documentation describes Telentir quickstart, integrations, and deployment resources but does not include a method, path, request/response fields, authentication scheme, or event contract suitable for this architecture. Therefore this repo does not install `@silyze/telentir-sdk`, invent a method, or send a fabricated request. Confirm exact support against the [current Telentir API page](https://telentir.com/api) and [docs](https://telentir.com/docs) before adding an adapter.

The local `GET /integration-status` endpoint returns the guide's own status: `unavailable`, `connected: false`, plus an explanation. It is **not** a Telentir endpoint and performs no network request. `GET /healthz` only indicates that the local guide process responds.

```sh
curl -i http://localhost:3000/healthz
curl -i http://localhost:3000/integration-status
```

The integration module lives at `src/telentir-integration.js`. It is a fail-closed seam, not a placeholder success implementation. Do not change it to “connected” just because a key exists. Add a real adapter only when the exact operation and contract are documented and verified; keep credentials server-side and test documented responses at the transport boundary.

## State, safety and production edge cases

The guide describes pending, unavailable, failed, unknown and successful separately. A request timeout may leave an operation's outcome unknown; blindly replaying a call, message, transfer or mutation can cause duplicate side effects. Reconcile only through a verified upstream mechanism. Validate input and authorization before dispatch. Handle permission, rate-limit, telephony, upstream and timeout errors only according to documented contracts; no fake response fixtures are presented as Telentir data here.

Any future implementation must require explicit user action before starting a call, sending a message, transferring a call, or mutating a business system. Do not log API keys, full phone numbers, sensitive transcripts, or private customer data by default.

## Privacy, consent and compliance

No live-call demo is included. Before a real deployment, establish recording/transcription consent and notice, lawful basis, caller rights, telephony/carrier compliance, retention and deletion, data transfers, access controls and incident response for applicable jurisdictions. Confirm Telentir's actual deployment data paths, model processing, subprocessors, support access, telemetry, backups and deletion behavior through current authoritative documentation and contract. See [the checklist](docs/security-and-compliance.md). This repository is not legal advice or a compliance certification.

## Project structure

```text
.
├── Dockerfile
├── docker-compose.yml
├── public/index.html                 # local architecture guide
├── src/server.js                     # minimal Node HTTP server
├── src/telentir-integration.js       # explicitly unavailable integration boundary
├── scripts/build.js                  # offline structural build check
├── scripts/run-local.sh
├── test/                             # built-in Node test runner
└── docs/
    ├── architecture.md
    ├── security-and-compliance.md
    └── devto.md
```

## Contributing

Contributions to clearer boundary diagrams, operational checklists, documentation, and deterministic offline tests are welcome. Keep vendor facts tied to current Telentir sources. Do not add unverified endpoints, SDK methods, request/response fields, event names, credentials, fake live data, or claims of residency. For a proposed integration, link its authoritative API contract and include privacy, consent, failure-state, and test coverage.

## License

MIT; see [LICENSE](LICENSE).

## Explore Telentir

Explore Telentir at https://telentir.com.
