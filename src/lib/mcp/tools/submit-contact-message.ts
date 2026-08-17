import { createClient } from "@supabase/supabase-js";
import { defineTool, type ToolContext } from "@lovable.dev/mcp-js";
import { z } from "zod";

function supabaseForUser(ctx: ToolContext) {
  return createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_PUBLISHABLE_KEY!,
    {
      global: { headers: { Authorization: `Bearer ${ctx.getToken()}` } },
      auth: { persistSession: false, autoRefreshToken: false },
    },
  );
}

export default defineTool({
  name: "submit_contact_message",
  title: "Send a message to the teacher",
  description:
    "Send an enquiry to Wendy Sensei. Stores the message so the teacher can follow up by email.",
  inputSchema: {
    name: z.string().describe("Name of the person sending the enquiry."),
    email: z.string().describe("Email address to reply to."),
    message: z.string().describe("The enquiry text."),
  },
  annotations: { readOnlyHint: false, destructiveHint: false, openWorldHint: false },
  handler: async ({ name, email, message }, ctx) => {
    if (!ctx.isAuthenticated()) {
      return { content: [{ type: "text" as const, text: "Not authenticated" }], isError: true };
    }
    const { error } = await supabaseForUser(ctx)
      .from("contact_submissions")
      .insert({ name, email, message });
    if (error) {
      return { content: [{ type: "text" as const, text: error.message }], isError: true };
    }
    return { content: [{ type: "text" as const, text: "Message sent to Wendy Sensei." }] };
  },
});
