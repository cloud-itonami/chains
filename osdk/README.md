<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/chains — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-chains-v1`
- **Display Name**: EVM Chain Registry Ontology
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `evmChainRegistryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `evmChainRegistryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ChainDefinition` (PK: `entityId`) — An EVM-compatible blockchain network as defined in the _data/chains directory, identified by its CAIP-2 chain ID.
- `RpcEndpoint` (PK: `entityId`) — A remote procedure call URL exposed by a chain for JSON-RPC communication.
- `ExplorerIntegration` (PK: `entityId`) — A block explorer linked to a chain, conforming to EIP-3091 standards.
- `NativeCurrency` (PK: `entityId`) — The native gas token of an EVM chain, including its symbol and decimal precision.
- `ChainFeature` (PK: `entityId`) — An EIP or protocol feature enabled on a specific chain (e.g., EIP155, EIP1559).
- `ChainValidationRecord` (PK: `entityId`) — A validation pass result for a chain definition, ensuring schema and data integrity.
