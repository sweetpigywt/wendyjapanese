import { defineTool } from "@lovable.dev/mcp-js";
import { COURSES } from "../data";

export default defineTool({
  name: "list_courses",
  title: "List courses",
  description:
    "List Wendy Sensei's Japanese course catalog, including course structure and lesson highlights.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text" as const, text: JSON.stringify(COURSES, null, 2) }],
    structuredContent: { courses: COURSES },
  }),
});
