import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateNativeCurrencyDecimals {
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
    currencyName: {
      displayName: 'CurrencyName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    currencySymbol: {
      displayName: 'CurrencySymbol';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    decimals: {
      displayName: 'Decimals';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isStable: {
      displayName: 'IsStable';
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
   * Modifies the decimals property on a NativeCurrency object when a chain undergoes a protocol upgrade.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currencyName: ActionParam.PrimitiveType<'string'>;

    readonly currencySymbol: ActionParam.PrimitiveType<'string'>;

    readonly decimals: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isStable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Modifies the decimals property on a NativeCurrency object when a chain undergoes a protocol upgrade.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateNativeCurrencyDecimals.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateNativeCurrencyDecimals.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Modifies the decimals property on a NativeCurrency object when a chain undergoes a protocol upgrade.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currencyName
 * @param {ActionParam.PrimitiveType<"string">} currencySymbol
 * @param {ActionParam.PrimitiveType<"integer">} decimals
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isStable]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateNativeCurrencyDecimals extends ActionDefinition<updateNativeCurrencyDecimals.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateNativeCurrencyDecimals';
    description: 'Modifies the decimals property on a NativeCurrency object when a chain undergoes a protocol upgrade.';
    displayName: 'Update Native Currency Decimals';
    modifiedEntities: {
      NativeCurrency: {
        created: true;
        modified: false;
      };
    };
    parameters: updateNativeCurrencyDecimals.ParamsDefinition;
    rid: 'ri.action.update-native-currency-decimals';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-native-currency-decimals';

    signatures: updateNativeCurrencyDecimals.Signatures;
  };
  apiName: 'updateNativeCurrencyDecimals';
  type: 'action';
  unsanitizedApiName: 'update-native-currency-decimals';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateNativeCurrencyDecimals: updateNativeCurrencyDecimals = {
  apiName: 'updateNativeCurrencyDecimals',
  type: 'action',
  unsanitizedApiName: 'update-native-currency-decimals',
  osdkMetadata: $osdkMetadata,
};
