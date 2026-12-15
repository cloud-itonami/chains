export const REPO_FULL_NAME = "cloud-itonami/chains" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-chains-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.evmchainregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiChains" as const;
export const ONTOLOGY_DISPLAY_NAME = "EVM Chain Registry Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing EVM-compatible blockchain network definitions, their RPC endpoints, explorers, and native currency metadata as catalogued in the cloud-itonami/chains repository." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "ExplorerRecord": "entityId",
  "NativeCurrency": "entityId",
  "ChainFeature": "entityId",
  "IconAsset": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-chain-definition": {
    "objectType": "ChainDefinition",
    "primaryKey": "entityId"
  },
  "promote-rpc-endpoint": {
    "objectType": "RpcEndpoint",
    "primaryKey": "entityId"
  },
  "deprecate-explorer": {
    "objectType": "ExplorerRecord",
    "primaryKey": "entityId"
  },
  "enable-chain-feature": {
    "objectType": "ChainFeature",
    "primaryKey": "entityId"
  },
  "upload-icon-asset": {
    "objectType": "IconAsset",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
