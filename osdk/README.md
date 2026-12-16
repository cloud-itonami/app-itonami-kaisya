<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kaisya — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kaisya-v1`
- **Display Name**: Kaisya Company Records
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kaisyaCompanyRecordsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kaisyaCompanyRecordsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 7 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `KaisyaCompanyRecord` (PK: `entityId`) — Top-level company entity representing the Gftd Japan business environment, holding core identity and registration metadata.
- `KaisyaEmployee` (PK: `entityId`) — Employee record within the company, used for attendance tracking, payroll ledger, and access control.
- `KaisyaAccountingEntry` (PK: `entityId`) — A single accounting journal entry (仕訳) recording debit and credit amounts against accounts.
- `KaisyaAttendanceRecord` (PK: `entityId`) — Time-stamped attendance punch (打刻) for an employee, used for payroll and labor compliance.
- `KaisyaDocumentRecord` (PK: `entityId`) — A company document filed and stored, such as contracts, invoices, or regulatory filings.
- `KaisyaPasskeySession` (PK: `entityId`) — A passkey-authenticated session that gates access to company records; owner promotion requires admin verification.
