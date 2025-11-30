# Config SDK

Shared SDK package for configuration management with type safety and real-time updates.

## Features

- ✅ Type-safe config keys (auto-generated from database)
- ✅ Typed config values with Zod schemas
- ✅ Real-time WebSocket updates
- ✅ Utility functions for common operations
- ✅ Single source of truth for config logic

## Installation

```bash
npm install @multi-env-config/config-sdk
```

## Usage

### Basic Usage

```typescript
import { ConfigClient } from "@multi-env-config/config-sdk";

const client = new ConfigClient({
  apiUrl: "http://localhost:3001",
  wsUrl: "ws://localhost:3001/ws",
  token: "your-jwt-token", // Optional
  onConfigUpdate: (config) => {
    console.log("Config updated:", config);
  },
});

// Get all configs
const configs = await client.getAllConfigs();

// Get a specific config
const config = await client.getConfig("app.pricing.enabled");

// Connect WebSocket for real-time updates
client.connectWebSocket();
```

### Type-Safe Usage

```typescript
import { TypedConfigClient, type ConfigKey } from "@multi-env-config/config-sdk";

const client = new TypedConfigClient({
  apiUrl: "http://localhost:3001",
});

// TypeScript will autocomplete config keys
const pricingConfig = await client.getConfigTyped("app.pricing.enabled");
// pricingConfig.value is typed based on the schema

// Check if config is enabled
const isEnabled = await client.isConfigEnabled("app.pricing.enabled");
```

### Utility Functions

```typescript
import {
  isConfigEnabled,
  getConfigAsBoolean,
  getConfigAsNumber,
  getConfigAsString,
  getConfigAsObject,
  getConfigAsArray,
  isValidConfigKey,
  getConfigKeysByPrefix,
} from "@multi-env-config/config-sdk";

const config = await client.getConfig("app.pricing.enabled");

// Check if enabled
if (isConfigEnabled(config)) {
  // Show pricing
}

// Get typed values
const timeout = getConfigAsNumber(config, 5000);
const enabled = getConfigAsBoolean(config, false);
const theme = getConfigAsObject<ThemeConfig>(config);

// Validate keys
if (isValidConfigKey("app.pricing.enabled")) {
  // Key is valid
}

// Get keys by prefix
const appKeys = getConfigKeysByPrefix("app.");
// Returns: ['app.pricing.enabled', 'app.feature.enabled', ...]
```

## Type Generation

Config types are automatically generated from the database. Run the generation script:

```bash
# From root
npm run generate-types

# Or from SDK package
cd packages/config-sdk
npm run generate-types
```

This will:
1. Fetch all configs from the database
2. Generate `ConfigKey` union type
3. Generate Zod schemas for each config value
4. Generate TypeScript types for values

The generated types are in `packages/config-sdk/src/generated-types.ts`.

**Note:** Run this script whenever you add new configs to the database to keep types in sync.

## React Hooks

For React applications, use the hooks from your app:

```typescript
import { useConfig, useConfigEnabled } from "@/hooks/use-config";

function MyComponent() {
  const config = useConfig("app.pricing.enabled");
  const isEnabled = useConfigEnabled("app.pricing.enabled");

  if (isEnabled) {
    return <PricingSection />;
  }

  return null;
}
```

## API Reference

### ConfigClient

Base client for config operations.

#### Methods

- `getConfig(key: string): Promise<ConfigValue | null>`
- `getAllConfigs(): Promise<ConfigValue[]>`
- `createConfig(update: ConfigUpdate): Promise<ConfigValue>`
- `updateConfig(key: string, update: ConfigUpdate): Promise<ConfigValue>`
- `deleteConfig(key: string): Promise<void>`
- `connectWebSocket(): void`
- `disconnectWebSocket(): void`

### TypedConfigClient

Extends `ConfigClient` with type safety.

#### Methods

- `getConfigTyped<K extends ConfigKey>(key: K): Promise<{ value: GetConfigValueType<K> } & Omit<ConfigValue, "value"> | null>`
- `getAllConfigsTyped(): Promise<Array<{ value: GetConfigValueType<ConfigKey> } & Omit<ConfigValue, "value">>>`
- `isConfigEnabled<K extends ConfigKey>(key: K): Promise<boolean>`

### Utility Functions

- `isConfigEnabled(config: ConfigValue | null): boolean`
- `getConfigAsBoolean(config: ConfigValue | null, defaultValue?: boolean): boolean`
- `getConfigAsNumber(config: ConfigValue | null, defaultValue?: number): number`
- `getConfigAsString(config: ConfigValue | null, defaultValue?: string): string`
- `getConfigAsObject<T>(config: ConfigValue | null, defaultValue?: T): T`
- `getConfigAsArray<T>(config: ConfigValue | null, defaultValue?: T[]): T[]`
- `isValidConfigKey(key: string): key is ConfigKey`
- `getConfigKeysByPrefix(prefix: string): ConfigKey[]`

## Development

```bash
# Build
npm run build

# Watch mode
npm run dev

# Generate types from database
npm run generate-types
```

