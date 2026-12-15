export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3132" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-313-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.treatmentplantopscoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3132" as const;
export const ONTOLOGY_DISPLAY_NAME = "Incinerator & Water Treatment Plant Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for back-office coordination of ISCO-08 3132 plant operations: telemetry monitoring, maintenance scheduling, anomaly flagging, and governor-gated actor oversight for incinerator and water tre" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/treatment-plant-ops-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TreatmentPlant": "plantId",
  "TelemetryReading": "readingId",
  "MaintenanceSchedule": "scheduleId",
  "AnomalyFlag": "flagId",
  "GovernorPolicy": "policyId",
  "OperatorRecord": "operatorId"
} as const;
export const ACTION_BINDINGS = {
  "flag-anomalous-reading": {
    "objectType": "AnomalyFlag",
    "primaryKey": "flagId"
  },
  "schedule-maintenance-task": {
    "objectType": "MaintenanceSchedule",
    "primaryKey": "scheduleId"
  },
  "resolve-anomaly-flag": {
    "objectType": "AnomalyFlag",
    "primaryKey": "flagId"
  },
  "update-plant-status": {
    "objectType": "TreatmentPlant",
    "primaryKey": "plantId"
  },
  "activate-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "policyId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
