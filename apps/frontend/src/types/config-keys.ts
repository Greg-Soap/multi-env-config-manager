/**
 * Type definitions for configuration keys.
 * 
 * NOTE: This file is deprecated. Config keys are now generated from the database
 * and exported from @multi-env-config/config-sdk.
 * 
 * Re-export from SDK for backward compatibility.
 */

export type {
  ConfigKey,
  ConfigValueTypes,
  GetConfigValueType,
} from "@multi-env-config/config-sdk";

export {
  CONFIG_KEYS,
  ConfigSchemas,
} from "@multi-env-config/config-sdk";

/**
 * Re-export utility functions from SDK
 */
export {
  isValidConfigKey,
  isConfigEnabled,
  getConfigAsBoolean,
  getConfigAsNumber,
  getConfigAsString,
  getConfigAsObject,
  getConfigAsArray,
} from "@multi-env-config/config-sdk";

