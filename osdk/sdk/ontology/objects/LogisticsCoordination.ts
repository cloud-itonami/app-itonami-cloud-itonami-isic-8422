import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProcurementRequest } from './ProcurementRequest.js';
import type { EquipmentMaintenance } from './EquipmentMaintenance.js';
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

export namespace LogisticsCoordination {
  export type PropertyKeys =
    | 'completedFlag'
    | 'createdAt'
    | 'departureDate'
    | 'destinationFacility'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'logisticsId'
    | 'originFacility'
    | 'requestId'
    | 'transportMode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly maintenanceOrders: EquipmentMaintenance.ObjectSet;
    readonly procurementRequest: $SingleLinkAccessor<ProcurementRequest>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CompletedFlag'
     */
    readonly completedFlag: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DepartureDate'
     */
    readonly departureDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DestinationFacility'
     */
    readonly destinationFacility: $PropType['string'] | undefined;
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
     *   display name: 'LogisticsId'
     */
    readonly logisticsId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'OriginFacility'
     */
    readonly originFacility: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequestId'
     */
    readonly requestId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TransportMode'
     */
    readonly transportMode: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<LogisticsCoordination, LogisticsCoordination.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LogisticsCoordination.Props = keyof LogisticsCoordination.Props,
  > = $Osdk.Instance<LogisticsCoordination, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LogisticsCoordination.Props = keyof LogisticsCoordination.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LogisticsCoordination extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LogisticsCoordination';
  primaryKeyApiName: 'logisticsId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LogisticsCoordination.ObjectSet;
    props: LogisticsCoordination.Props;
    linksType: LogisticsCoordination.Links;
    strictProps: LogisticsCoordination.StrictProps;
    requiredProps: 'logisticsId';
    apiName: 'LogisticsCoordination';
    description: 'A non-combat logistics record covering transport, warehousing, or supply-chain coordination for defence equipment and materials.';
    displayName: 'Logistics Coordination';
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
      maintenanceOrders: $ObjectMetadata.Link<EquipmentMaintenance, true>;
      procurementRequest: $ObjectMetadata.Link<ProcurementRequest, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'logisticsId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CompletedFlag'
       */
      completedFlag: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DepartureDate'
       */
      departureDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DestinationFacility'
       */
      destinationFacility: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'LogisticsId'
       */
      logisticsId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OriginFacility'
       */
      originFacility: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequestId'
       */
      requestId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransportMode'
       */
      transportMode: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.LogisticsCoordination';
    status: 'ACTIVE';
    titleProperty: 'logisticsId';
    type: 'object';
    visibility: undefined;
  };
}

export const LogisticsCoordination = {
  type: 'object',
  apiName: 'LogisticsCoordination',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'logisticsId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LogisticsCoordination',
  },
} satisfies LogisticsCoordination & { internalDoNotUseMetadata: { rid: string } } as LogisticsCoordination;
