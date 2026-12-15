import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { InstitutionRegistryEntry } from './InstitutionRegistryEntry.js';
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

export namespace DirectoryAuditLog {
  export type PropertyKeys =
    | 'actionType'
    | 'auditId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entryId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isG1Compliant'
    | 'newValue'
    | 'occurredAt'
    | 'previousValue'
    | 'targetEntryId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly auditedEntry: $SingleLinkAccessor<InstitutionRegistryEntry>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActionType'
     */
    readonly actionType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AuditId'
     */
    readonly auditId: $PropType['string'];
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
    readonly entryId: $PropType['string'] | undefined;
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
     *   display name: 'IsG1Compliant'
     */
    readonly isG1Compliant: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NewValue'
     */
    readonly newValue: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OccurredAt'
     */
    readonly occurredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PreviousValue'
     */
    readonly previousValue: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetEntryId'
     */
    readonly targetEntryId: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DirectoryAuditLog, DirectoryAuditLog.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DirectoryAuditLog.Props = keyof DirectoryAuditLog.Props,
  > = $Osdk.Instance<DirectoryAuditLog, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DirectoryAuditLog.Props = keyof DirectoryAuditLog.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DirectoryAuditLog extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DirectoryAuditLog';
  primaryKeyApiName: 'auditId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DirectoryAuditLog.ObjectSet;
    props: DirectoryAuditLog.Props;
    linksType: DirectoryAuditLog.Links;
    strictProps: DirectoryAuditLog.StrictProps;
    requiredProps: 'auditId';
    apiName: 'DirectoryAuditLog';
    description: 'An immutable audit trail recording verification checks, URL changes, and data modifications to the legal directory.';
    displayName: 'Directory Audit Log';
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
      auditedEntry: $ObjectMetadata.Link<InstitutionRegistryEntry, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'auditId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActionType'
       */
      actionType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AuditId'
       */
      auditId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
      entryId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsG1Compliant'
       */
      isG1Compliant: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NewValue'
       */
      newValue: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OccurredAt'
       */
      occurredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PreviousValue'
       */
      previousValue: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetEntryId'
       */
      targetEntryId: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.DirectoryAuditLog';
    status: 'ACTIVE';
    titleProperty: 'auditId';
    type: 'object';
    visibility: undefined;
  };
}

export const DirectoryAuditLog = {
  type: 'object',
  apiName: 'DirectoryAuditLog',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'auditId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DirectoryAuditLog',
  },
} satisfies DirectoryAuditLog & { internalDoNotUseMetadata: { rid: string } } as DirectoryAuditLog;
