<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-meibo — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-meibo-v1`
- **Display Name**: Meibo Verified Institution Registry
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `meiboVerifiedRegistryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `meiboVerifiedRegistryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `InstitutionRegistryEntry` (PK: `entityId`) — A verified institution-level entry in the legal directory, linking to official public windows of bar associations, courts, or judicial scrivener associations across 10 jurisdiction
- `VerificationWindow` (PK: `entityId`) — A published official contact window for a specific claim category, used to verify impersonation calls by directing callers to the institution's own published channels.
- `JurisdictionProfile` (PK: `entityId`) — A profile record for one of the 10 supported jurisdictions, containing metadata about legal system characteristics and directory coverage.
- `DirectoryAuditLog` (PK: `entityId`) — An immutable audit record of directory verification operations, tracking URL existence checks and verification outcomes.
- `CoverageReport` (PK: `entityId`) — A generated report summarizing directory coverage across jurisdictions, including verification rates and gap analysis.
- `SocialPostRecord` (PK: `entityId`) — A record of social media posts related to impersonation claims, used to track public warnings and cross-reference with verification windows.
