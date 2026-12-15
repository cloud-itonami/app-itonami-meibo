export const REPO_FULL_NAME = "cloud-itonami/app-itonami-meibo" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-meibo-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.meiboverifiedregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMeibo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Meibo Verified Institution Registry" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a verified institution-level directory and impersonation-call verification window registry covering legal and governmental contact points across multiple jurisdictions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/meibo-verified-registry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "InstitutionRegistryEntry": "entryId",
  "VerificationWindow": "windowId",
  "JurisdictionProfile": "jurisdictionId",
  "CoverageReport": "reportId",
  "SocialPostRecord": "postId",
  "DirectoryAuditLog": "auditId"
} as const;
export const ACTION_BINDINGS = {
  "verify-institution-entry": {
    "objectType": "InstitutionRegistryEntry",
    "primaryKey": "entryId"
  },
  "register-verification-window": {
    "objectType": "VerificationWindow",
    "primaryKey": "windowId"
  },
  "generate-coverage-report": {
    "objectType": "CoverageReport",
    "primaryKey": "reportId"
  },
  "transition-post-state": {
    "objectType": "SocialPostRecord",
    "primaryKey": "postId"
  },
  "log-directory-audit": {
    "objectType": "DirectoryAuditLog",
    "primaryKey": "auditId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
