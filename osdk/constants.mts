export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kaisya" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kaisya-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kaisyacompanyrecords" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKaisya" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kaisya Company Records" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a company portal that records accounting entries, attendance, employee data, documents, and passkey-authenticated owner sessions for a Gftd Japan company environment." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kaisyaCompanyRecordsToRepositoryAnchor",
    "fromObject": "KaisyaCompanyRecord",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kaisyaCompanyRecordsToCanonicalParent",
    "fromObject": "KaisyaCompanyRecord",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 7 as const;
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
  "KaisyaEmployee": "entityId",
  "KaisyaAccountingEntry": "entityId",
  "KaisyaAttendanceRecord": "entityId",
  "KaisyaDocumentRecord": "entityId",
  "KaisyaPasskeySession": "entityId"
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
  "file-company-document": {
    "objectType": "KaisyaDocumentRecord",
    "primaryKey": "entityId"
  },
  "verify-passkey-owner": {
    "objectType": "KaisyaPasskeySession",
    "primaryKey": "entityId"
  },
  "deactivate-employee": {
    "objectType": "KaisyaEmployee",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
