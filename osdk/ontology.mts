import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3132 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTreatmentPlant = defineObject({
  apiName: "TreatmentPlant",
  displayName: "Treatment Plant",
  pluralDisplayName: "Treatment Plants",
  description: "A physical incinerator or water treatment plant facility under operational coordination.",
  primaryKeyPropertyApiName: "plantId",
  titlePropertyApiName: "plantId",
  implementsInterfaces: interfaceMapping,
  properties: {
    plantId: str(),
    facilityName: str(),
    iscoCode: str(),
    commissionDate: ts(),
    operationalStatus: str(),
    dailyThroughput: dbl(),
    policyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTelemetryReading = defineObject({
  apiName: "TelemetryReading",
  displayName: "Telemetry Reading",
  pluralDisplayName: "Telemetry Readings",
  description: "A single sensor measurement captured from plant equipment for monitoring purposes.",
  primaryKeyPropertyApiName: "readingId",
  titlePropertyApiName: "readingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    readingId: str(),
    sensorType: str(),
    measuredValue: dbl(),
    unitOfMeasure: str(),
    capturedAt: ts(),
    isAnomalous: bool(),
    plantId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceSchedule = defineObject({
  apiName: "MaintenanceSchedule",
  displayName: "Maintenance Schedule",
  pluralDisplayName: "Maintenance Schedules",
  description: "A scheduled maintenance task or work order for plant equipment.",
  primaryKeyPropertyApiName: "scheduleId",
  titlePropertyApiName: "scheduleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scheduleId: str(),
    taskDescription: str(),
    scheduledDate: ts(),
    estimatedDurationHours: int(),
    priority: str(),
    isCompleted: bool(),
    plantId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnomalyFlag = defineObject({
  apiName: "AnomalyFlag",
  displayName: "Anomaly Flag",
  pluralDisplayName: "Anomaly Flags",
  description: "A flagged anomalous condition detected by the governor-gated actor during telemetry monitoring.",
  primaryKeyPropertyApiName: "flagId",
  titlePropertyApiName: "flagId",
  implementsInterfaces: interfaceMapping,
  properties: {
    flagId: str(),
    severity: str(),
    description: str(),
    detectedAt: ts(),
    isResolved: bool(),
    relatedSensorType: str(),
    readingId: str(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A governance policy defining the bounds and rules under which the actor operates.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    policyName: str(),
    scopeBoundary: str(),
    isActive: bool(),
    lastModifiedAt: ts(),
    enforcementLevel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorRecord = defineObject({
  apiName: "OperatorRecord",
  displayName: "Operator Record",
  pluralDisplayName: "Operator Records",
  description: "A plant operator's operational and maintenance history record, owned by the operator.",
  primaryKeyPropertyApiName: "operatorId",
  titlePropertyApiName: "operatorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operatorId: str(),
    operatorName: str(),
    certificationLevel: str(),
    shiftStart: ts(),
    totalFlagsRaised: int(),
    lastActiveAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPlantHasTelemetry = defineLink({
  apiName: "plantHasTelemetry",
  one: {
    object: objTreatmentPlant,
    metadata: {
      apiName: "telemetryReadings",
      displayName: "telemetryReadings",
      pluralDisplayName: "telemetryReadings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTelemetryReading,
    metadata: {
      apiName: "sourcePlant",
      displayName: "sourcePlant",
      pluralDisplayName: "sourcePlant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "plantId",
});

export const linkPlantHasMaintenance = defineLink({
  apiName: "plantHasMaintenance",
  one: {
    object: objTreatmentPlant,
    metadata: {
      apiName: "maintenanceSchedules",
      displayName: "maintenanceSchedules",
      pluralDisplayName: "maintenanceSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceSchedule,
    metadata: {
      apiName: "targetPlant",
      displayName: "targetPlant",
      pluralDisplayName: "targetPlant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "plantId",
});

export const linkTelemetryTriggeredAnomaly = defineLink({
  apiName: "telemetryTriggeredAnomaly",
  one: {
    object: objTelemetryReading,
    metadata: {
      apiName: "triggeredAnomalies",
      displayName: "triggeredAnomalies",
      pluralDisplayName: "triggeredAnomalies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnomalyFlag,
    metadata: {
      apiName: "sourceReading",
      displayName: "sourceReading",
      pluralDisplayName: "sourceReading",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "readingId",
});

export const linkGovernorPolicyGovernsPlant = defineLink({
  apiName: "governorPolicyGovernsPlant",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "governedPlants",
      displayName: "governedPlants",
      pluralDisplayName: "governedPlants",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTreatmentPlant,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "policyId",
});

export const linkOperatorRaisedAnomaly = defineLink({
  apiName: "operatorRaisedAnomaly",
  one: {
    object: objOperatorRecord,
    metadata: {
      apiName: "raisedAnomalies",
      displayName: "raisedAnomalies",
      pluralDisplayName: "raisedAnomalies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnomalyFlag,
    metadata: {
      apiName: "raisingOperator",
      displayName: "raisingOperator",
      pluralDisplayName: "raisingOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const actionFlagAnomalousReading = defineCreateObjectAction({
  objectType: objAnomalyFlag,
  apiName: "flag-anomalous-reading",
  displayName: "Flag Anomalous Reading",
  description: "Creates an anomaly flag from a telemetry reading that exceeds governor-defined thresholds.",
  status: "active",
  parameterConfiguration: {
    flagId: reqStr(),
    severity: reqStr(),
    description: reqStr(),
    detectedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleMaintenanceTask = defineCreateObjectAction({
  objectType: objMaintenanceSchedule,
  apiName: "schedule-maintenance-task",
  displayName: "Schedule Maintenance Task",
  description: "Creates a new maintenance schedule entry for a plant, gated by governor policy.",
  status: "active",
  parameterConfiguration: {
    scheduleId: reqStr(),
    taskDescription: reqStr(),
    scheduledDate: reqTs(),
    estimatedDurationHours: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveAnomalyFlag = defineCreateObjectAction({
  objectType: objAnomalyFlag,
  apiName: "resolve-anomaly-flag",
  displayName: "Resolve Anomaly Flag",
  description: "Marks an existing anomaly flag as resolved after operator investigation.",
  status: "active",
  parameterConfiguration: {
    flagId: reqStr(),
    severity: reqStr(),
    description: reqStr(),
    detectedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdatePlantStatus = defineCreateObjectAction({
  objectType: objTreatmentPlant,
  apiName: "update-plant-status",
  displayName: "Update Plant Status",
  description: "Updates the operational status of a treatment plant facility.",
  status: "active",
  parameterConfiguration: {
    plantId: reqStr(),
    facilityName: reqStr(),
    iscoCode: reqStr(),
    commissionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "activate-governor-policy",
  displayName: "Activate Governor Policy",
  description: "Activates or deactivates a governor policy enforcement rule.",
  status: "active",
  parameterConfiguration: {
    policyId: reqStr(),
    policyName: reqStr(),
    scopeBoundary: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
