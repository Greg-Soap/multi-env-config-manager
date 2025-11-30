/**
 * Type definitions for configuration keys.
 * 
 * This file defines the known configuration keys used throughout the application.
 * 
 * The ConfigKey type is automatically generated from the CONFIG_KEYS array below.
 * Add new keys to the array to get type safety and intellisense support.
 * 
 * @example
 * ```ts
 * // Add a new config key to the array
 * export const CONFIG_KEYS = [
 *   'app.pricing.enabled',
 *   'app.feature.newDashboard',
 *   'ui.theme',
 *   'your.new.key', // Add here
 * ] as const
 * ```
 */

/**
 * Array of all known configuration keys.
 * Add new keys here as you create them in the admin panel.
 * 
 * This array is used to generate the ConfigKey union type.
 */
export const CONFIG_KEYS = [
  'app.pricing.enabled',
  'app.feature.enabled',
  'api.timeout',
  'ui.theme',
  'database.connection.pool',
  'cache.ttl',
  'email.smtp.host',
  'payment.gateway.url',
  'analytics.tracking.id',
  'security.jwt.secret',
  'storage.bucket.name',
  'notification.push.enabled',
  'logging.level',
  'rate.limit.requests',
  'feature.flags.newDashboard',
  'integration.webhook.url',
  'session.timeout',
  'file.upload.maxSize',
  'search.results.perPage',
  'email.templates.path',
  'api.retry.attempts',
] as const

/**
 * Union type of all known configuration keys.
 * Automatically generated from CONFIG_KEYS array.
 * 
 * This provides type safety and intellisense when using useConfig().
 * 
 * @example
 * ```tsx
 * // TypeScript will autocomplete available keys
 * const config = useConfig('app.pricing.enabled') // ✅ Valid
 * const config = useConfig('invalid.key') // ❌ Type error
 * ```
 */
export type ConfigKey = typeof CONFIG_KEYS[number]

/**
 * Helper type to extract config keys from a string pattern.
 * Useful for creating key patterns like 'app.*' or 'ui.*'
 */
export type ConfigKeyPattern<T extends string> = T extends `${infer Prefix}.${string}`
  ? ConfigKey extends `${Prefix}.${infer Rest}`
    ? ConfigKey
    : never
  : never

/**
 * Type-safe config key validator.
 * Use this to ensure a key is valid at runtime.
 * 
 * @param key - The key to validate
 * @returns true if the key is a valid ConfigKey
 * 
 * @example
 * ```ts
 * const key = 'app.pricing.enabled'
 * if (isValidConfigKey(key)) {
 *   // key is now typed as ConfigKey
 *   const config = useConfig(key)
 * }
 * ```
 */
export function isValidConfigKey(key: string): key is ConfigKey {
  return CONFIG_KEYS.includes(key as ConfigKey)
}

/**
 * Helper to get all config keys that match a prefix.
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
  return CONFIG_KEYS.filter((key) => key.startsWith(prefix)) as ConfigKey[]
}

