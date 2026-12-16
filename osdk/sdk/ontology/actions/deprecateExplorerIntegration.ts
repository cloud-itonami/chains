import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deprecateExplorerIntegration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    explorerIcon: {
      displayName: 'ExplorerIcon';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    explorerName: {
      displayName: 'ExplorerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    explorerUrl: {
      displayName: 'ExplorerUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    standard: {
      displayName: 'Standard';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Sets isActive to false on an ExplorerIntegration when the explorer is no longer operational.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly explorerIcon: ActionParam.PrimitiveType<'string'>;

    readonly explorerName: ActionParam.PrimitiveType<'string'>;

    readonly explorerUrl: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly standard?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets isActive to false on an ExplorerIntegration when the explorer is no longer operational.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deprecateExplorerIntegration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deprecateExplorerIntegration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets isActive to false on an ExplorerIntegration when the explorer is no longer operational.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} explorerIcon
 * @param {ActionParam.PrimitiveType<"string">} explorerName
 * @param {ActionParam.PrimitiveType<"string">} explorerUrl
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [standard]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deprecateExplorerIntegration extends ActionDefinition<deprecateExplorerIntegration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deprecateExplorerIntegration';
    description: 'Sets isActive to false on an ExplorerIntegration when the explorer is no longer operational.';
    displayName: 'Deprecate Explorer Integration';
    modifiedEntities: {
      ExplorerIntegration: {
        created: true;
        modified: false;
      };
    };
    parameters: deprecateExplorerIntegration.ParamsDefinition;
    rid: 'ri.action.deprecate-explorer-integration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deprecate-explorer-integration';

    signatures: deprecateExplorerIntegration.Signatures;
  };
  apiName: 'deprecateExplorerIntegration';
  type: 'action';
  unsanitizedApiName: 'deprecate-explorer-integration';
  osdkMetadata: typeof $osdkMetadata;
}

export const deprecateExplorerIntegration: deprecateExplorerIntegration = {
  apiName: 'deprecateExplorerIntegration',
  type: 'action',
  unsanitizedApiName: 'deprecate-explorer-integration',
  osdkMetadata: $osdkMetadata,
};
