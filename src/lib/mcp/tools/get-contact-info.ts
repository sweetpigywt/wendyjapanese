import { defineTool } from "@lovable.dev/mcp-js";
import { CONTACT } from "../data";

export default defineTool({
  name: "get_contact_info",
  title: "Get contact info",
  description:
    "Get the teacher's public contact channels (email, LINE, WeChat, WhatsApp) and a short teacher profile.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text" as const, text: JSON.stringify(CONTACT, null, 2) }],
    structuredContent: CONTACT,
  }),
});
