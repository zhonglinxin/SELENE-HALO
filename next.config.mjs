import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
};

export default nextConfig;

// 只在 next dev 时初始化 Cloudflare bindings。
// next build 会并行加载本配置多次，无条件调用会启动多个 Miniflare 实例并触发 SQLite 锁冲突。
if (process.env.NODE_ENV === "development") {
  initOpenNextCloudflareForDev();
}
