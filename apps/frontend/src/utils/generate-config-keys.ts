/**
 * Utility to generate ConfigKey type from fetched configs.
 * 
 * This can be used to automatically sync the ConfigKey type with actual configs
 * from the database. Run this utility and update the CONFIG_KEYS array in
 * config-keys.ts to keep types in sync.
 * 
 * @example
 * ```ts
 * import { generateConfigKeys } from '@/utils/generate-config-keys'
 * 
 * // Fetch configs and generate keys
 * const configs = await getAllConfigs()
 * const keys = generateConfigKeys(configs)
 * console.log(keys) // Output: ['app.pricing.enabled', 'ui.theme', ...]
 * ```
 */

import type { ConfigValue } from "@multi-env-config/config-sdk"

/**
 * Extracts all unique config keys from an array of configs.
 * 
 * @param configs - Array of config values
 * @returns Array of unique config keys
 */
export function generateConfigKeys(configs: ConfigValue[]): string[] {
  const keys = configs.map((config) => config.key)
  return Array.from(new Set(keys)).sort()
}

/**
 * Generates TypeScript type definition string from config keys.
 * 
 * @param configs - Array of config values
 * @returns TypeScript type definition as string
 */
export function generateConfigKeyType(configs: ConfigValue[]): string {
  const keys = generateConfigKeys(configs)
  const typeDefinition = keys.map((key) => `  | '${key}'`).join('\n')
  
  return `export type ConfigKey =\n${typeDefinition}`
}

/**
 * Generates TypeScript const array from config keys.
 * 
 * @param configs - Array of config values
 * @returns TypeScript const array as string
 */
export function generateConfigKeyArray(configs: ConfigValue[]): string {
  const keys = generateConfigKeys(configs)
  const arrayItems = keys.map((key) => `  '${key}'`).join(',\n')
  
  return `export const CONFIG_KEYS = [\n${arrayItems},\n] as const`
}

