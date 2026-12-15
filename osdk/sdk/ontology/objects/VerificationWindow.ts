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

export namespace VerificationWindow {
  export type PropertyKeys =
    | 'claimCategory'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isPublishedByInstitution'
    | 'jurisdictionCode'
    | 'jurisdictionId'
    | 'publishedNumber'
    | 'updatedAt'
    | 'validationDigest'
    | 'verificationStatus'
    | 'windowDescription'
    | 'windowId';

  export interface Links {
    readonly jurisdiction: $SingleLinkAccessor<JurisdictionProfile>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ClaimCategory'
     */
    readonly claimCategory: $PropType['string'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsPublishedByInstitution'
     */
    readonly isPublishedByInstitution: $PropType['boolean'] | undefined;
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
     *   display name: 'PublishedNumber'
     */
    readonly publishedNumber: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'WindowDescription'
     */
    readonly windowDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WindowId'
     */
    readonly windowId: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<VerificationWindow, VerificationWindow.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VerificationWindow.Props = keyof VerificationWindow.Props,
  > = $Osdk.Instance<VerificationWindow, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VerificationWindow.Props = keyof VerificationWindow.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface VerificationWindow extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'VerificationWindow';
  primaryKeyApiName: 'windowId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: VerificationWindow.ObjectSet;
    props: VerificationWindow.Props;
    linksType: VerificationWindow.Links;
    strictProps: VerificationWindow.StrictProps;
    requiredProps: 'windowId';
    apiName: 'VerificationWindow';
    description: 'A published official contact window that an institution itself has publicly declared, used to verify impersonation calls or messages.';
    displayName: 'Verification Window';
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
      jurisdiction: $ObjectMetadata.Link<JurisdictionProfile, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'windowId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ClaimCategory'
       */
      claimCategory: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsPublishedByInstitution'
       */
      isPublishedByInstitution: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'PublishedNumber'
       */
      publishedNumber: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WindowDescription'
       */
      windowDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WindowId'
       */
      windowId: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.VerificationWindow';
    status: 'ACTIVE';
    titleProperty: 'windowId';
    type: 'object';
    visibility: undefined;
  };
}

export const VerificationWindow = {
  type: 'object',
  apiName: 'VerificationWindow',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'windowId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.VerificationWindow',
  },
} satisfies VerificationWindow & { internalDoNotUseMetadata: { rid: string } } as VerificationWindow;
