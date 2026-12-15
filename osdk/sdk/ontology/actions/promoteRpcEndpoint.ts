import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteRpcEndpoint {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPrimary: {
      displayName: 'IsPrimary';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    providerName: {
      displayName: 'ProviderName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresApiKey: {
      displayName: 'RequiresApiKey';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    url: {
      displayName: 'Url';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Mark an RPC endpoint as the primary endpoint for its associated chain.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPrimary: ActionParam.PrimitiveType<'boolean'>;

    readonly providerName: ActionParam.PrimitiveType<'string'>;

    readonly requiresApiKey?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly url: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark an RPC endpoint as the primary endpoint for its associated chain.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteRpcEndpoint.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteRpcEndpoint.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark an RPC endpoint as the primary endpoint for its associated chain.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isPrimary
 * @param {ActionParam.PrimitiveType<"string">} providerName
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresApiKey]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} url
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteRpcEndpoint extends ActionDefinition<promoteRpcEndpoint.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteRpcEndpoint';
    description: 'Mark an RPC endpoint as the primary endpoint for its associated chain.';
    displayName: 'Promote RPC Endpoint';
    modifiedEntities: {
      RpcEndpoint: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteRpcEndpoint.ParamsDefinition;
    rid: 'ri.action.promote-rpc-endpoint';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-rpc-endpoint';

    signatures: promoteRpcEndpoint.Signatures;
  };
  apiName: 'promoteRpcEndpoint';
  type: 'action';
  unsanitizedApiName: 'promote-rpc-endpoint';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteRpcEndpoint: promoteRpcEndpoint = {
  apiName: 'promoteRpcEndpoint',
  type: 'action',
  unsanitizedApiName: 'promote-rpc-endpoint',
  osdkMetadata: $osdkMetadata,
};
