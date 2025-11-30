/**
 * Typed config client that provides type-safe access to config values.
 * Uses generated types from the database to ensure type safety.
 */

import { ConfigClient } from "./client";
import type { ConfigValue } from "./types";
import type { ConfigKey, GetConfigValueType } from "./generated-types";
import { ConfigSchemas } from "./generated-types";
import { z } from "zod";

/**
 * Typed config client that extends the base ConfigClient with type safety.
 */
export class TypedConfigClient extends ConfigClient {
  /**
   * Get a config value with type safety.
   * 
   * @param key - The config key (must be a valid ConfigKey)
   * @returns The typed config value, or null if not found
   * 
   * @example
   * ```ts
   * const client = new TypedConfigClient({ apiUrl: 'http://localhost:3001' })
   * const pricingEnabled = await client.getConfigTyped('app.pricing.enabled')
   * // pricingEnabled.value is typed as boolean
   * ```
   */
  async getConfigTyped<K extends ConfigKey>(
    key: K
  ): Promise<{ value: GetConfigValueType<K> } & Omit<ConfigValue, "value"> | null> {
    const config = await this.getConfig(key);
    if (!config) return null;

    // Validate the value against its schema
    const schema = (ConfigSchemas as Record<string, z.ZodTypeAny>)[key];
    if (schema) {
      try {
        const validated = schema.parse(config.value);
        return {
          ...config,
          value: validated as GetConfigValueType<K>,
        };
      } catch (error) {
        console.warn(`Config value for "${key}" failed validation:`, error);
        // Return unvalidated value but typed
        return {
          ...config,
          value: config.value as GetConfigValueType<K>,
        };
      }
    }

    return {
      ...config,
      value: config.value as GetConfigValueType<K>,
    };
  }

  /**
   * Get all configs with type safety.
   * 
   * @returns Array of typed config values
   */
  async getAllConfigsTyped(): Promise<
    Array<{
      value: GetConfigValueType<ConfigKey>;
    } & Omit<ConfigValue, "value">>
  > {
    const configs = await this.getAllConfigs();
    return configs.map((config) => {
      const schema = (ConfigSchemas as Record<string, z.ZodTypeAny>)[config.key];
      if (schema) {
        try {
          const validated = schema.parse(config.value);
          return {
            ...config,
            value: validated as GetConfigValueType<ConfigKey>,
          };
        } catch (error) {
          console.warn(`Config value for "${config.key}" failed validation:`, error);
        }
      }
      return {
        ...config,
        value: config.value as GetConfigValueType<ConfigKey>,
      };
    });
  }

  /**
   * Check if a config is enabled (type-safe version).
   * 
   * @param key - The config key
   * @returns true if the config is enabled
   */
  async isConfigEnabled<K extends ConfigKey>(key: K): Promise<boolean> {
    const config = await this.getConfigTyped(key);
    if (!config) return false;

    const value = config.value as unknown;
    if (typeof value === "boolean") return value;
    if (typeof value === "string") return value.toLowerCase() === "true";
    if (typeof value === "number") return value === 1;

    return false;
  }
}

