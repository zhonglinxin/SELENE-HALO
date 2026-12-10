import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// 不启用 R2 增量缓存：默认缓存策略即可，避免额外创建 R2 bucket。
export default defineCloudflareConfig({});
