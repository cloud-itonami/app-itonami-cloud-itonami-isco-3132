import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updatePlantStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    commissionDate: {
      displayName: 'CommissionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dailyThroughput: {
      displayName: 'DailyThroughput';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    facilityName: {
      displayName: 'FacilityName';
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
    iscoCode: {
      displayName: 'IscoCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operationalStatus: {
      displayName: 'OperationalStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    plantId: {
      displayName: 'PlantId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    policyId: {
      displayName: 'PolicyId';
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
   * Updates the operational status of a treatment plant facility.
   */
  export interface Params {
    readonly commissionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dailyThroughput?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly facilityName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly iscoCode: ActionParam.PrimitiveType<'string'>;

    readonly operationalStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly plantId: ActionParam.PrimitiveType<'string'>;

    readonly policyId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the operational status of a treatment plant facility.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updatePlantStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updatePlantStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the operational status of a treatment plant facility.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} commissionDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [dailyThroughput]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} facilityName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} iscoCode
 * @param {ActionParam.PrimitiveType<"string">} [operationalStatus]
 * @param {ActionParam.PrimitiveType<"string">} plantId
 * @param {ActionParam.PrimitiveType<"string">} [policyId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updatePlantStatus extends ActionDefinition<updatePlantStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updatePlantStatus';
    description: 'Updates the operational status of a treatment plant facility.';
    displayName: 'Update Plant Status';
    modifiedEntities: {
      TreatmentPlant: {
        created: true;
        modified: false;
      };
    };
    parameters: updatePlantStatus.ParamsDefinition;
    rid: 'ri.action.update-plant-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-plant-status';

    signatures: updatePlantStatus.Signatures;
  };
  apiName: 'updatePlantStatus';
  type: 'action';
  unsanitizedApiName: 'update-plant-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updatePlantStatus: updatePlantStatus = {
  apiName: 'updatePlantStatus',
  type: 'action',
  unsanitizedApiName: 'update-plant-status',
  osdkMetadata: $osdkMetadata,
};
