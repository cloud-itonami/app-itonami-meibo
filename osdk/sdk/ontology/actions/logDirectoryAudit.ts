import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logDirectoryAudit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionType: {
      displayName: 'ActionType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    auditId: {
      displayName: 'AuditId';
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
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isG1Compliant: {
      displayName: 'IsG1Compliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    newValue: {
      displayName: 'NewValue';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    occurredAt: {
      displayName: 'OccurredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    previousValue: {
      displayName: 'PreviousValue';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetEntryId: {
      displayName: 'TargetEntryId';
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
  };

  /**
   * Appends an immutable audit record capturing a change to an InstitutionRegistryEntry, enforcing G1 compliance (no individual-level data).
   */
  export interface Params {
    readonly actionType: ActionParam.PrimitiveType<'string'>;

    readonly auditId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isG1Compliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly newValue?: ActionParam.PrimitiveType<'string'> | null;

    readonly occurredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly previousValue: ActionParam.PrimitiveType<'string'>;

    readonly targetEntryId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends an immutable audit record capturing a change to an InstitutionRegistryEntry, enforcing G1 compliance (no individual-level data).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logDirectoryAudit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logDirectoryAudit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends an immutable audit record capturing a change to an InstitutionRegistryEntry, enforcing G1 compliance (no individual-level data).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actionType
 * @param {ActionParam.PrimitiveType<"string">} auditId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entryId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isG1Compliant]
 * @param {ActionParam.PrimitiveType<"string">} [newValue]
 * @param {ActionParam.PrimitiveType<"timestamp">} [occurredAt]
 * @param {ActionParam.PrimitiveType<"string">} previousValue
 * @param {ActionParam.PrimitiveType<"string">} targetEntryId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logDirectoryAudit extends ActionDefinition<logDirectoryAudit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logDirectoryAudit';
    description: 'Appends an immutable audit record capturing a change to an InstitutionRegistryEntry, enforcing G1 compliance (no individual-level data).';
    displayName: 'Log Directory Audit';
    modifiedEntities: {
      DirectoryAuditLog: {
        created: true;
        modified: false;
      };
    };
    parameters: logDirectoryAudit.ParamsDefinition;
    rid: 'ri.action.log-directory-audit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-directory-audit';

    signatures: logDirectoryAudit.Signatures;
  };
  apiName: 'logDirectoryAudit';
  type: 'action';
  unsanitizedApiName: 'log-directory-audit';
  osdkMetadata: typeof $osdkMetadata;
}

export const logDirectoryAudit: logDirectoryAudit = {
  apiName: 'logDirectoryAudit',
  type: 'action',
  unsanitizedApiName: 'log-directory-audit',
  osdkMetadata: $osdkMetadata,
};
