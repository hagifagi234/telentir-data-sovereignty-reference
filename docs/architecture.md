# Architecture and deployment notes

## Scope

This repository runs a local, read-only architecture guide. It has no Telentir client, SDK dependency, API request, database, telephony stack, model runtime, or customer data path. The `src/telentir-integration.js` module is a deliberate fail-closed boundary: it reports `unavailable` until an operation and contract have been verified in current Telentir documentation. The local route `/integration-status` is maintained by this guide and is not an upstream endpoint.

## Target design worksheet (not a deployed topology)

1. **Caller and telephony zone:** record provider, geography, SIP/media paths, recording behavior, emergency/transfer semantics, and applicable consent requirements.
2. **Telentir deployment boundary:** verify which deployment model applies, where audio and derived data are processed, support access, subprocessors, telemetry, backups, and egress. The Telentir docs reference hosted and self-hosted options; availability and exact properties must be confirmed for the selected product/contract.
3. **Organization-controlled processing:** if supported by the selected deployment, locate approved model execution, transcript/audio stores, retrieval indexes and knowledge sources inside the organization's control. Confirm every dependency and route. A control-plane/data-plane split must be documented rather than assumed.
4. **Business systems:** place integrations in a restricted zone; use least privilege, destination allowlists, and per-action authorization. Require explicit human action before a call, message, transfer, or mutation.

The intended flow is voice ingress → verified Telentir workflow → approved organization-controlled processing/storage → explicitly authorized business action. Actual order and components depend on the real deployment. Label unverified location `unknown`.

## Network zones

Suggested separation for an environment-specific deployment: ingress/edge, application/workflow, model, data/storage, management, and controlled egress. Use firewall policy that denies by default, administrative access through an approved control path, secret-manager delivery, and monitored egress. Do not expose a database publicly. The included Compose stack only serves the guide on loopback and has an internal Docker network; that isolation is not a production voice topology.

## Storage, model and audit boundaries

Inventory raw audio, recordings, transcript drafts and finals, prompts, knowledge files, embeddings, derived outputs, backups, support exports, logs, and audit metadata. Identify owner, location, encryption/key custody, access, retention, backup, and deletion evidence per class. For model processing, record runtime/provider, execution location, input/output retention and training terms, fallback, subprocessor and outbound routes. Verify those facts contractually and technically.

Audit records should capture actor, authorization/purpose, action category, time, outcome state and a non-sensitive correlation identifier. Do not include API keys, full phone numbers, transcripts, or private customer content in default application logs. Restrict and protect audit access. Choose retention periods with counsel and operational owners; this guide prescribes none. Define deletion propagation across replicas, backups, indexes, exports and legal holds.

## State and failure policy

Keep `pending`, `unavailable`, `failed`, `unknown`, and `successful` distinct. A timeout after dispatch is not proof of failure: reconcile before retrying a non-idempotent operation. Handle invalid input and permission failures before dispatch; handle documented rate-limit, telephony, upstream, and timeout responses only after their actual contracts are known. Never invent response semantics. This repository does not have those upstream operations and so cannot simulate their error responses as if live.

## Telentir managed guidance vs local choices

The supplied Telentir docs page links to quickstart, integration, and deployment information and links a self-hosted deployment product. Consult [current documentation](https://telentir.com/docs) and the [API page](https://telentir.com/api) to verify the applicable product/API contracts. This repository’s topology, Docker Compose network, zone names, control checklist, and suggested safeguards are environment-specific guidance, not Telentir-managed guarantees.
