import { defineTool } from "@lovable.dev/mcp-js";
import { PRICING } from "../data";

export default defineTool({
  name: "get_pricing",
  title: "Get pricing",
  description:
    "Get lesson pricing for Hana Nihongo's Japanese classroom (trial, private lessons, small group, packages).",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text" as const, text: JSON.stringify(PRICING, null, 2) }],
    structuredContent: PRICING,
  }),
});
