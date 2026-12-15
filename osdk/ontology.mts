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
  description: "Common governed interface for cloud-itonami/chains under ADR-2608130100 and ADR-0093.",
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

export const objChainDefinition = defineObject({
  apiName: "ChainDefinition",
  displayName: "Chain Definition",
  pluralDisplayName: "Chain Definitions",
  description: "An EVM-compatible blockchain network definition file stored under _data/chains, identified by its CAIP-2 chain ID.",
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
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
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
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExplorerRecord = defineObject({
  apiName: "ExplorerRecord",
  displayName: "Block Explorer",
  pluralDisplayName: "Block Explorers",
  description: "A block explorer entry associated with a chain, conforming to EIP-3091 standard.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    explorerName: str(),
    explorerUrl: str(),
    explorerIcon: str(),
    standard: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNativeCurrency = defineObject({
  apiName: "NativeCurrency",
  displayName: "Native Currency",
  pluralDisplayName: "Native Currencys",
  description: "The native gas token of an EVM chain including its symbol and decimal precision.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    currencyName: str(),
    currencySymbol: str(),
    decimals: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChainFeature = defineObject({
  apiName: "ChainFeature",
  displayName: "Chain Feature",
  pluralDisplayName: "Chain Features",
  description: "An EIP feature flag enabled on a chain (e.g. EIP155, EIP1559, EIP2930).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    featureName: str(),
    isEnabled: bool(),
    statusLabel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIconAsset = defineObject({
  apiName: "IconAsset",
  displayName: "Icon Asset",
  pluralDisplayName: "Icon Assets",
  description: "An icon JSON file stored in _data/icons used by chains and explorers for visual identification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iconName: str(),
    ipfsUrl: str(),
    width: int(),
    height: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkChainHasRpcEndpoint = defineLink({
  apiName: "chainHasRpcEndpoint",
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

export const linkChainHasExplorer = defineLink({
  apiName: "chainHasExplorer",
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
    object: objExplorerRecord,
    metadata: {
      apiName: "chainDefinition",
      displayName: "chainDefinition",
      pluralDisplayName: "chainDefinition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkChainHasNativeCurrency = defineLink({
  apiName: "chainHasNativeCurrency",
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
      apiName: "chainDefinition",
      displayName: "chainDefinition",
      pluralDisplayName: "chainDefinition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkChainHasFeature = defineLink({
  apiName: "chainHasFeature",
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

export const linkIconReferencedBy = defineLink({
  apiName: "iconReferencedBy",
  one: {
    object: objIconAsset,
    metadata: {
      apiName: "referencingChains",
      displayName: "referencingChains",
      pluralDisplayName: "referencingChains",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChainDefinition,
    metadata: {
      apiName: "iconAsset",
      displayName: "iconAsset",
      pluralDisplayName: "iconAsset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterChainDefinition = defineCreateObjectAction({
  objectType: objChainDefinition,
  apiName: "register-chain-definition",
  displayName: "Register Chain Definition",
  description: "Create or update a chain definition record from a CAIP-2 JSON file in _data/chains.",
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

export const actionPromoteRpcEndpoint = defineCreateObjectAction({
  objectType: objRpcEndpoint,
  apiName: "promote-rpc-endpoint",
  displayName: "Promote RPC Endpoint",
  description: "Mark an RPC endpoint as the primary endpoint for its associated chain.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    url: reqStr(),
    providerName: reqStr(),
    isPrimary: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeprecateExplorer = defineCreateObjectAction({
  objectType: objExplorerRecord,
  apiName: "deprecate-explorer",
  displayName: "Deprecate Explorer",
  description: "Flag a block explorer as deprecated and no longer recommended for use.",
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

export const actionEnableChainFeature = defineCreateObjectAction({
  objectType: objChainFeature,
  apiName: "enable-chain-feature",
  displayName: "Enable Chain Feature",
  description: "Activate an EIP feature flag on a chain definition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    featureName: reqStr(),
    isEnabled: reqBool(),
    statusLabel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUploadIconAsset = defineCreateObjectAction({
  objectType: objIconAsset,
  apiName: "upload-icon-asset",
  displayName: "Upload Icon Asset",
  description: "Register a new icon JSON file in _data/icons with IPFS reference and dimensions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iconName: reqStr(),
    ipfsUrl: reqStr(),
    width: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
