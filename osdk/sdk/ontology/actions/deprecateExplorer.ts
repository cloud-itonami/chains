import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deprecateExplorer {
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
   * Flag a block explorer as deprecated and no longer recommended for use.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly explorerIcon: ActionParam.PrimitiveType<'string'>;

    readonly explorerName: ActionParam.PrimitiveType<'string'>;

    readonly explorerUrl: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly standard?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flag a block explorer as deprecated and no longer recommended for use.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deprecateExplorer.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deprecateExplorer.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flag a block explorer as deprecated and no longer recommended for use.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} explorerIcon
 * @param {ActionParam.PrimitiveType<"string">} explorerName
 * @param {ActionParam.PrimitiveType<"string">} explorerUrl
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [standard]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deprecateExplorer extends ActionDefinition<deprecateExplorer.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deprecateExplorer';
    description: 'Flag a block explorer as deprecated and no longer recommended for use.';
    displayName: 'Deprecate Explorer';
    modifiedEntities: {
      ExplorerRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: deprecateExplorer.ParamsDefinition;
    rid: 'ri.action.deprecate-explorer';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deprecate-explorer';

    signatures: deprecateExplorer.Signatures;
  };
  apiName: 'deprecateExplorer';
  type: 'action';
  unsanitizedApiName: 'deprecate-explorer';
  osdkMetadata: typeof $osdkMetadata;
}

export const deprecateExplorer: deprecateExplorer = {
  apiName: 'deprecateExplorer',
  type: 'action',
  unsanitizedApiName: 'deprecate-explorer',
  osdkMetadata: $osdkMetadata,
};
