import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc"
import path from "path";
import { mcpPlugin } from "@lovable.dev/mcp-js/stacks/supabase/vite";

// The site is served from the root of the custom domain hananihongo.com,
// so the Vite base must stay "/" (a repo-name base like /wendyjapanese/
// breaks all asset URLs on the custom domain).
const base = "/";

export default defineConfig({
  base,
  plugins: [
    react(),
    mcpPlugin()
  ],
  
  // 这个 resolve 配置是为了支持项目里的 "@/" 快捷路径寻找文件
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
