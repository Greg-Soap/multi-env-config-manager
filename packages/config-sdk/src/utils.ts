/**
 * Utility functions for working with config values.
 * These provide type-safe and convenient ways to work with configurations.
 */

import type { ConfigValue } from "./types";
import type { ConfigKey } from "./generated-types";
import { CONFIG_KEYS } from "./generated-types";

// Type guard to check if ConfigKey is not never
type IsNever<T> = [T] extends [never] ? true : false;
type NonNeverConfigKey = IsNever<ConfigKey> extends true ? string : ConfigKey;

/**
 * Checks if a config value is enabled/truthy.
 * Handles different value types: boolean, string "true"/"false", number 1/0.
 * 
 * @param config - The config value to check (can be null)
 * @returns true if the config is enabled, false otherwise
 * 
 * @example
 * ```ts
 * const config = await client.getConfig('app.pricing.enabled')
 * if (isConfigEnabled(config)) {
 *   // Show pricing section
 * }
 * ```
 */
export function isConfigEnabled(config: ConfigValue | null): boolean {
  if (!config) return false;

  const value = config.value;

  // Handle different value types: boolean, string "true"/"false", number 1/0
  if (typeof value === "boolean") return value;
  if (typeof value === "string") return value.toLowerCase() === "true";
  if (typeof value === "number") return value === 1;

  return false;
}

/**
 * Gets a config value as a boolean.
 * 
 * @param config - The config value
 * @param defaultValue - Default value if config is null or invalid
 * @returns The boolean value
 */
export function getConfigAsBoolean(
  config: ConfigValue | null,
  defaultValue = false
): boolean {
  if (!config) return defaultValue;

  const value = config.value;
  if (typeof value === "boolean") return value;
  if (typeof value === "string") {
    return value.toLowerCase() === "true";
  }
  if (typeof value === "number") {
    return value === 1;
  }

  return defaultValue;
}

/**
 * Gets a config value as a number.
 * 
 * @param config - The config value
 * @param defaultValue - Default value if config is null or invalid
 * @returns The number value
 */
export function getConfigAsNumber(
  config: ConfigValue | null,
  defaultValue = 0
): number {
  if (!config) return defaultValue;

  const value = config.value;
  if (typeof value === "number") return value;
  if (typeof value === "string") {
    const parsed = parseFloat(value);
    return isNaN(parsed) ? defaultValue : parsed;
  }

  return defaultValue;
}

/**
 * Gets a config value as a string.
 * 
 * @param config - The config value
 * @param defaultValue - Default value if config is null or invalid
 * @returns The string value
 */
export function getConfigAsString(
  config: ConfigValue | null,
  defaultValue = ""
): string {
  if (!config) return defaultValue;

  const value = config.value;
  if (typeof value === "string") return value;
  if (value === null || value === undefined) return defaultValue;

  return String(value);
}

/**
 * Gets a config value as an object.
 * 
 * @param config - The config value
 * @param defaultValue - Default value if config is null or invalid
 * @returns The object value
 */
export function getConfigAsObject<T = Record<string, unknown>>(
  config: ConfigValue | null,
  defaultValue: T = {} as T
): T {
  if (!config) return defaultValue;

  const value = config.value;
  if (typeof value === "object" && value !== null && !Array.isArray(value)) {
    return value as T;
  }

  return defaultValue;
}

/**
 * Gets a config value as an array.
 * 
 * @param config - The config value
 * @param defaultValue - Default value if config is null or invalid
 * @returns The array value
 */
export function getConfigAsArray<T = unknown>(
  config: ConfigValue | null,
  defaultValue: T[] = []
): T[] {
  if (!config) return defaultValue;

  const value = config.value;
  if (Array.isArray(value)) {
    return value as T[];
  }

  return defaultValue;
}

/**
 * Validates a config key at runtime.
 * 
 * @param key - The key to validate
 * @returns true if the key is valid
 */
export function isValidConfigKey(key: string): key is ConfigKey {
  if (CONFIG_KEYS.length === 0) return false;
  return (CONFIG_KEYS as readonly string[]).includes(key);
}

/**
 * Gets all config keys that match a prefix.
 * 
 * @param prefix - The prefix to match (e.g., 'app.')
 * @returns Array of config keys matching the prefix
 * 
 * @example
 * ```ts
 * const appKeys = getConfigKeysByPrefix('app.')
 * // Returns: ['app.pricing.enabled', 'app.feature.enabled']
 * ```
 */
export function getConfigKeysByPrefix(prefix: string): ConfigKey[] {
  if (CONFIG_KEYS.length === 0) return [];
  return (CONFIG_KEYS as readonly string[]).filter((key) => 
    typeof key === "string" && key.startsWith(prefix)
  ) as ConfigKey[];
}

