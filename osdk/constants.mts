export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kaisya" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kaisya-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kaisyacompanyrecords" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKaisya" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kaisya Company Records Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the kaisya company portal covering accounting entries, attendance tracking, employee and asset ledgers, document management, and passkey-protected owner sessions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kaisya-company-records-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KaisyaCompanyRecord": "entityId",
  "KaisyaAccountingEntry": "entityId",
  "KaisyaAttendanceRecord": "entityId",
  "KaisyaEmployee": "entityId",
  "KaisyaPasskeySession": "entityId",
  "KaisyaDocumentRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "record-accounting-entry": {
    "objectType": "KaisyaAccountingEntry",
    "primaryKey": "entityId"
  },
  "punch-attendance": {
    "objectType": "KaisyaAttendanceRecord",
    "primaryKey": "entityId"
  },
  "verify-passkey-owner": {
    "objectType": "KaisyaPasskeySession",
    "primaryKey": "entityId"
  },
  "file-company-document": {
    "objectType": "KaisyaDocumentRecord",
    "primaryKey": "entityId"
  },
  "deactivate-employee": {
    "objectType": "KaisyaEmployee",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
