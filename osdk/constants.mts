export const REPO_FULL_NAME = "cloud-itonami/chains" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-chains-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.evmchainregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiChains" as const;
export const ONTOLOGY_DISPLAY_NAME = "EVM Chain Registry Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for EVM-compatible blockchain network definitions, explorer integrations, and chain validation workflows sourced from the cloud-itonami/chains repository." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "confirmed" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "evmChainRegistryToRepositoryAnchor",
    "fromObject": "ChainDefinition",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "evmChainRegistryToCanonicalParent",
    "fromObject": "ChainDefinition",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/evm-chain-registry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ChainDefinition": "entityId",
  "RpcEndpoint": "entityId",
  "ExplorerIntegration": "entityId",
  "NativeCurrency": "entityId",
  "ChainFeature": "entityId",
  "ChainValidationRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-chain-definition": {
    "objectType": "ChainDefinition",
    "primaryKey": "entityId"
  },
  "validate-chain-integrity": {
    "objectType": "ChainValidationRecord",
    "primaryKey": "entityId"
  },
  "promote-chain-to-active": {
    "objectType": "ChainDefinition",
    "primaryKey": "entityId"
  },
  "deprecate-explorer-integration": {
    "objectType": "ExplorerIntegration",
    "primaryKey": "entityId"
  },
  "update-native-currency-decimals": {
    "objectType": "NativeCurrency",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
