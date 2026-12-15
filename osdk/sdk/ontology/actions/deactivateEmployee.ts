import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateEmployee {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    employeeName: {
      displayName: 'EmployeeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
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
    hiredAt: {
      displayName: 'HiredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    roleCategory: {
      displayName: 'RoleCategory';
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
   * Mark an employee as inactive, halting further attendance punches and removing them from active ledgers.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly employeeName: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hiredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly roleCategory: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark an employee as inactive, halting further attendance punches and removing them from active ledgers.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateEmployee.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateEmployee.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark an employee as inactive, halting further attendance punches and removing them from active ledgers.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} employeeName
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} hiredAt
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} roleCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivateEmployee extends ActionDefinition<deactivateEmployee.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateEmployee';
    description: 'Mark an employee as inactive, halting further attendance punches and removing them from active ledgers.';
    displayName: '従業員退社';
    modifiedEntities: {
      KaisyaEmployee: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateEmployee.ParamsDefinition;
    rid: 'ri.action.deactivate-employee';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-employee';

    signatures: deactivateEmployee.Signatures;
  };
  apiName: 'deactivateEmployee';
  type: 'action';
  unsanitizedApiName: 'deactivate-employee';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateEmployee: deactivateEmployee = {
  apiName: 'deactivateEmployee',
  type: 'action',
  unsanitizedApiName: 'deactivate-employee',
  osdkMetadata: $osdkMetadata,
};
