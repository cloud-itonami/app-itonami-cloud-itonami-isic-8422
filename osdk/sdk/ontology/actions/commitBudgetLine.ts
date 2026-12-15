import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace commitBudgetLine {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeFlag: {
      displayName: 'ActiveFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    budgetLineCode: {
      displayName: 'BudgetLineCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    commitmentId: {
      displayName: 'CommitmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    committedAmount: {
      displayName: 'CommittedAmount';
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
    fiscalYear: {
      displayName: 'FiscalYear';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestId: {
      displayName: 'RequestId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    spentAmount: {
      displayName: 'SpentAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Records a financial commitment against a budget line for a procurement activity.
   */
  export interface Params {
    readonly activeFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly budgetLineCode: ActionParam.PrimitiveType<'string'>;

    readonly commitmentId: ActionParam.PrimitiveType<'string'>;

    readonly committedAmount: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fiscalYear?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly requestId?: ActionParam.PrimitiveType<'string'> | null;

    readonly spentAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a financial commitment against a budget line for a procurement activity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: commitBudgetLine.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<commitBudgetLine.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a financial commitment against a budget line for a procurement activity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [activeFlag]
 * @param {ActionParam.PrimitiveType<"string">} budgetLineCode
 * @param {ActionParam.PrimitiveType<"string">} commitmentId
 * @param {ActionParam.PrimitiveType<"double">} committedAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [fiscalYear]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [requestId]
 * @param {ActionParam.PrimitiveType<"double">} spentAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface commitBudgetLine extends ActionDefinition<commitBudgetLine.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'commitBudgetLine';
    description: 'Records a financial commitment against a budget line for a procurement activity.';
    displayName: 'Commit Budget Line';
    modifiedEntities: {
      BudgetCommitment: {
        created: true;
        modified: false;
      };
    };
    parameters: commitBudgetLine.ParamsDefinition;
    rid: 'ri.action.commit-budget-line';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'commit-budget-line';

    signatures: commitBudgetLine.Signatures;
  };
  apiName: 'commitBudgetLine';
  type: 'action';
  unsanitizedApiName: 'commit-budget-line';
  osdkMetadata: typeof $osdkMetadata;
}

export const commitBudgetLine: commitBudgetLine = {
  apiName: 'commitBudgetLine',
  type: 'action',
  unsanitizedApiName: 'commit-budget-line',
  osdkMetadata: $osdkMetadata,
};
