export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8422" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-842-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.defenceprocurementlogistics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8422" as const;
export const ONTOLOGY_DISPLAY_NAME = "Defence Procurement & Logistics Administration" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 8422: administrative and logistical operations of a defence ministry's procurement and logistics office, covering vendor verification, procurement requests, equipment maintenan" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/defence-procurement-logistics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VendorRegistration": "vendorId",
  "ProcurementRequest": "requestId",
  "LogisticsCoordination": "logisticsId",
  "EquipmentMaintenance": "maintenanceId",
  "BudgetCommitment": "commitmentId",
  "AuditTrailEntry": "auditEntryId"
} as const;
export const ACTION_BINDINGS = {
  "register-vendor": {
    "objectType": "VendorRegistration",
    "primaryKey": "vendorId"
  },
  "draft-procurement-request": {
    "objectType": "ProcurementRequest",
    "primaryKey": "requestId"
  },
  "schedule-equipment-maintenance": {
    "objectType": "EquipmentMaintenance",
    "primaryKey": "maintenanceId"
  },
  "commit-budget-line": {
    "objectType": "BudgetCommitment",
    "primaryKey": "commitmentId"
  },
  "log-audit-entry": {
    "objectType": "AuditTrailEntry",
    "primaryKey": "auditEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
