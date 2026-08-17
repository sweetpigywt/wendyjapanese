import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc"
import path from "path";
import { mcpPlugin } from "@lovable.dev/mcp-js/stacks/supabase/vite";

const githubRepoName = process.env.GITHUB_REPOSITORY?.split("/")[1];
const base = process.env.GITHUB_ACTIONS === "true" && githubRepoName ? `/${githubRepoName}/` : "/";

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
