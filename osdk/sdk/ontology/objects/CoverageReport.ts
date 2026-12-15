import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { JurisdictionProfile } from './JurisdictionProfile.js';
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

export namespace CoverageReport {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'generatedAt'
    | 'governanceStatus'
    | 'hasGaps'
    | 'jurisdictionsCovered'
    | 'reportId'
    | 'totalEntries'
    | 'totalWindows'
    | 'updatedAt'
    | 'validationDigest'
    | 'verifiedEntryRatio';

  export interface Links {
    readonly coveredJurisdictions: JurisdictionProfile.ObjectSet;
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GeneratedAt'
     */
    readonly generatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HasGaps'
     */
    readonly hasGaps: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JurisdictionsCovered'
     */
    readonly jurisdictionsCovered: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReportId'
     */
    readonly reportId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TotalEntries'
     */
    readonly totalEntries: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalWindows'
     */
    readonly totalWindows: $PropType['integer'] | undefined;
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
     *   display name: 'VerifiedEntryRatio'
     */
    readonly verifiedEntryRatio: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CoverageReport, CoverageReport.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CoverageReport.Props = keyof CoverageReport.Props,
  > = $Osdk.Instance<CoverageReport, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CoverageReport.Props = keyof CoverageReport.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CoverageReport extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CoverageReport';
  primaryKeyApiName: 'reportId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CoverageReport.ObjectSet;
    props: CoverageReport.Props;
    linksType: CoverageReport.Links;
    strictProps: CoverageReport.StrictProps;
    requiredProps: 'reportId';
    apiName: 'CoverageReport';
    description: 'An aggregated report measuring directory and verification-window coverage across jurisdictions, used for gap analysis and completeness tracking.';
    displayName: 'Coverage Report';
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
      coveredJurisdictions: $ObjectMetadata.Link<JurisdictionProfile, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'reportId';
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GeneratedAt'
       */
      generatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HasGaps'
       */
      hasGaps: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JurisdictionsCovered'
       */
      jurisdictionsCovered: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReportId'
       */
      reportId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalEntries'
       */
      totalEntries: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalWindows'
       */
      totalWindows: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'VerifiedEntryRatio'
       */
      verifiedEntryRatio: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.CoverageReport';
    status: 'ACTIVE';
    titleProperty: 'reportId';
    type: 'object';
    visibility: undefined;
  };
}

export const CoverageReport = {
  type: 'object',
  apiName: 'CoverageReport',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'reportId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CoverageReport',
  },
} satisfies CoverageReport & { internalDoNotUseMetadata: { rid: string } } as CoverageReport;
