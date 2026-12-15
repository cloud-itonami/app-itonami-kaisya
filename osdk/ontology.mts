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
  description: "Common governed interface for cloud-itonami/app-itonami-kaisya under ADR-2608130100 and ADR-0093.",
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

export const objKaisyaCompanyRecord = defineObject({
  apiName: "KaisyaCompanyRecord",
  displayName: "会社記録",
  pluralDisplayName: "会社記録s",
  description: "A versioned company record stored in D1, representing the authoritative state of the company's operational data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    versionNumber: int(),
    lastModifiedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKaisyaAccountingEntry = defineObject({
  apiName: "KaisyaAccountingEntry",
  displayName: "会計仕訳",
  pluralDisplayName: "会計仕訳s",
  description: "A single accounting journal entry (仕訳) within the company's bookkeeping ledger.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    debitAccount: str(),
    creditAccount: str(),
    amount: dbl(),
    entryDate: ts(),
    memo: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKaisyaAttendanceRecord = defineObject({
  apiName: "KaisyaAttendanceRecord",
  displayName: "勤怠打刻",
  pluralDisplayName: "勤怠打刻s",
  description: "An attendance punch record (打刻) for an employee within the company.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    employeeId: str(),
    punchType: str(),
    punchTimestamp: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKaisyaEmployee = defineObject({
  apiName: "KaisyaEmployee",
  displayName: "従業員",
  pluralDisplayName: "従業員s",
  description: "An employee registered in the company's personnel ledger.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    employeeName: str(),
    roleCategory: str(),
    hiredAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKaisyaPasskeySession = defineObject({
  apiName: "KaisyaPasskeySession",
  displayName: "パスキーセッション",
  pluralDisplayName: "パスキーセッションs",
  description: "A passkey-authenticated session protecting access to company records; promoted to owner status after admin verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    passkeyHash: str(),
    isOwnerVerified: bool(),
    lastAccessedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKaisyaDocumentRecord = defineObject({
  apiName: "KaisyaDocumentRecord",
  displayName: "文書記録",
  pluralDisplayName: "文書記録s",
  description: "A document entry in the company's document ledger, covering contracts, reports, and legal filings.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentTitle: str(),
    documentCategory: str(),
    filedAt: ts(),
    retentionRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCompanyHasAccountingEntry = defineLink({
  apiName: "companyHasAccountingEntry",
  one: {
    object: objKaisyaCompanyRecord,
    metadata: {
      apiName: "accountingEntries",
      displayName: "accountingEntries",
      pluralDisplayName: "accountingEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKaisyaAccountingEntry,
    metadata: {
      apiName: "companyRecord",
      displayName: "companyRecord",
      pluralDisplayName: "companyRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCompanyHasEmployee = defineLink({
  apiName: "companyHasEmployee",
  one: {
    object: objKaisyaCompanyRecord,
    metadata: {
      apiName: "employees",
      displayName: "employees",
      pluralDisplayName: "employees",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKaisyaEmployee,
    metadata: {
      apiName: "companyRecord",
      displayName: "companyRecord",
      pluralDisplayName: "companyRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEmployeeHasAttendance = defineLink({
  apiName: "employeeHasAttendance",
  one: {
    object: objKaisyaEmployee,
    metadata: {
      apiName: "attendanceRecords",
      displayName: "attendanceRecords",
      pluralDisplayName: "attendanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKaisyaAttendanceRecord,
    metadata: {
      apiName: "employee",
      displayName: "employee",
      pluralDisplayName: "employee",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCompanyHasDocument = defineLink({
  apiName: "companyHasDocument",
  one: {
    object: objKaisyaCompanyRecord,
    metadata: {
      apiName: "documents",
      displayName: "documents",
      pluralDisplayName: "documents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKaisyaDocumentRecord,
    metadata: {
      apiName: "companyRecord",
      displayName: "companyRecord",
      pluralDisplayName: "companyRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPasskeySessionProtectsCompany = defineLink({
  apiName: "passkeySessionProtectsCompany",
  one: {
    object: objKaisyaPasskeySession,
    metadata: {
      apiName: "protectedCompanyRecords",
      displayName: "protectedCompanyRecords",
      pluralDisplayName: "protectedCompanyRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKaisyaCompanyRecord,
    metadata: {
      apiName: "protectingSession",
      displayName: "protectingSession",
      pluralDisplayName: "protectingSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRecordAccountingEntry = defineCreateObjectAction({
  objectType: objKaisyaAccountingEntry,
  apiName: "record-accounting-entry",
  displayName: "記帳",
  description: "Create a new accounting journal entry within the company's bookkeeping ledger, incrementing the parent company record's version number.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    debitAccount: reqStr(),
    creditAccount: reqStr(),
    amount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPunchAttendance = defineCreateObjectAction({
  objectType: objKaisyaAttendanceRecord,
  apiName: "punch-attendance",
  displayName: "勤怠打刻",
  description: "Record a clock-in or clock-out attendance punch for an employee, with optional management verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    employeeId: reqStr(),
    punchType: reqStr(),
    punchTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyPasskeyOwner = defineCreateObjectAction({
  objectType: objKaisyaPasskeySession,
  apiName: "verify-passkey-owner",
  displayName: "パスキー本人確認",
  description: "Admin verifies a registered passkey and promotes the session holder to owner status, granting full access to company records.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    passkeyHash: reqStr(),
    isOwnerVerified: reqBool(),
    lastAccessedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileCompanyDocument = defineCreateObjectAction({
  objectType: objKaisyaDocumentRecord,
  apiName: "file-company-document",
  displayName: "文書登録",
  description: "File a new document in the company's document ledger with category and retention metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentTitle: reqStr(),
    documentCategory: reqStr(),
    filedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateEmployee = defineCreateObjectAction({
  objectType: objKaisyaEmployee,
  apiName: "deactivate-employee",
  displayName: "従業員退社",
  description: "Mark an employee as inactive, halting further attendance punches and removing them from active ledgers.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    employeeName: reqStr(),
    roleCategory: reqStr(),
    hiredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
