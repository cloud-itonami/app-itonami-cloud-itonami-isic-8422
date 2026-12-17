import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objVendorRegistration = defineObject({
  apiName: "VendorRegistration",
  displayName: "Vendor Registration",
  pluralDisplayName: "Vendor Registrations",
  description: "A defence contractor or supplier registered in the procurement office's vendor database, subject to due-diligence verification.",
  primaryKeyPropertyApiName: "vendorId",
  titlePropertyApiName: "vendorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    vendorId: str(),
    vendorName: str(),
    registrationDate: ts(),
    verificationStatus: str(),
    riskTier: int(),
    activeFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementRequest = defineObject({
  apiName: "ProcurementRequest",
  displayName: "Procurement Request",
  pluralDisplayName: "Procurement Requests",
  description: "An intake record for a procurement request drafted by the document-handling robot and reviewed by the governor-gated actor.",
  primaryKeyPropertyApiName: "requestId",
  titlePropertyApiName: "requestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    requestId: str(),
    requestTitle: str(),
    budgetLineCode: str(),
    estimatedCost: dbl(),
    submissionDate: ts(),
    approvalStatus: str(),
    vendorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLogisticsCoordination = defineObject({
  apiName: "LogisticsCoordination",
  displayName: "Logistics Coordination",
  pluralDisplayName: "Logistics Coordinations",
  description: "A non-combat logistics record covering transport, warehousing, or supply-chain coordination for defence equipment and materials.",
  primaryKeyPropertyApiName: "logisticsId",
  titlePropertyApiName: "logisticsId",
  implementsInterfaces: interfaceMapping,
  properties: {
    logisticsId: str(),
    originFacility: str(),
    destinationFacility: str(),
    transportMode: str(),
    departureDate: ts(),
    completedFlag: bool(),
    requestId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentMaintenance = defineObject({
  apiName: "EquipmentMaintenance",
  displayName: "Equipment Maintenance",
  pluralDisplayName: "Equipment Maintenances",
  description: "A maintenance schedule or work order for defence equipment, tracked by the logistics administration office.",
  primaryKeyPropertyApiName: "maintenanceId",
  titlePropertyApiName: "maintenanceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    maintenanceId: str(),
    equipmentAssetId: str(),
    maintenanceType: str(),
    scheduledDate: ts(),
    estimatedDurationHours: int(),
    completedFlag: bool(),
    logisticsId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBudgetCommitment = defineObject({
  apiName: "BudgetCommitment",
  displayName: "Budget Commitment",
  pluralDisplayName: "Budget Commitments",
  description: "A financial commitment record tracking budget-line allocation and expenditure against procurement activities.",
  primaryKeyPropertyApiName: "commitmentId",
  titlePropertyApiName: "commitmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    commitmentId: str(),
    budgetLineCode: str(),
    committedAmount: dbl(),
    spentAmount: dbl(),
    fiscalYear: int(),
    activeFlag: bool(),
    requestId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditTrailEntry = defineObject({
  apiName: "AuditTrailEntry",
  displayName: "Audit Trail Entry",
  pluralDisplayName: "Audit Trail Entrys",
  description: "An immutable audit log entry recording actions taken by the governor-gated actor or human operators within the procurement system.",
  primaryKeyPropertyApiName: "auditEntryId",
  titlePropertyApiName: "auditEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    auditEntryId: str(),
    actorIdentity: str(),
    actionType: str(),
    timestamp: ts(),
    governorDecision: str(),
    complianceFlag: bool(),
    vendorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVendorProcurementRequests = defineLink({
  apiName: "vendorProcurementRequests",
  one: {
    object: objVendorRegistration,
    metadata: {
      apiName: "procurementRequests",
      displayName: "procurementRequests",
      pluralDisplayName: "procurementRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRequest,
    metadata: {
      apiName: "vendorRegistration",
      displayName: "vendorRegistration",
      pluralDisplayName: "vendorRegistration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "vendorId",
});

export const linkProcurementLogisticsRecords = defineLink({
  apiName: "procurementLogisticsRecords",
  one: {
    object: objProcurementRequest,
    metadata: {
      apiName: "logisticsRecords",
      displayName: "logisticsRecords",
      pluralDisplayName: "logisticsRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLogisticsCoordination,
    metadata: {
      apiName: "procurementRequest",
      displayName: "procurementRequest",
      pluralDisplayName: "procurementRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "requestId",
});

export const linkEquipmentMaintenanceOrders = defineLink({
  apiName: "equipmentMaintenanceOrders",
  one: {
    object: objLogisticsCoordination,
    metadata: {
      apiName: "maintenanceOrders",
      displayName: "maintenanceOrders",
      pluralDisplayName: "maintenanceOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentMaintenance,
    metadata: {
      apiName: "logisticsCoordination",
      displayName: "logisticsCoordination",
      pluralDisplayName: "logisticsCoordination",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "logisticsId",
});

export const linkBudgetCommitments = defineLink({
  apiName: "budgetCommitments",
  one: {
    object: objProcurementRequest,
    metadata: {
      apiName: "budgetCommitments",
      displayName: "budgetCommitments",
      pluralDisplayName: "budgetCommitments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBudgetCommitment,
    metadata: {
      apiName: "procurementRequest",
      displayName: "procurementRequest",
      pluralDisplayName: "procurementRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "requestId",
});

export const linkAuditTrailEntries = defineLink({
  apiName: "auditTrailEntries",
  one: {
    object: objVendorRegistration,
    metadata: {
      apiName: "auditTrailEntries",
      displayName: "auditTrailEntries",
      pluralDisplayName: "auditTrailEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditTrailEntry,
    metadata: {
      apiName: "vendorRegistration",
      displayName: "vendorRegistration",
      pluralDisplayName: "vendorRegistration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "vendorId",
});

export const actionRegisterVendor = defineCreateObjectAction({
  objectType: objVendorRegistration,
  apiName: "register-vendor",
  displayName: "Register Vendor",
  description: "Creates a new vendor registration record and initiates the due-diligence verification workflow.",
  status: "active",
  parameterConfiguration: {
    vendorId: reqStr(),
    vendorName: reqStr(),
    registrationDate: reqTs(),
    verificationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDraftProcurementRequest = defineCreateObjectAction({
  objectType: objProcurementRequest,
  apiName: "draft-procurement-request",
  displayName: "Draft Procurement Request",
  description: "Creates a new procurement request draft linked to a budget line and vendor, routed through the governor gate.",
  status: "active",
  parameterConfiguration: {
    requestId: reqStr(),
    requestTitle: reqStr(),
    budgetLineCode: reqStr(),
    estimatedCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleEquipmentMaintenance = defineCreateObjectAction({
  objectType: objEquipmentMaintenance,
  apiName: "schedule-equipment-maintenance",
  displayName: "Schedule Equipment Maintenance",
  description: "Creates a maintenance work order for a defence equipment asset with a scheduled date and duration estimate.",
  status: "active",
  parameterConfiguration: {
    maintenanceId: reqStr(),
    equipmentAssetId: reqStr(),
    maintenanceType: reqStr(),
    scheduledDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitBudgetLine = defineCreateObjectAction({
  objectType: objBudgetCommitment,
  apiName: "commit-budget-line",
  displayName: "Commit Budget Line",
  description: "Records a financial commitment against a budget line for a procurement activity.",
  status: "active",
  parameterConfiguration: {
    commitmentId: reqStr(),
    budgetLineCode: reqStr(),
    committedAmount: reqDbl(),
    spentAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogAuditEntry = defineCreateObjectAction({
  objectType: objAuditTrailEntry,
  apiName: "log-audit-entry",
  displayName: "Log Audit Entry",
  description: "Appends an immutable audit trail entry recording an actor action and its governor decision outcome.",
  status: "active",
  parameterConfiguration: {
    auditEntryId: reqStr(),
    actorIdentity: reqStr(),
    actionType: reqStr(),
    timestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
