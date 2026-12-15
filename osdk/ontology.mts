import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-meibo under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objInstitutionRegistryEntry = defineObject({
  apiName: "InstitutionRegistryEntry",
  displayName: "Institution Registry Entry",
  pluralDisplayName: "Institution Registry Entrys",
  description: "A verified institution-level entry in the legal directory, linking to official contact windows for bar associations, courts, and judicial/administrative scrivener associations.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    institutionName: str(),
    institutionType: str(),
    jurisdictionCode: str(),
    officialUrl: str(),
    verificationStatus: bool(),
    lastVerifiedAt: ts(),
    jurisdictionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVerificationWindow = defineObject({
  apiName: "VerificationWindow",
  displayName: "Verification Window",
  pluralDisplayName: "Verification Windows",
  description: "A published official contact window that an institution itself has publicly declared, used to verify impersonation calls or messages.",
  primaryKeyPropertyApiName: "windowId",
  titlePropertyApiName: "windowId",
  implementsInterfaces: interfaceMapping,
  properties: {
    windowId: str(),
    claimCategory: str(),
    jurisdictionCode: str(),
    publishedNumber: str(),
    windowDescription: str(),
    isPublishedByInstitution: bool(),
    verificationStatus: bool(),
    jurisdictionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionProfile = defineObject({
  apiName: "JurisdictionProfile",
  displayName: "Jurisdiction Profile",
  pluralDisplayName: "Jurisdiction Profiles",
  description: "A jurisdiction record that groups institution entries and verification windows under a single legal or governmental authority.",
  primaryKeyPropertyApiName: "jurisdictionId",
  titlePropertyApiName: "jurisdictionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    jurisdictionId: str(),
    jurisdictionName: str(),
    nativeName: str(),
    entryCount: int(),
    windowCount: int(),
    isActive: bool(),
    reportId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageReport = defineObject({
  apiName: "CoverageReport",
  displayName: "Coverage Report",
  pluralDisplayName: "Coverage Reports",
  description: "An aggregated report measuring directory and verification-window coverage across jurisdictions, used for gap analysis and completeness tracking.",
  primaryKeyPropertyApiName: "reportId",
  titlePropertyApiName: "reportId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reportId: str(),
    generatedAt: ts(),
    totalEntries: int(),
    totalWindows: int(),
    verifiedEntryRatio: dbl(),
    jurisdictionsCovered: int(),
    hasGaps: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPostRecord = defineObject({
  apiName: "SocialPostRecord",
  displayName: "Social Post Record",
  pluralDisplayName: "Social Post Records",
  description: "A record of social media posts tracked by the meibo system, managed through a state machine for lifecycle transitions.",
  primaryKeyPropertyApiName: "postId",
  titlePropertyApiName: "postId",
  implementsInterfaces: interfaceMapping,
  properties: {
    postId: str(),
    platform: str(),
    contentHash: str(),
    currentState: str(),
    relatedEntryId: str(),
    publishedAt: ts(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDirectoryAuditLog = defineObject({
  apiName: "DirectoryAuditLog",
  displayName: "Directory Audit Log",
  pluralDisplayName: "Directory Audit Logs",
  description: "An immutable audit trail recording verification checks, URL changes, and data modifications to the legal directory.",
  primaryKeyPropertyApiName: "auditId",
  titlePropertyApiName: "auditId",
  implementsInterfaces: interfaceMapping,
  properties: {
    auditId: str(),
    actionType: str(),
    targetEntryId: str(),
    previousValue: str(),
    newValue: str(),
    occurredAt: ts(),
    isG1Compliant: bool(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkJurisdictionHasEntries = defineLink({
  apiName: "jurisdictionHasEntries",
  one: {
    object: objJurisdictionProfile,
    metadata: {
      apiName: "entries",
      displayName: "entries",
      pluralDisplayName: "entries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInstitutionRegistryEntry,
    metadata: {
      apiName: "jurisdiction",
      displayName: "jurisdiction",
      pluralDisplayName: "jurisdiction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jurisdictionId",
});

export const linkJurisdictionHasWindows = defineLink({
  apiName: "jurisdictionHasWindows",
  one: {
    object: objJurisdictionProfile,
    metadata: {
      apiName: "windows",
      displayName: "windows",
      pluralDisplayName: "windows",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVerificationWindow,
    metadata: {
      apiName: "jurisdiction",
      displayName: "jurisdiction",
      pluralDisplayName: "jurisdiction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jurisdictionId",
});

export const linkEntryReferencedByPost = defineLink({
  apiName: "entryReferencedByPost",
  one: {
    object: objInstitutionRegistryEntry,
    metadata: {
      apiName: "referencingPosts",
      displayName: "referencingPosts",
      pluralDisplayName: "referencingPosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialPostRecord,
    metadata: {
      apiName: "referencedEntry",
      displayName: "referencedEntry",
      pluralDisplayName: "referencedEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const linkEntryAuditedByLog = defineLink({
  apiName: "entryAuditedByLog",
  one: {
    object: objInstitutionRegistryEntry,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDirectoryAuditLog,
    metadata: {
      apiName: "auditedEntry",
      displayName: "auditedEntry",
      pluralDisplayName: "auditedEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const linkReportCoversJurisdiction = defineLink({
  apiName: "reportCoversJurisdiction",
  one: {
    object: objCoverageReport,
    metadata: {
      apiName: "coveredJurisdictions",
      displayName: "coveredJurisdictions",
      pluralDisplayName: "coveredJurisdictions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdictionProfile,
    metadata: {
      apiName: "coveringReport",
      displayName: "coveringReport",
      pluralDisplayName: "coveringReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "reportId",
});

export const actionVerifyInstitutionEntry = defineCreateObjectAction({
  objectType: objInstitutionRegistryEntry,
  apiName: "verify-institution-entry",
  displayName: "Verify Institution Entry",
  description: "Performs a live web fetch against the entry's officialUrl to confirm the institution portal is reachable and sets verificationStatus and lastVerifiedAt accordingly.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    institutionName: reqStr(),
    institutionType: reqStr(),
    jurisdictionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterVerificationWindow = defineCreateObjectAction({
  objectType: objVerificationWindow,
  apiName: "register-verification-window",
  displayName: "Register Verification Window",
  description: "Creates a new verification window record for a given claim category and jurisdiction, requiring confirmation that the published number originates from the institution itself.",
  status: "active",
  parameterConfiguration: {
    windowId: reqStr(),
    claimCategory: reqStr(),
    jurisdictionCode: reqStr(),
    publishedNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateCoverageReport = defineCreateObjectAction({
  objectType: objCoverageReport,
  apiName: "generate-coverage-report",
  displayName: "Generate Coverage Report",
  description: "Aggregates all InstitutionRegistryEntry and VerificationWindow records across jurisdictions to produce a point-in-time coverage report with gap analysis.",
  status: "active",
  parameterConfiguration: {
    reportId: reqStr(),
    generatedAt: reqTs(),
    totalEntries: reqInt(),
    totalWindows: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTransitionPostState = defineCreateObjectAction({
  objectType: objSocialPostRecord,
  apiName: "transition-post-state",
  displayName: "Transition Post State",
  description: "Advances a SocialPostRecord through its state machine (draft → published → archived) with validation of allowed transitions.",
  status: "active",
  parameterConfiguration: {
    postId: reqStr(),
    platform: reqStr(),
    contentHash: reqStr(),
    currentState: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogDirectoryAudit = defineCreateObjectAction({
  objectType: objDirectoryAuditLog,
  apiName: "log-directory-audit",
  displayName: "Log Directory Audit",
  description: "Appends an immutable audit record capturing a change to an InstitutionRegistryEntry, enforcing G1 compliance (no individual-level data).",
  status: "active",
  parameterConfiguration: {
    auditId: reqStr(),
    actionType: reqStr(),
    targetEntryId: reqStr(),
    previousValue: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
