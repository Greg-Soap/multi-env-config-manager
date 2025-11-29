import { z } from "zod";

export const ConfigValueSchema = z.object({
  key: z.string(),
  value: z.unknown(),
  description: z.string().optional(),
  environment: z.enum(["development", "staging", "production"]).optional(),
  updatedAt: z.string().optional(),
  updatedBy: z.string().optional(),
});

export type ConfigValue = z.infer<typeof ConfigValueSchema>;

export interface ConfigUpdate {
  key: string;
  value: unknown;
  description?: string;
  environment?: "development" | "staging" | "production";
}

export interface ConfigResponse {
  success: boolean;
  data?: ConfigValue | ConfigValue[];
  error?: string;
}

export interface WebSocketMessage {
  type: "config_update" | "config_delete" | "config_create" | "ping" | "pong";
  payload?: ConfigValue | ConfigUpdate | { key: string };
  timestamp?: string;
}

