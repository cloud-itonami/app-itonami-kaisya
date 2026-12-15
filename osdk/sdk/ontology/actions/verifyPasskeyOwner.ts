import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyPasskeyOwner {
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
    isOwnerVerified: {
      displayName: 'IsOwnerVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastAccessedAt: {
      displayName: 'LastAccessedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    passkeyHash: {
      displayName: 'PasskeyHash';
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
   * Admin verifies a registered passkey and promotes the session holder to owner status, granting full access to company records.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOwnerVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly lastAccessedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly passkeyHash: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Admin verifies a registered passkey and promotes the session holder to owner status, granting full access to company records.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyPasskeyOwner.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyPasskeyOwner.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Admin verifies a registered passkey and promotes the session holder to owner status, granting full access to company records.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isOwnerVerified
 * @param {ActionParam.PrimitiveType<"timestamp">} lastAccessedAt
 * @param {ActionParam.PrimitiveType<"string">} passkeyHash
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyPasskeyOwner extends ActionDefinition<verifyPasskeyOwner.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyPasskeyOwner';
    description: 'Admin verifies a registered passkey and promotes the session holder to owner status, granting full access to company records.';
    displayName: 'パスキー本人確認';
    modifiedEntities: {
      KaisyaPasskeySession: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyPasskeyOwner.ParamsDefinition;
    rid: 'ri.action.verify-passkey-owner';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-passkey-owner';

    signatures: verifyPasskeyOwner.Signatures;
  };
  apiName: 'verifyPasskeyOwner';
  type: 'action';
  unsanitizedApiName: 'verify-passkey-owner';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyPasskeyOwner: verifyPasskeyOwner = {
  apiName: 'verifyPasskeyOwner',
  type: 'action',
  unsanitizedApiName: 'verify-passkey-owner',
  osdkMetadata: $osdkMetadata,
};
