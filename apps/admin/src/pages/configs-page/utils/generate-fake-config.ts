import type { ConfigFormData } from "../config-modal";

/**
 * Configuration templates with matching keys, descriptions, and value generators.
 * Each template ensures the key, description, and value type are logically consistent.
 */
const configTemplates = [
  {
    key: "app.feature.enabled",
    description: "Enable or disable this feature",
    valueGenerator: () => Math.random() > 0.5 ? "true" : "false",
  },
  {
    key: "api.timeout",
    description: "API request timeout in milliseconds",
    valueGenerator: () => String(Math.floor(Math.random() * 5000) + 1000),
  },
  {
    key: "ui.theme",
    description: "Application theme configuration",
    valueGenerator: () => JSON.stringify({
      mode: ["light", "dark", "auto"][Math.floor(Math.random() * 3)],
      primary: `#${Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0")}`,
      secondary: `#${Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0")}`,
    }),
  },
  {
    key: "database.connection.pool",
    description: "Database connection pool settings",
    valueGenerator: () => JSON.stringify({
      max: Math.floor(Math.random() * 50) + 10,
      min: Math.floor(Math.random() * 5) + 1,
      idle: Math.floor(Math.random() * 30) + 5,
      timeout: Math.floor(Math.random() * 10000) + 5000,
    }),
  },
  {
    key: "cache.ttl",
    description: "Cache time-to-live in seconds",
    valueGenerator: () => String(Math.floor(Math.random() * 3600) + 60),
  },
  {
    key: "email.smtp.host",
    description: "SMTP server hostname",
    valueGenerator: () => `"smtp.${["gmail", "outlook", "custom", "mailgun"][Math.floor(Math.random() * 4)]}.com"`,
  },
  {
    key: "payment.gateway.url",
    description: "Payment gateway endpoint URL",
    valueGenerator: () => `"https://api.${["stripe", "paypal", "square", "braintree"][Math.floor(Math.random() * 4)]}.com/v${Math.floor(Math.random() * 3) + 1}"`,
  },
  {
    key: "analytics.tracking.id",
    description: "Analytics tracking identifier",
    valueGenerator: () => `"${Math.random().toString(36).substring(2, 15)}-${Math.random().toString(36).substring(2, 15)}"`,
  },
  {
    key: "security.jwt.secret",
    description: "JWT secret key for authentication",
    valueGenerator: () => `"${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}"`,
  },
  {
    key: "storage.bucket.name",
    description: "Storage bucket name",
    valueGenerator: () => `"${["production", "staging", "development"][Math.floor(Math.random() * 3)]}-bucket-${Math.floor(Math.random() * 1000)}"`,
  },
  {
    key: "notification.push.enabled",
    description: "Enable push notifications",
    valueGenerator: () => Math.random() > 0.5 ? "true" : "false",
  },
  {
    key: "logging.level",
    description: "Application logging level",
    valueGenerator: () => `"${["debug", "info", "warn", "error"][Math.floor(Math.random() * 4)]}"`,
  },
  {
    key: "rate.limit.requests",
    description: "Rate limit for API requests per minute",
    valueGenerator: () => String(Math.floor(Math.random() * 1000) + 100),
  },
  {
    key: "feature.flags.newDashboard",
    description: "Feature flag for new dashboard",
    valueGenerator: () => Math.random() > 0.5 ? "true" : "false",
  },
  {
    key: "integration.webhook.url",
    description: "Webhook URL for integrations",
    valueGenerator: () => `"https://webhook.${["example", "api", "hooks"][Math.floor(Math.random() * 3)]}.com/${Math.random().toString(36).substring(2, 11)}"`,
  },
  {
    key: "session.timeout",
    description: "User session timeout in minutes",
    valueGenerator: () => String(Math.floor(Math.random() * 120) + 15),
  },
  {
    key: "file.upload.maxSize",
    description: "Maximum file upload size in MB",
    valueGenerator: () => String(Math.floor(Math.random() * 100) + 10),
  },
  {
    key: "search.results.perPage",
    description: "Number of search results per page",
    valueGenerator: () => String([10, 20, 50, 100][Math.floor(Math.random() * 4)]),
  },
  {
    key: "email.templates.path",
    description: "Path to email template directory",
    valueGenerator: () => `"/templates/email/${["welcome", "notification", "invoice"][Math.floor(Math.random() * 3)]}"`,
  },
  {
    key: "api.retry.attempts",
    description: "Number of API retry attempts",
    valueGenerator: () => String(Math.floor(Math.random() * 5) + 1),
  },
];

/**
 * Generates fake configuration data for testing purposes.
 * Returns a random configuration with matching key, description, and value type.
 */
export function generateFakeConfigData(): ConfigFormData {
  const environments: Array<"all" | "development" | "staging" | "production"> = [
    "all",
    "development",
    "staging",
    "production",
  ];

  // Select a random template (ensures key, description, and value are matched)
  const template = configTemplates[Math.floor(Math.random() * configTemplates.length)];
  const randomEnvironment = environments[Math.floor(Math.random() * environments.length)];

  return {
    key: template.key,
    value: template.valueGenerator(),
    description: template.description,
    environment: randomEnvironment,
  };
}

// Re-export the type for convenience
export type { ConfigFormData };
