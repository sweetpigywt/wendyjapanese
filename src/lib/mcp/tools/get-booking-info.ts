import { defineTool } from "@lovable.dev/mcp-js";
import { AVAILABILITY, BOOKING_LINKS } from "../data";

export default defineTool({
  name: "get_booking_info",
  title: "Get booking info",
  description:
    "Get the trial-lesson booking form links (Japanese, Chinese, English, French) and the weekly availability in JST.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const payload = { availability: AVAILABILITY, forms: BOOKING_LINKS };
    return {
      content: [{ type: "text" as const, text: JSON.stringify(payload, null, 2) }],
      structuredContent: payload,
    };
  },
});
