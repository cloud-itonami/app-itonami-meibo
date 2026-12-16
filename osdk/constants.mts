export const REPO_FULL_NAME = "cloud-itonami/app-itonami-meibo" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-meibo-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.meiboverifiedregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMeibo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Meibo Verified Institution Registry" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a verified institution-level directory and impersonation-call-back verification window system covering 10 jurisdictions with 23 legal-directory entries and 8 Japanese verification windows" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "meiboVerifiedRegistryToRepositoryAnchor",
    "fromObject": "InstitutionRegistryEntry",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "meiboVerifiedRegistryToCanonicalParent",
    "fromObject": "InstitutionRegistryEntry",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/meibo-verified-registry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "InstitutionRegistryEntry": "entityId",
  "VerificationWindow": "entityId",
  "JurisdictionProfile": "entityId",
  "DirectoryAuditLog": "entityId",
  "CoverageReport": "entityId",
  "SocialPostRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-verification-window": {
    "objectType": "VerificationWindow",
    "primaryKey": "entityId"
  },
  "verify-institution-entry": {
    "objectType": "InstitutionRegistryEntry",
    "primaryKey": "entityId"
  },
  "log-directory-audit": {
    "objectType": "DirectoryAuditLog",
    "primaryKey": "entityId"
  },
  "generate-coverage-report": {
    "objectType": "CoverageReport",
    "primaryKey": "entityId"
  },
  "transition-post-state": {
    "objectType": "SocialPostRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
