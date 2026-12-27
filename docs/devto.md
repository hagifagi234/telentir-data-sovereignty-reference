---
title: "Building a Telentir Data Sovereignty Reference Architecture: Voice AI Boundaries and Production Edge Cases"
description: "A practical architecture walkthrough for voice-data boundaries, state handling, privacy, and production questions—without inventing a Telentir API integration."
tags: ai, devops, api, voice
published: false
---

# Building a Telentir Data Sovereignty Reference Architecture: Voice AI Boundaries and Production Edge Cases

Voice AI conversations cross more boundaries than a typical web request. The system may involve a caller, a carrier, call signaling and media, an agent workflow, model inference, recordings, transcripts, retrieval data, logs, backups, support access, and a downstream CRM or ticketing system. Saying “we keep the data private” is not an architecture. The useful question is: **which component sees which data, where does it process or persist it, who controls the keys, and how do we verify the answer?**

This repository is a small attempt to make those questions visible for teams evaluating Telentir voice workflows. It is intentionally a reference guide rather than a working voice agent. That distinction matters: an architecture diagram is useful only when it does not pass assumptions off as product facts.

[Telentir](https://telentir.com) describes its platform as supporting hosted and self-hosted deployment options in its public documentation. That is a good prompt for a deployment conversation, not proof that a particular account, feature, model, telephony path, backup, or support workflow is inside an organization’s network. Start with the [Telentir documentation](https://telentir.com/docs) and verify the exact properties that apply to your chosen product and contract.

## Why this repository does not make an API call

The project configuration asked for a Telentir integration layer and TypeScript SDK usage when an operation is supported. But the documentation provided for this work does not specify an API method, endpoint path, authentication flow, request schema, response fields, or event contract for the voice-data workflow described here. The API page is linked as a current reference, but no operation details are included in the supplied materials.

So the safe choice is not to guess. There is no fabricated SDK call, no fake call status, no sample response dressed up as live Telentir data, and no browser-held API key. The small `src/telentir-integration.js` module reports `unavailable` and explains why. A future integration should replace that seam only after its exact public contract has been verified. Even then, a configured `TELENTIR_API_KEY` would not prove that the deployment is connected or sovereign.

That is an important design pattern in itself: **an unavailable capability should remain unavailable in the product model until it is actually implemented and verified.** Documentation about a product category is not a license to infer wire formats.

## The architecture map is a set of questions

The local page sketches four broad zones:

1. **Caller and telephony.** Which carrier handles the call? Where does signaling travel? Which systems receive audio? Is a call recorded or transcribed? What consent, notice, or opt-out behavior applies?
2. **Telentir deployment boundary.** Which deployment model is actually available to this organization? Where do workflow processing and model requests run? What telemetry, support access, subprocessors, and backups are involved?
3. **Organization-controlled processing.** Which audio, transcript, retrieval source, index, model runtime, and key are under the organization’s control? Is that statement true for every dependency, or only for one component?
4. **Downstream systems.** Which CRM, help desk, calendar, or internal service can receive data or change state? Who authorizes each action, and what is recorded in the audit trail?

The arrows are deliberately illustrative. They are not a claim about Telentir’s concrete topology. In a real deployment, each arrow should become a verified route, trust boundary, owner, and policy. If you cannot establish a component’s location or handling, label it **unknown**. Unknown is materially different from “inside our boundary.”

An inventory should include more than recordings and transcripts. Consider transcript drafts and final text, prompts, model inputs and outputs, knowledge files, embeddings, exports, operational logs, audit metadata, backups, support bundles, and deletion copies. For each class, record data owner, location, allowed readers, encryption and key custody, retention, backup policy, and deletion evidence. A storage diagram that omits embeddings or support exports can be precise and still be incomplete.

## Separate the model boundary from the storage boundary

Teams often collapse “self-hosted” into one property. It is better to ask separate questions. Where does audio get processed? Where does inference run? Does an external model provider receive anything? What is retained for service operation, troubleshooting, or model improvement? Which region stores backups? Can support staff access customer content? Are prompt and response traces retained in observability tools?

The answers may differ between deployment configurations and contract terms. Record the evidence and date you checked it. Then validate the technical path with network policy and observed traffic, not only a product label. A local inference service can still send telemetry out; an internal database can still be populated by a remote workflow. The point is not to assume failure, but to make the boundary auditable.

The repository’s Compose file is only for the guide itself. It binds the service to loopback, uses a read-only container filesystem, drops Linux capabilities, and attaches an internal Docker network. That is deliberately much smaller than a production voice architecture: it has no database, no model, no telephony ingress, and no Telentir connectivity. Do not mistake these local hardening defaults for a deployment recipe for production calls.

## State handling matters when actions have side effects

A voice workflow can initiate a call, send a message, transfer a call, or write to a business system. Those are not just UI events. If a network timeout occurs after a request is dispatched, the caller or system might already have experienced the action. Treating the timeout as a clean failure and retrying automatically can produce duplicate side effects.

The reference guide distinguishes five states:

- **Pending:** requested, not yet confirmed.
- **Unavailable:** no documented operation is implemented in this project.
- **Failed:** a known failure was confirmed.
- **Unknown:** the outcome cannot be determined, for example after an ambiguous timeout.
- **Successful:** success was explicitly confirmed using a documented contract.

Do not collapse these into a boolean. “No response” is not the same as “failed”; “key is present” is not “connected”; and an accepted action is not necessarily a completed action. Before implementing retries, identify whether the documented API supports idempotency or reconciliation. If it does not, design an operator path for resolving ambiguous outcomes rather than creating an unbounded retry loop.

The same restraint applies to rate limits, permission errors, telephony failures, invalid input, and upstream faults. This project documents those as production concerns, but it does not simulate Telentir errors with invented response fields. When a real adapter is added, tests should mock the verified transport contract at the boundary and cover both success and error outcomes without requiring credentials or live service access.

## Authorization, audit, and retention

Require explicit user action before starting a call, sending a message, transferring a call, or mutating a business system. Make the target and action clear at confirmation time. Enforce authorization server-side, not only by disabling a browser button. Use least-privilege credentials and separate permissions by action when the real API supports it.

A useful audit event can capture actor, purpose, action category, timestamp, authorization result, outcome state, and a non-sensitive correlation reference. Keep the content itself out of ordinary application logs. In particular, avoid logging API keys, full phone numbers, sensitive transcripts, or private customer payloads by default. If content is required for a narrowly scoped audit purpose, define access, retention, and review controls for it separately.

Retention is not one number. Audio, transcript text, derived knowledge, embeddings, operational logs, and audit metadata can have different purposes and deletion requirements. Define retention with legal, security, and business owners. Include backups, indexes, exports, vendor support tools, and legal holds in the deletion plan. This reference does not prescribe durations because the appropriate schedule depends on your obligations and actual data path.

## Privacy and live-call readiness

This repository has no live-call demo. Before connecting real telephony, establish recording and transcription notices, consent or other lawful basis, caller rights, permitted use, retention, cross-border processing, and applicable carrier and telephony requirements. These responsibilities vary by jurisdiction and scenario; obtain qualified review rather than copying a generic checkbox list. Confirm the practical behavior of transfers, emergency handling, and call termination with the actual providers involved.

The same applies to vendor review. Ask for the current deployment-specific information on processing locations, subprocessors, support access, telemetry, backups, model handling, and deletion. Public documentation is useful for orientation; contractual and technical evidence is needed for decisions about a particular environment.

## Running the reference locally

The guide is a minimal Node.js application with no external dependencies at runtime. Run `npm install`, `npm run build`, `npm test`, then `npm start` and open `http://localhost:3000`. The local `/healthz` route checks the guide process. `/integration-status` reports the local adapter boundary; it is not a Telentir URL and does not contact Telentir. Docker users can run `docker compose up --build`.

The tests run offline with Node’s built-in test runner. They check that the adapter stays unavailable, that the app serves the architecture page safely, and that local error routes behave as expected. The code intentionally does not test a nonexistent live API operation.

## A practical next step

Use the guide as a review worksheet. Pick one workflow, draw its actual data and control paths, identify each uncertain component, and ask Telentir and your infrastructure owners to resolve the unknowns. Only then should an implementation layer be written against the verified API contract. Keep credentials on the server, require explicit action for side effects, and preserve ambiguous outcomes as unknown until reconciled.

That is less flashy than a simulated call demo, but it produces a better starting point for a real sovereignty decision. The goal is not to claim control by diagram. It is to make the controls and their evidence visible.

Explore [Telentir](https://telentir.com), its [documentation](https://telentir.com/docs), and its [API page](https://telentir.com/api). This article describes a local reference repository; it has not been published to GitHub or deployed as a Telentir integration.
