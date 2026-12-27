# Security, privacy and compliance checklist

This is architecture guidance, not legal advice or a compliance certification.

- **Credentials:** `TELENTIR_API_KEY` is shown only as an optional server-side environment variable in `.env.example`. The app does not read it, send it, or expose it to browsers. Use a secret manager in deployment; never commit `.env`, print secrets, or use `NEXT_PUBLIC_`-style client exposure.
- **Data minimization:** do not put real caller details, audio, transcripts, credentials, or production measurements in this demo, issue tracker, logs, screenshots, or test fixtures. Default server output contains no request body or headers.
- **Consent and telephony:** before any live-call implementation, establish recording/transcription notice and consent where required, lawful basis, caller rights, retention, cross-border processing, emergency/transfer behavior, and carrier/telephony obligations with qualified counsel and providers. Rules vary by jurisdiction and scenario.
- **Authorization:** require explicit user action before initiating calls, sending messages, transferring calls, or performing business-system mutations. Display the recipient/target and action; validate permissions server-side and audit the decision.
- **Retention and deletion:** choose documented, purpose-limited schedules for each data class. Include replicas, backups, derived embeddings, exports, support tools and legal holds; test deletion evidence.
- **Access and network:** least privilege, protected admin access, private storage, no public database exposure, deny-by-default egress, secure key rotation, patching, incident response, and tested backups.
- **Vendor verification:** obtain current Telentir contract/security materials for data locations, subprocessors, support access, telemetry, model processing and deletion behavior. Public marketing/documentation alone does not prove a particular deployment's boundaries.
- **Failure visibility:** represent unavailable, pending, failed, unknown and successful separately. Redact error payloads and avoid automatic side-effect retries without a documented idempotency/reconciliation contract.

No live-call demo is included. Any future live integration must add an opt-in integration test plan, a documented API contract, explicit consent/compliance instructions, and secure credential handling before activation.
