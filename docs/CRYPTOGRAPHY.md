# Cryptography and secure storage

## Goal

Use modern, interoperable cryptography correctly. "More encryption" is not automatically safer: custom algorithms, duplicate TLS layers, or aggressive settings can create vulnerabilities and break compatibility.

## Transport security

- Use Firefox's maintained TLS implementation and platform certificate validation.
- Prefer TLS 1.3 where the server supports it; retain secure interoperability with TLS 1.2 where required by the upstream policy.
- Do not implement TLS, certificate parsing, key exchange, or cipher negotiation in NextBrowser-specific code.
- Never silently bypass certificate errors or allow invalid certificates as a compatibility shortcut.
- Keep certificate and root-store updates aligned with the upstream security process.
- Display clear warnings for insecure HTTP and certificate failures.

## Cryptographic primitives

Use vetted implementations already maintained by Firefox/OS or a separately audited dependency. Do not design proprietary algorithms or protocols. Modern authenticated encryption and key exchange should be selected by the maintained platform stack, not hard-coded by the UI.

## Data at rest

- Use the operating system's disk encryption and credential/keychain facilities where available.
- Store browser secrets using OS-protected credential storage, not plaintext configuration files.
- Minimize persistent sensitive data and provide clear controls for history, cookies, cache, site data, and downloads.
- If an encrypted local vault is added, use a reviewed format and a well-maintained cryptographic library; include versioning, authenticated metadata, safe key derivation, and recovery behavior in a separate reviewed design.
- Do not claim that an ordinary Firefox profile is fully encrypted merely because passwords are stored using OS facilities.

## Future encrypted sync

An optional sync service may use end-to-end encryption so the service cannot read synchronized user data. This requires a separate threat model, audited protocol/library, key recovery design, device enrollment, and independent security review. It is not part of the initial release.

## Key management

- Never log, commit, or transmit secret keys, recovery codes, passwords, or tokens.
- Do not invent a home-grown password-based key derivation scheme.
- Keep secrets out of crash reports and diagnostic bundles.
- Make key rotation and account/device revocation part of the sync design.

## Acceptance criteria

A cryptographic feature is not complete until its protocol and dependencies are documented, threat-modeled, tested, reviewed, and verified on supported platforms. Avoid marketing terms such as "military-grade" or "unbreakable".
