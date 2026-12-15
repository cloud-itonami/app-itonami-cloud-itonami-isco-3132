import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TelemetryReading } from './TelemetryReading.js';
import type { MaintenanceSchedule } from './MaintenanceSchedule.js';
import type { GovernorPolicy } from './GovernorPolicy.js';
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

export namespace TreatmentPlant {
  export type PropertyKeys =
    | 'commissionDate'
    | 'createdAt'
    | 'dailyThroughput'
    | 'egressPermitted'
    | 'executionMode'
    | 'facilityName'
    | 'governanceStatus'
    | 'iscoCode'
    | 'operationalStatus'
    | 'plantId'
    | 'policyId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governingPolicy: $SingleLinkAccessor<GovernorPolicy>;
    readonly maintenanceSchedules: MaintenanceSchedule.ObjectSet;
    readonly telemetryReadings: TelemetryReading.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CommissionDate'
     */
    readonly commissionDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DailyThroughput'
     */
    readonly dailyThroughput: $PropType['double'] | undefined;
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
     *   display name: 'FacilityName'
     */
    readonly facilityName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IscoCode'
     */
    readonly iscoCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationalStatus'
     */
    readonly operationalStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlantId'
     */
    readonly plantId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PolicyId'
     */
    readonly policyId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<TreatmentPlant, TreatmentPlant.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TreatmentPlant.Props = keyof TreatmentPlant.Props,
  > = $Osdk.Instance<TreatmentPlant, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TreatmentPlant.Props = keyof TreatmentPlant.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TreatmentPlant extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TreatmentPlant';
  primaryKeyApiName: 'plantId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TreatmentPlant.ObjectSet;
    props: TreatmentPlant.Props;
    linksType: TreatmentPlant.Links;
    strictProps: TreatmentPlant.StrictProps;
    requiredProps: 'plantId';
    apiName: 'TreatmentPlant';
    description: 'A physical incinerator or water treatment plant facility under operational coordination.';
    displayName: 'Treatment Plant';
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
      governingPolicy: $ObjectMetadata.Link<GovernorPolicy, false>;
      maintenanceSchedules: $ObjectMetadata.Link<MaintenanceSchedule, true>;
      telemetryReadings: $ObjectMetadata.Link<TelemetryReading, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'plantId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CommissionDate'
       */
      commissionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DailyThroughput'
       */
      dailyThroughput: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'FacilityName'
       */
      facilityName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IscoCode'
       */
      iscoCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationalStatus'
       */
      operationalStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlantId'
       */
      plantId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolicyId'
       */
      policyId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.TreatmentPlant';
    status: 'ACTIVE';
    titleProperty: 'plantId';
    type: 'object';
    visibility: undefined;
  };
}

export const TreatmentPlant = {
  type: 'object',
  apiName: 'TreatmentPlant',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'plantId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TreatmentPlant',
  },
} satisfies TreatmentPlant & { internalDoNotUseMetadata: { rid: string } } as TreatmentPlant;
