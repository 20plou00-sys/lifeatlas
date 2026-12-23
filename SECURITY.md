# Security and privacy

**Türkçe** — Kayıtlar ve JSON yedekleri şifrelenmez. Gerçek müşteri bilgilerini, yedekleri ve güvenlik açıklarının ayrıntılarını herkese açık sorunlara eklemeyin.

**Русский** — Записи и копии JSON не зашифрованы. Не размещайте в открытых обсуждениях данные клиентов, резервные копии и подробности уязвимостей.

## Scope

The current public version is a single-user ledger. Anyone with access to the browser profile or backup can potentially read and modify entries. Data is stored under `lifeatlas.v1` in localStorage. Other scripts on the same origin may have access. Use a dedicated browser profile on a trusted device. Private browsing can discard data when the session ends.

Use aliases and fictional data for testing. Keep exports outside the project directory. Do not enter identity numbers, card details, credentials or other sensitive information. The app provides no identity verification, audit trail or proof of settlement.

## Reporting

If **Security → Report a vulnerability** is available, use the private report form. Otherwise open an issue requesting a private contact channel without disclosing technical details or personal information. Wait for a private channel before sending reproduction steps. Use synthetic records only.
