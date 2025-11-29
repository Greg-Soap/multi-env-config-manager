import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { ConfigValue, ConfigUpdate } from "@multi-env-config/config-sdk";
import { FormBase, FormField, FormFooter } from "@/components/reusable/base-form";
import { BaseSelect } from "@/components/reusable/base-select";
import BaseModal from "@/components/reusable/base-modal";
import { Sparkles } from "lucide-react";
import { generateFakeConfigData } from "./utils/generate-fake-config";

const configSchema = z.object({
  key: z.string().min(1, "Key is required"),
  value: z.string().min(1, "Value is required"),
  description: z.string().optional(),
  environment: z.enum(["all", "development", "staging", "production"]).optional(),
});

export type ConfigFormData = z.infer<typeof configSchema>;

interface ConfigModalProps {
  open: boolean;
  onClose: () => void;
  editingConfig: ConfigValue | null;
  onSubmit: (data: ConfigUpdate) => Promise<void>;
}

const environmentOptions = [
  { value: "all", label: "All Environments" },
  { value: "development", label: "Development" },
  { value: "staging", label: "Staging" },
  { value: "production", label: "Production" },
];


export function ConfigModal({
  open,
  onClose,
  editingConfig,
  onSubmit,
}: ConfigModalProps) {
  const form = useForm<ConfigFormData>({
    resolver: zodResolver(configSchema),
    defaultValues: {
      key: "",
      value: "",
      description: "",
      environment: undefined,
    },
  });

  // Reset form when modal opens/closes or editingConfig changes
  React.useEffect(() => {
    if (open) {
      if (editingConfig) {
        form.reset({
          key: editingConfig.key,
          value:
            typeof editingConfig.value === "string"
              ? editingConfig.value
              : JSON.stringify(editingConfig.value),
          description: editingConfig.description || "",
          environment: editingConfig.environment || "all",
        });
      } else {
        form.reset({
          key: "",
          value: "",
          description: "",
          environment: "all",
        });
      }
    }
  }, [open, editingConfig, form]);

  async function handleSubmit(data: ConfigFormData) {
    const updateData: ConfigUpdate = {
      key: data.key,
      value: data.value,
      description: data.description || undefined,
      environment: data.environment === "all" ? undefined : data.environment,
    };

    // Try to parse as JSON, if it fails, use as string
    try {
      updateData.value = JSON.parse(data.value);
    } catch {
      // Keep as string if not valid JSON
    }

    await onSubmit(updateData);
    form.reset();
  }

  return (
    <BaseModal
      open={open}
      onClose={(isOpen) => !isOpen && onClose()}
      title={editingConfig ? "Edit Config" : "Create Config"}
      description={
        editingConfig
          ? "Update configuration values"
          : "Create a new configuration"
      }
      size='medium'
      hasFooter
      footerContent={
        <FormFooter>
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={form.handleSubmit(handleSubmit)}>
            {editingConfig ? "Update" : "Create"}
          </Button>
        </FormFooter>
      }
    >
      <div className="px-6 pt-6">
        {!editingConfig && (
          <div className="mb-4 flex justify-end">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                const fakeData = generateFakeConfigData();
                form.reset(fakeData);
              }}
              className="gap-2"
            >
              <Sparkles className="h-4 w-4" />
              Fill with Fake Data
            </Button>
          </div>
        )}
        <FormBase form={form} onSubmit={handleSubmit}>
          <FormField
            form={form}
            name="key"
            label="Key"
            description="Unique identifier for this configuration"
            showMessage
          >
            <Input placeholder="config.key.name" disabled={!!editingConfig} />
          </FormField>

          <FormField
            form={form}
            name="value"
            label="Value (JSON or string)"
            description="Enter a JSON object or a simple string value"
            showMessage
          >
            <Textarea
              placeholder='{"key": "value"} or simple string'
              rows={4}
              className="font-mono text-sm"
            />
          </FormField>

          <FormField
            form={form}
            name="description"
            label="Description"
            description="Optional description for this configuration"
          >
            <Input placeholder="Optional description" />
          </FormField>

          <FormField
            form={form}
            name="environment"
            label="Environment"
            description="Select the target environment for this configuration"
          >
            <BaseSelect
              placeholder="Select environment"
              items={environmentOptions}
              value={form.watch("environment") || "all"}
              onChange={(value) => {
                form.setValue("environment", value as "all" | "development" | "staging" | "production");
              }}
              triggerClassName="w-full"
            />
          </FormField>
        </FormBase>
      </div>
    </BaseModal>
  );
}

