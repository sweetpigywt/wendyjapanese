import { defineTool } from "@lovable.dev/mcp-js";
import { PAYMENT_METHODS } from "../data";

export default defineTool({
  name: "get_payment_methods",
  title: "Get payment methods",
  description:
    "List the accepted payment methods for lessons (PayPal, PayPay, WeChat Pay, Alipay, Wise).",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text" as const, text: JSON.stringify(PAYMENT_METHODS, null, 2) }],
    structuredContent: { methods: PAYMENT_METHODS },
  }),
});
