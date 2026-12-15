import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { JurisdictionProfile } from './JurisdictionProfile.js';
import type { SocialPostRecord } from './SocialPostRecord.js';
import type { DirectoryAuditLog } from './DirectoryAuditLog.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace InstitutionRegistryEntry {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entryId'
    | 'executionMode'
    | 'governanceStatus'
    | 'institutionName'
    | 'institutionType'
    | 'jurisdictionCode'
    | 'jurisdictionId'
    | 'lastVerifiedAt'
    | 'officialUrl'
    | 'updatedAt'
    | 'validationDigest'
    | 'verificationStatus';

  export interface Links {
    readonly auditEntries: DirectoryAuditLog.ObjectSet;
    readonly jurisdiction: $SingleLinkAccessor<JurisdictionProfile>;
    readonly referencingPosts: SocialPostRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntryId'
     */
    readonly entryId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InstitutionName'
     */
    readonly institutionName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InstitutionType'
     */
    readonly institutionType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JurisdictionCode'
     */
    readonly jurisdictionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JurisdictionId'
     */
    readonly jurisdictionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastVerifiedAt'
     */
    readonly lastVerifiedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OfficialUrl'
     */
    readonly officialUrl: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VerificationStatus'
     */
    readonly verificationStatus: $PropType['boolean'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<InstitutionRegistryEntry, InstitutionRegistryEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof InstitutionRegistryEntry.Props = keyof InstitutionRegistryEntry.Props,
  > = $Osdk.Instance<InstitutionRegistryEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof InstitutionRegistryEntry.Props = keyof InstitutionRegistryEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface InstitutionRegistryEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'InstitutionRegistryEntry';
  primaryKeyApiName: 'entryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: InstitutionRegistryEntry.ObjectSet;
    props: InstitutionRegistryEntry.Props;
    linksType: InstitutionRegistryEntry.Links;
    strictProps: InstitutionRegistryEntry.StrictProps;
    requiredProps: 'entryId';
    apiName: 'InstitutionRegistryEntry';
    description: 'A verified institution-level entry in the legal directory, linking to official contact windows for bar associations, courts, and judicial/administrative scrivener associations.';
    displayName: 'Institution Registry Entry';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      auditEntries: $ObjectMetadata.Link<DirectoryAuditLog, true>;
      jurisdiction: $ObjectMetadata.Link<JurisdictionProfile, false>;
      referencingPosts: $ObjectMetadata.Link<SocialPostRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntryId'
       */
      entryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InstitutionName'
       */
      institutionName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InstitutionType'
       */
      institutionType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JurisdictionCode'
       */
      jurisdictionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JurisdictionId'
       */
      jurisdictionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastVerifiedAt'
       */
      lastVerifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OfficialUrl'
       */
      officialUrl: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerificationStatus'
       */
      verificationStatus: $PropertyDef<'boolean', 'nullable', 'single'>;
    };
    rid: 'ri.InstitutionRegistryEntry';
    status: 'ACTIVE';
    titleProperty: 'entryId';
    type: 'object';
    visibility: undefined;
  };
}

export const InstitutionRegistryEntry = {
  type: 'object',
  apiName: 'InstitutionRegistryEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.InstitutionRegistryEntry',
  },
} satisfies InstitutionRegistryEntry & { internalDoNotUseMetadata: { rid: string } } as InstitutionRegistryEntry;
