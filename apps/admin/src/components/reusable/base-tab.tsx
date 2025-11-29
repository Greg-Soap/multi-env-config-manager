/**
 * A reusable tab component built on top of shadcn/ui Tabs.
 * Provides a simple wrapper around the default Tabs component.
 *
 * @example
 * ```tsx
 * <BaseTab
 *   tabs={[
 *     { value: "tab1", label: "Tab 1", content: <div>Content 1</div> },
 *     { value: "tab2", label: "Tab 2", content: <div>Content 2</div> }
 *   ]}
 * />
 * ```
 */
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

export interface TabItem {
  value: string;
  label: string;
  content: React.ReactNode;
}

interface BaseTabProps {
  /** Array of tab items */
  tabs: TabItem[];
  /** Default active tab value */
  defaultValue?: string;
  /** Controlled active tab value */
  value?: string;
  /** Callback when tab changes */
  onValueChange?: (value: string) => void;
  /** Additional CSS classes for the tabs list */
  className?: string;
}

export function BaseTab({
  tabs,
  defaultValue,
  value,
  onValueChange,
  className,
}: BaseTabProps) {
  return (
    <Tabs
      defaultValue={defaultValue || tabs[0]?.value}
      value={value}
      onValueChange={onValueChange}
      className={className}
    >
      <TabsList>
        {tabs.map((tab) => (
          <TabsTrigger key={tab.value} value={tab.value}>
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabs.map((tab) => (
        <TabsContent key={tab.value} value={tab.value}>
          {tab.content}
        </TabsContent>
      ))}
    </Tabs>
  );
}
