import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objKaisyaCompanyRecord = defineObject({
  apiName: "KaisyaCompanyRecord",
  displayName: "会社記録",
  pluralDisplayName: "会社記録s",
  description: "Top-level company entity representing the Gftd Japan business environment, holding core identity and registration metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    companyName: str(),
    registrationNumber: str(),
    foundingDate: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKaisyaEmployee = defineObject({
  apiName: "KaisyaEmployee",
  displayName: "従業員",
  pluralDisplayName: "従業員s",
  description: "Employee record within the company, used for attendance tracking, payroll ledger, and access control.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    employeeName: str(),
    department: str(),
    hiredAt: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKaisyaAccountingEntry = defineObject({
  apiName: "KaisyaAccountingEntry",
  displayName: "会計仕訳",
  pluralDisplayName: "会計仕訳s",
  description: "A single accounting journal entry (仕訳) recording debit and credit amounts against accounts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryDate: ts(),
    debitAmount: dbl(),
    creditAmount: dbl(),
    description: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKaisyaAttendanceRecord = defineObject({
  apiName: "KaisyaAttendanceRecord",
  displayName: "勤怠打刻",
  pluralDisplayName: "勤怠打刻s",
  description: "Time-stamped attendance punch (打刻) for an employee, used for payroll and labor compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    punchTime: ts(),
    punchType: str(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKaisyaDocumentRecord = defineObject({
  apiName: "KaisyaDocumentRecord",
  displayName: "文書記録",
  pluralDisplayName: "文書記録s",
  description: "A company document filed and stored, such as contracts, invoices, or regulatory filings.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentTitle: str(),
    filedAt: ts(),
    documentType: str(),
    isArchived: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKaisyaPasskeySession = defineObject({
  apiName: "KaisyaPasskeySession",
  displayName: "パスキーセッション",
  pluralDisplayName: "パスキーセッションs",
  description: "A passkey-authenticated session that gates access to company records; owner promotion requires admin verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    passkeyId: str(),
    isOwnerVerified: bool(),
    expiresAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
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
      apiName: "company",
      displayName: "company",
      pluralDisplayName: "company",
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
      apiName: "company",
      displayName: "company",
      pluralDisplayName: "company",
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
      apiName: "company",
      displayName: "company",
      pluralDisplayName: "company",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPasskeySessionBelongsToCompany = defineLink({
  apiName: "passkeySessionBelongsToCompany",
  one: {
    object: objKaisyaPasskeySession,
    metadata: {
      apiName: "passkeySessions",
      displayName: "passkeySessions",
      pluralDisplayName: "passkeySessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKaisyaCompanyRecord,
    metadata: {
      apiName: "company",
      displayName: "company",
      pluralDisplayName: "company",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kaisyaCompanyRecordsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kaisyaCompanyRecordsGovernedRecords",
      displayName: "kaisyaCompanyRecordsGovernedRecords",
      pluralDisplayName: "kaisyaCompanyRecordsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKaisyaCompanyRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kaisyaCompanyRecordsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kaisyaCompanyRecordsDomainItems",
      displayName: "kaisyaCompanyRecordsDomainItems",
      pluralDisplayName: "kaisyaCompanyRecordsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKaisyaCompanyRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRecordAccountingEntry = defineCreateObjectAction({
  objectType: objKaisyaAccountingEntry,
  apiName: "record-accounting-entry",
  displayName: "記帳",
  description: "Create a new accounting journal entry (仕訳) with debit and credit amounts for the company.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryDate: reqTs(),
    debitAmount: reqDbl(),
    creditAmount: reqDbl(),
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
  description: "Record a clock-in or clock-out attendance punch for an employee.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    punchTime: reqTs(),
    punchType: reqStr(),
    isVerified: reqBool(),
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
  displayName: "文書提出",
  description: "File a new company document such as a contract, invoice, or regulatory filing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentTitle: reqStr(),
    filedAt: reqTs(),
    documentType: reqStr(),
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
  displayName: "パスキー所有者確認",
  description: "Admin verifies a registered passkey and promotes the holder to owner status, granting full access to company records.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    passkeyId: reqStr(),
    isOwnerVerified: reqBool(),
    expiresAt: reqTs(),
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
  displayName: "従業員退职",
  description: "Deactivate an employee record, revoking attendance tracking and access permissions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    employeeName: reqStr(),
    department: reqStr(),
    hiredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
