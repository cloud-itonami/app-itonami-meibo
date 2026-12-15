import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerVerificationWindow {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    claimCategory: {
      displayName: 'ClaimCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPublishedByInstitution: {
      displayName: 'IsPublishedByInstitution';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    jurisdictionId: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    publishedNumber: {
      displayName: 'PublishedNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    verificationStatus: {
      displayName: 'VerificationStatus';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    windowDescription: {
      displayName: 'WindowDescription';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    windowId: {
      displayName: 'WindowId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new verification window record for a given claim category and jurisdiction, requiring confirmation that the published number originates from the institution itself.
   */
  export interface Params {
    readonly claimCategory: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublishedByInstitution?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly publishedNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationStatus?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly windowDescription?: ActionParam.PrimitiveType<'string'> | null;

    readonly windowId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new verification window record for a given claim category and jurisdiction, requiring confirmation that the published number originates from the institution itself.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerVerificationWindow.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerVerificationWindow.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new verification window record for a given claim category and jurisdiction, requiring confirmation that the published number originates from the institution itself.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} claimCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublishedByInstitution]
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"string">} [jurisdictionId]
 * @param {ActionParam.PrimitiveType<"string">} publishedNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [verificationStatus]
 * @param {ActionParam.PrimitiveType<"string">} [windowDescription]
 * @param {ActionParam.PrimitiveType<"string">} windowId
 */
export interface registerVerificationWindow extends ActionDefinition<registerVerificationWindow.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerVerificationWindow';
    description: 'Creates a new verification window record for a given claim category and jurisdiction, requiring confirmation that the published number originates from the institution itself.';
    displayName: 'Register Verification Window';
    modifiedEntities: {
      VerificationWindow: {
        created: true;
        modified: false;
      };
    };
    parameters: registerVerificationWindow.ParamsDefinition;
    rid: 'ri.action.register-verification-window';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-verification-window';

    signatures: registerVerificationWindow.Signatures;
  };
  apiName: 'registerVerificationWindow';
  type: 'action';
  unsanitizedApiName: 'register-verification-window';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerVerificationWindow: registerVerificationWindow = {
  apiName: 'registerVerificationWindow',
  type: 'action',
  unsanitizedApiName: 'register-verification-window',
  osdkMetadata: $osdkMetadata,
};
