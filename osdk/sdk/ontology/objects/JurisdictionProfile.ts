import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { InstitutionRegistryEntry } from './InstitutionRegistryEntry.js';
import type { VerificationWindow } from './VerificationWindow.js';
import type { CoverageReport } from './CoverageReport.js';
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

export namespace JurisdictionProfile {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entryCount'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'jurisdictionId'
    | 'jurisdictionName'
    | 'nativeName'
    | 'reportId'
    | 'updatedAt'
    | 'validationDigest'
    | 'windowCount';

  export interface Links {
    readonly coveringReport: $SingleLinkAccessor<CoverageReport>;
    readonly entries: InstitutionRegistryEntry.ObjectSet;
    readonly windows: VerificationWindow.ObjectSet;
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
     *   display name: 'EntryCount'
     */
    readonly entryCount: $PropType['integer'] | undefined;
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JurisdictionId'
     */
    readonly jurisdictionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'JurisdictionName'
     */
    readonly jurisdictionName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NativeName'
     */
    readonly nativeName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReportId'
     */
    readonly reportId: $PropType['string'] | undefined;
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
     *   display name: 'WindowCount'
     */
    readonly windowCount: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<JurisdictionProfile, JurisdictionProfile.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof JurisdictionProfile.Props = keyof JurisdictionProfile.Props,
  > = $Osdk.Instance<JurisdictionProfile, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof JurisdictionProfile.Props = keyof JurisdictionProfile.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface JurisdictionProfile extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'JurisdictionProfile';
  primaryKeyApiName: 'jurisdictionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: JurisdictionProfile.ObjectSet;
    props: JurisdictionProfile.Props;
    linksType: JurisdictionProfile.Links;
    strictProps: JurisdictionProfile.StrictProps;
    requiredProps: 'jurisdictionId';
    apiName: 'JurisdictionProfile';
    description: 'A jurisdiction record that groups institution entries and verification windows under a single legal or governmental authority.';
    displayName: 'Jurisdiction Profile';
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
      coveringReport: $ObjectMetadata.Link<CoverageReport, false>;
      entries: $ObjectMetadata.Link<InstitutionRegistryEntry, true>;
      windows: $ObjectMetadata.Link<VerificationWindow, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'jurisdictionId';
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
       *   display name: 'EntryCount'
       */
      entryCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JurisdictionId'
       */
      jurisdictionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JurisdictionName'
       */
      jurisdictionName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NativeName'
       */
      nativeName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReportId'
       */
      reportId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'WindowCount'
       */
      windowCount: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.JurisdictionProfile';
    status: 'ACTIVE';
    titleProperty: 'jurisdictionId';
    type: 'object';
    visibility: undefined;
  };
}

export const JurisdictionProfile = {
  type: 'object',
  apiName: 'JurisdictionProfile',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'jurisdictionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.JurisdictionProfile',
  },
} satisfies JurisdictionProfile & { internalDoNotUseMetadata: { rid: string } } as JurisdictionProfile;
