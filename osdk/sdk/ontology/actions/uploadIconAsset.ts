import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace uploadIconAsset {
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
    height: {
      displayName: 'Height';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    iconName: {
      displayName: 'IconName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ipfsUrl: {
      displayName: 'IpfsUrl';
      multiplicity: false;
      nullable: false;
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
    width: {
      displayName: 'Width';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Register a new icon JSON file in _data/icons with IPFS reference and dimensions.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly height?: ActionParam.PrimitiveType<'integer'> | null;

    readonly iconName: ActionParam.PrimitiveType<'string'>;

    readonly ipfsUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly width: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new icon JSON file in _data/icons with IPFS reference and dimensions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: uploadIconAsset.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<uploadIconAsset.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new icon JSON file in _data/icons with IPFS reference and dimensions.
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
 * @param {ActionParam.PrimitiveType<"integer">} [height]
 * @param {ActionParam.PrimitiveType<"string">} iconName
 * @param {ActionParam.PrimitiveType<"string">} ipfsUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} width
 */
export interface uploadIconAsset extends ActionDefinition<uploadIconAsset.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'uploadIconAsset';
    description: 'Register a new icon JSON file in _data/icons with IPFS reference and dimensions.';
    displayName: 'Upload Icon Asset';
    modifiedEntities: {
      IconAsset: {
        created: true;
        modified: false;
      };
    };
    parameters: uploadIconAsset.ParamsDefinition;
    rid: 'ri.action.upload-icon-asset';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'upload-icon-asset';

    signatures: uploadIconAsset.Signatures;
  };
  apiName: 'uploadIconAsset';
  type: 'action';
  unsanitizedApiName: 'upload-icon-asset';
  osdkMetadata: typeof $osdkMetadata;
}

export const uploadIconAsset: uploadIconAsset = {
  apiName: 'uploadIconAsset',
  type: 'action',
  unsanitizedApiName: 'upload-icon-asset',
  osdkMetadata: $osdkMetadata,
};
