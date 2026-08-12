import type { AffectedResult, DependencyGraph } from "@/types";

export const mockDependencyGraph: DependencyGraph = {
  nodes: [
    { id: "payment_service.ts", label: "payment_service.ts", type: "file" },
    { id: "payment_controller.ts", label: "payment_controller.ts", type: "file" },
    { id: "payment_api.ts", label: "payment_api.ts", type: "file" },
    { id: "payment.test.ts", label: "payment.test.ts", type: "test" },
    { id: "auth_service.ts", label: "auth_service.ts", type: "file" },
    { id: "auth_controller.ts", label: "auth_controller.ts", type: "file" },
    { id: "auth.test.ts", label: "auth.test.ts", type: "test" },
    { id: "order_service.ts", label: "order_service.ts", type: "file" },
    { id: "order.test.ts", label: "order.test.ts", type: "test" },
    { id: "notifications_module", label: "Notifications Module", type: "module" },
    { id: "billing_service", label: "Billing Service", type: "service" },
  ],
  edges: [
    { source: "payment_service.ts", target: "payment_controller.ts" },
    { source: "payment_controller.ts", target: "payment_api.ts" },
    { source: "payment_api.ts", target: "payment.test.ts" },
    { source: "payment_service.ts", target: "billing_service" },
    { source: "auth_service.ts", target: "auth_controller.ts" },
    { source: "auth_controller.ts", target: "auth.test.ts" },
    { source: "order_service.ts", target: "order.test.ts" },
    { source: "order_service.ts", target: "notifications_module" },
    { source: "notifications_module", target: "payment_service.ts" },
  ],
};

export function mockAffected(changedFile: string): AffectedResult {
  return {
    changedFile,
    affectedModules: ["payment_controller.ts", "billing_service"],
    affectedTests: ["payment.test.ts", "order.test.ts"],
  };
}
