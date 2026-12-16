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

export const objChainDefinition = defineObject({
  apiName: "ChainDefinition",
  displayName: "Chain Definition",
  pluralDisplayName: "Chain Definitions",
  description: "An EVM-compatible blockchain network as defined in the _data/chains directory, identified by its CAIP-2 chain ID.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chainId: int(),
    networkId: int(),
    name: str(),
    shortName: str(),
    chainSymbol: str(),
    infoUrl: str(),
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

export const objRpcEndpoint = defineObject({
  apiName: "RpcEndpoint",
  displayName: "RPC Endpoint",
  pluralDisplayName: "RPC Endpoints",
  description: "A remote procedure call URL exposed by a chain for JSON-RPC communication.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    url: str(),
    providerName: str(),
    isPrimary: bool(),
    requiresApiKey: bool(),
    rateLimitTier: str(),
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

export const objExplorerIntegration = defineObject({
  apiName: "ExplorerIntegration",
  displayName: "Explorer Integration",
  pluralDisplayName: "Explorer Integrations",
  description: "A block explorer linked to a chain, conforming to EIP-3091 standards.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    explorerName: str(),
    explorerUrl: str(),
    explorerIcon: str(),
    standard: str(),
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

export const objNativeCurrency = defineObject({
  apiName: "NativeCurrency",
  displayName: "Native Currency",
  pluralDisplayName: "Native Currencys",
  description: "The native gas token of an EVM chain, including its symbol and decimal precision.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    currencyName: str(),
    currencySymbol: str(),
    decimals: int(),
    isStable: bool(),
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

export const objChainFeature = defineObject({
  apiName: "ChainFeature",
  displayName: "Chain Feature",
  pluralDisplayName: "Chain Features",
  description: "An EIP or protocol feature enabled on a specific chain (e.g., EIP155, EIP1559).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    featureName: str(),
    isEnabled: bool(),
    activationBlock: int(),
    specUrl: str(),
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

export const objChainValidationRecord = defineObject({
  apiName: "ChainValidationRecord",
  displayName: "Chain Validation Record",
  pluralDisplayName: "Chain Validation Records",
  description: "A validation pass result for a chain definition, ensuring schema and data integrity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    isValid: bool(),
    errorCount: int(),
    warningCount: int(),
    validatedAt: ts(),
    validatorVersion: str(),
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

export const linkHasRpcEndpoint = defineLink({
  apiName: "hasRpcEndpoint",
  one: {
    object: objChainDefinition,
    metadata: {
      apiName: "rpcEndpoints",
      displayName: "rpcEndpoints",
      pluralDisplayName: "rpcEndpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRpcEndpoint,
    metadata: {
      apiName: "chainDefinition",
      displayName: "chainDefinition",
      pluralDisplayName: "chainDefinition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasExplorer = defineLink({
  apiName: "hasExplorer",
  one: {
    object: objChainDefinition,
    metadata: {
      apiName: "explorers",
      displayName: "explorers",
      pluralDisplayName: "explorers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExplorerIntegration,
    metadata: {
      apiName: "chainDefinition",
      displayName: "chainDefinition",
      pluralDisplayName: "chainDefinition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasNativeCurrency = defineLink({
  apiName: "hasNativeCurrency",
  one: {
    object: objChainDefinition,
    metadata: {
      apiName: "nativeCurrency",
      displayName: "nativeCurrency",
      pluralDisplayName: "nativeCurrency",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNativeCurrency,
    metadata: {
      apiName: "chainDefinitions",
      displayName: "chainDefinitions",
      pluralDisplayName: "chainDefinitions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupportsFeature = defineLink({
  apiName: "supportsFeature",
  one: {
    object: objChainDefinition,
    metadata: {
      apiName: "features",
      displayName: "features",
      pluralDisplayName: "features",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChainFeature,
    metadata: {
      apiName: "chainDefinition",
      displayName: "chainDefinition",
      pluralDisplayName: "chainDefinition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkValidatedBy = defineLink({
  apiName: "validatedBy",
  one: {
    object: objChainDefinition,
    metadata: {
      apiName: "validationRecords",
      displayName: "validationRecords",
      pluralDisplayName: "validationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChainValidationRecord,
    metadata: {
      apiName: "chainDefinition",
      displayName: "chainDefinition",
      pluralDisplayName: "chainDefinition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "evmChainRegistryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "evmChainRegistryGovernedRecords",
      displayName: "evmChainRegistryGovernedRecords",
      pluralDisplayName: "evmChainRegistryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChainDefinition,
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
  apiName: "evmChainRegistryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "evmChainRegistryDomainItems",
      displayName: "evmChainRegistryDomainItems",
      pluralDisplayName: "evmChainRegistryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChainDefinition,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterChainDefinition = defineCreateObjectAction({
  objectType: objChainDefinition,
  apiName: "register-chain-definition",
  displayName: "Register Chain Definition",
  description: "Creates a new ChainDefinition object from a CAIP-2 encoded JSON file in the _data/chains directory.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chainId: reqInt(),
    networkId: reqInt(),
    name: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateChainIntegrity = defineCreateObjectAction({
  objectType: objChainValidationRecord,
  apiName: "validate-chain-integrity",
  displayName: "Validate Chain Integrity",
  description: "Runs schema and data validation against a ChainDefinition, producing a ChainValidationRecord with pass/fail status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    isValid: reqBool(),
    errorCount: reqInt(),
    warningCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteChainToActive = defineCreateObjectAction({
  objectType: objChainDefinition,
  apiName: "promote-chain-to-active",
  displayName: "Promote Chain to Active",
  description: "Marks a ChainDefinition as active for downstream consumers by setting isTestnet to false and requiring a passing validation record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chainId: reqInt(),
    networkId: reqInt(),
    name: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeprecateExplorerIntegration = defineCreateObjectAction({
  objectType: objExplorerIntegration,
  apiName: "deprecate-explorer-integration",
  displayName: "Deprecate Explorer Integration",
  description: "Sets isActive to false on an ExplorerIntegration when the explorer is no longer operational.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    explorerName: reqStr(),
    explorerUrl: reqStr(),
    explorerIcon: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateNativeCurrencyDecimals = defineCreateObjectAction({
  objectType: objNativeCurrency,
  apiName: "update-native-currency-decimals",
  displayName: "Update Native Currency Decimals",
  description: "Modifies the decimals property on a NativeCurrency object when a chain undergoes a protocol upgrade.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    currencyName: reqStr(),
    currencySymbol: reqStr(),
    decimals: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
