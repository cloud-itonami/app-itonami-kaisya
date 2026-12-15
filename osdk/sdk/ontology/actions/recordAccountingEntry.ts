import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordAccountingEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    amount: {
      displayName: 'Amount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    creditAccount: {
      displayName: 'CreditAccount';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    debitAccount: {
      displayName: 'DebitAccount';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    entryDate: {
      displayName: 'EntryDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    memo: {
      displayName: 'Memo';
      multiplicity: false;
      nullable: true;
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
   * Create a new accounting journal entry within the company's bookkeeping ledger, incrementing the parent company record's version number.
   */
  export interface Params {
    readonly amount: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly creditAccount: ActionParam.PrimitiveType<'string'>;

    readonly debitAccount: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entryDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly memo?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new accounting journal entry within the company's bookkeeping ledger, incrementing the parent company record's version number.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordAccountingEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordAccountingEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new accounting journal entry within the company's bookkeeping ledger, incrementing the parent company record's version number.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} amount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} creditAccount
 * @param {ActionParam.PrimitiveType<"string">} debitAccount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [entryDate]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [memo]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordAccountingEntry extends ActionDefinition<recordAccountingEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordAccountingEntry';
    description: "Create a new accounting journal entry within the company's bookkeeping ledger, incrementing the parent company record's version number.";
    displayName: '記帳';
    modifiedEntities: {
      KaisyaAccountingEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: recordAccountingEntry.ParamsDefinition;
    rid: 'ri.action.record-accounting-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-accounting-entry';

    signatures: recordAccountingEntry.Signatures;
  };
  apiName: 'recordAccountingEntry';
  type: 'action';
  unsanitizedApiName: 'record-accounting-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordAccountingEntry: recordAccountingEntry = {
  apiName: 'recordAccountingEntry',
  type: 'action',
  unsanitizedApiName: 'record-accounting-entry',
  osdkMetadata: $osdkMetadata,
};
