import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objInstitutionRegistryEntry = defineObject({
  apiName: "InstitutionRegistryEntry",
  displayName: "Institution Registry Entry",
  pluralDisplayName: "Institution Registry Entrys",
  description: "A verified institution-level entry in the legal directory, linking to official public windows of bar associations, courts, or judicial scrivener associations across 10 jurisdiction",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    institutionName: str(),
    jurisdictionCode: str(),
    institutionType: str(),
    officialWindowUrl: str(),
    verificationStatus: str(),
    lastVerifiedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVerificationWindow = defineObject({
  apiName: "VerificationWindow",
  displayName: "Verification Window",
  pluralDisplayName: "Verification Windows",
  description: "A published official contact window for a specific claim category, used to verify impersonation calls by directing callers to the institution's own published channels.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    claimCategory: str(),
    jurisdictionCode: str(),
    publishedNumber: str(),
    windowDescription: str(),
    verificationVerdict: str(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionProfile = defineObject({
  apiName: "JurisdictionProfile",
  displayName: "Jurisdiction Profile",
  pluralDisplayName: "Jurisdiction Profiles",
  description: "A profile record for one of the 10 supported jurisdictions, containing metadata about legal system characteristics and directory coverage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    jurisdictionName: str(),
    legalSystemType: str(),
    entryCount: int(),
    coverageRatio: dbl(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDirectoryAuditLog = defineObject({
  apiName: "DirectoryAuditLog",
  displayName: "Directory Audit Log",
  pluralDisplayName: "Directory Audit Logs",
  description: "An immutable audit record of directory verification operations, tracking URL existence checks and verification outcomes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetEntryId: str(),
    auditAction: str(),
    auditResult: str(),
    auditTimestamp: ts(),
    responseStatusCode: int(),
    digestMatch: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageReport = defineObject({
  apiName: "CoverageReport",
  displayName: "Coverage Report",
  pluralDisplayName: "Coverage Reports",
  description: "A generated report summarizing directory coverage across jurisdictions, including verification rates and gap analysis.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportTimestamp: ts(),
    totalEntries: int(),
    verifiedEntries: int(),
    coveragePercentage: dbl(),
    jurisdictionsCovered: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPostRecord = defineObject({
  apiName: "SocialPostRecord",
  displayName: "Social Post Record",
  pluralDisplayName: "Social Post Records",
  description: "A record of social media posts related to impersonation claims, used to track public warnings and cross-reference with verification windows.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postContent: str(),
    platform: str(),
    claimCategory: str(),
    postedAt: ts(),
    crossReferenced: bool(),
    postState: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
  manyForeignKeyProperty: "entityId",
});

export const linkEntryHasAuditTrail = defineLink({
  apiName: "entryHasAuditTrail",
  one: {
    object: objInstitutionRegistryEntry,
    metadata: {
      apiName: "auditLogs",
      displayName: "auditLogs",
      pluralDisplayName: "auditLogs",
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
  manyForeignKeyProperty: "entityId",
});

export const linkClaimCategoryMatchesWindow = defineLink({
  apiName: "claimCategoryMatchesWindow",
  one: {
    object: objVerificationWindow,
    metadata: {
      apiName: "relatedPosts",
      displayName: "relatedPosts",
      pluralDisplayName: "relatedPosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialPostRecord,
    metadata: {
      apiName: "matchedWindow",
      displayName: "matchedWindow",
      pluralDisplayName: "matchedWindow",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReportCoversJurisdiction = defineLink({
  apiName: "reportCoversJurisdiction",
  one: {
    object: objCoverageReport,
    metadata: {
      apiName: "coveredProfiles",
      displayName: "coveredProfiles",
      pluralDisplayName: "coveredProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdictionProfile,
    metadata: {
      apiName: "sourceReport",
      displayName: "sourceReport",
      pluralDisplayName: "sourceReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWindowReferencesEntry = defineLink({
  apiName: "windowReferencesEntry",
  one: {
    object: objVerificationWindow,
    metadata: {
      apiName: "referencedEntries",
      displayName: "referencedEntries",
      pluralDisplayName: "referencedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInstitutionRegistryEntry,
    metadata: {
      apiName: "referencingWindow",
      displayName: "referencingWindow",
      pluralDisplayName: "referencingWindow",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "meiboVerifiedRegistryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "meiboVerifiedRegistryGovernedRecords",
      displayName: "meiboVerifiedRegistryGovernedRecords",
      pluralDisplayName: "meiboVerifiedRegistryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInstitutionRegistryEntry,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "meiboVerifiedRegistryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "meiboVerifiedRegistryDomainItems",
      displayName: "meiboVerifiedRegistryDomainItems",
      pluralDisplayName: "meiboVerifiedRegistryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInstitutionRegistryEntry,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterVerificationWindow = defineCreateObjectAction({
  objectType: objVerificationWindow,
  apiName: "register-verification-window",
  displayName: "Register Verification Window",
  description: "Creates or updates a verification window entry with published contact information for a specific claim category, validating the URL existence before activation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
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

export const actionVerifyInstitutionEntry = defineCreateObjectAction({
  objectType: objInstitutionRegistryEntry,
  apiName: "verify-institution-entry",
  displayName: "Verify Institution Entry",
  description: "Performs a live URL existence check against the official window URL, updating verification status and lastVerifiedAt timestamp, and computing the validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    institutionName: reqStr(),
    jurisdictionCode: reqStr(),
    institutionType: reqStr(),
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
  description: "Appends an immutable audit record to the directory audit trail, capturing the outcome of a verification or content check operation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetEntryId: reqStr(),
    auditAction: reqStr(),
    auditResult: reqStr(),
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
  description: "Computes a comprehensive coverage report across all jurisdictions, aggregating verification rates, entry counts, and gap analysis from current registry state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportTimestamp: reqTs(),
    totalEntries: reqInt(),
    verifiedEntries: reqInt(),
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
  description: "Advances a social post record through its state machine (draft → published → archived/flagged), enforcing valid state transitions and recording the transition timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postContent: reqStr(),
    platform: reqStr(),
    claimCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
