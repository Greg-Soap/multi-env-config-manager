import { Router, Response, Request } from "express";
import db from "../db/database.js";
import { authenticateToken, requireAdmin, AuthRequest } from "../middleware/auth.js";
import { configWriteLimiter } from "../middleware/rate-limit.js";
import type { ConfigValue, ConfigUpdate } from "@multi-env-config/config-sdk";

let wssInstance: any = null;

export function setWebSocketServer(wss: any): void {
  wssInstance = wss;
}

const router = Router();

// Get all configs (public read access for frontend)
router.get("/", (req: Request, res: Response) => {
  try {
    const configs = db
      .prepare("SELECT * FROM configs ORDER BY key")
      .all() as ConfigValue[];

    const parsedConfigs = configs.map((config) => ({
      ...config,
      value: JSON.parse(config.value as string),
    }));

    res.json({
      success: true,
      data: parsedConfigs,
    });
  } catch (error) {
    console.error("Get configs error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Get single config (public read access for frontend)
router.get("/:key", (req: Request, res: Response) => {
  try {
    const { key } = req.params;
    const config = db
      .prepare("SELECT * FROM configs WHERE key = ?")
      .get(key) as ConfigValue | undefined;

    if (!config) {
      res.status(404).json({ error: "Config not found" });
      return;
    }

    res.json({
      success: true,
      data: {
        ...config,
        value: JSON.parse(config.value as string),
      },
    });
  } catch (error) {
    console.error("Get config error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Create config (admin only)
router.post("/", configWriteLimiter, authenticateToken, requireAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const update: ConfigUpdate = req.body;
    const { key, value, description, environment } = update;

    if (!key || value === undefined) {
      res.status(400).json({ error: "Key and value required" });
      return;
    }

    const valueString = JSON.stringify(value);
    const updatedBy = req.user?.username || "system";

    try {
      const result = db
        .prepare(
          "INSERT INTO configs (key, value, description, environment, updated_by) VALUES (?, ?, ?, ?, ?)"
        )
        .run(key, valueString, description || null, environment || null, updatedBy);

      const config = db
        .prepare("SELECT * FROM configs WHERE id = ?")
        .get(result.lastInsertRowid) as ConfigValue;

      const parsedConfig = {
        ...config,
        value: JSON.parse(config.value as string),
      };

      // Broadcast create via WebSocket
      if (wssInstance) {
        const { broadcastConfigCreate } = await import("../websocket/server.js");
        broadcastConfigCreate(wssInstance, parsedConfig);
      }

      res.json({
        success: true,
        data: parsedConfig,
      });
    } catch (error: any) {
      if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
        res.status(409).json({ error: "Config key already exists" });
        return;
      }
      throw error;
    }
  } catch (error) {
    console.error("Create config error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Update config (admin only)
router.put("/:key", configWriteLimiter, authenticateToken, requireAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const { key } = req.params;
    const { value, description, environment } = req.body as ConfigUpdate;

    if (value === undefined) {
      res.status(400).json({ error: "Value required" });
      return;
    }

    const existing = db
      .prepare("SELECT * FROM configs WHERE key = ?")
      .get(key) as ConfigValue | undefined;

    if (!existing) {
      res.status(404).json({ error: "Config not found" });
      return;
    }

    const valueString = JSON.stringify(value);
    const updatedBy = req.user?.username || "system";

    db.prepare(
      "UPDATE configs SET value = ?, description = ?, environment = ?, updated_at = CURRENT_TIMESTAMP, updated_by = ? WHERE key = ?"
    ).run(
      valueString,
      description !== undefined ? description : existing.description,
      environment !== undefined ? environment : existing.environment,
      updatedBy,
      key
    );

    const config = db
      .prepare("SELECT * FROM configs WHERE key = ?")
      .get(key) as ConfigValue;

    const parsedConfig = {
      ...config,
      value: JSON.parse(config.value as string),
    };

    // Broadcast update via WebSocket
    if (wssInstance) {
      const { broadcastConfigUpdate } = await import("../websocket/server.js");
      broadcastConfigUpdate(wssInstance, parsedConfig);
    }

    res.json({
      success: true,
      data: parsedConfig,
    });
  } catch (error) {
    console.error("Update config error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Delete config (admin only)
router.delete("/:key", configWriteLimiter, authenticateToken, requireAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const { key } = req.params;

    const existing = db
      .prepare("SELECT * FROM configs WHERE key = ?")
      .get(key) as ConfigValue | undefined;

    if (!existing) {
      res.status(404).json({ error: "Config not found" });
      return;
    }

    db.prepare("DELETE FROM configs WHERE key = ?").run(key);

    // Broadcast delete via WebSocket
    if (wssInstance) {
      const { broadcastConfigDelete } = await import("../websocket/server.js");
      broadcastConfigDelete(wssInstance, key);
    }

    res.json({
      success: true,
    });
  } catch (error) {
    console.error("Delete config error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;

