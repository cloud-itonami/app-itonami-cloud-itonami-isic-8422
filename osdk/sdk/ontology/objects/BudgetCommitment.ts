import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProcurementRequest } from './ProcurementRequest.js';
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

export namespace BudgetCommitment {
  export type PropertyKeys =
    | 'activeFlag'
    | 'budgetLineCode'
    | 'commitmentId'
    | 'committedAmount'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'fiscalYear'
    | 'governanceStatus'
    | 'requestId'
    | 'spentAmount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly procurementRequest: $SingleLinkAccessor<ProcurementRequest>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActiveFlag'
     */
    readonly activeFlag: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BudgetLineCode'
     */
    readonly budgetLineCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CommitmentId'
     */
    readonly commitmentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CommittedAmount'
     */
    readonly committedAmount: $PropType['double'] | undefined;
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
     *   display name: 'FiscalYear'
     */
    readonly fiscalYear: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequestId'
     */
    readonly requestId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SpentAmount'
     */
    readonly spentAmount: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<BudgetCommitment, BudgetCommitment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BudgetCommitment.Props = keyof BudgetCommitment.Props,
  > = $Osdk.Instance<BudgetCommitment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BudgetCommitment.Props = keyof BudgetCommitment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BudgetCommitment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BudgetCommitment';
  primaryKeyApiName: 'commitmentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BudgetCommitment.ObjectSet;
    props: BudgetCommitment.Props;
    linksType: BudgetCommitment.Links;
    strictProps: BudgetCommitment.StrictProps;
    requiredProps: 'commitmentId';
    apiName: 'BudgetCommitment';
    description: 'A financial commitment record tracking budget-line allocation and expenditure against procurement activities.';
    displayName: 'Budget Commitment';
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
      procurementRequest: $ObjectMetadata.Link<ProcurementRequest, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'commitmentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActiveFlag'
       */
      activeFlag: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BudgetLineCode'
       */
      budgetLineCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CommitmentId'
       */
      commitmentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CommittedAmount'
       */
      committedAmount: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'FiscalYear'
       */
      fiscalYear: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequestId'
       */
      requestId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SpentAmount'
       */
      spentAmount: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.BudgetCommitment';
    status: 'ACTIVE';
    titleProperty: 'commitmentId';
    type: 'object';
    visibility: undefined;
  };
}

export const BudgetCommitment = {
  type: 'object',
  apiName: 'BudgetCommitment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'commitmentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BudgetCommitment',
  },
} satisfies BudgetCommitment & { internalDoNotUseMetadata: { rid: string } } as BudgetCommitment;
