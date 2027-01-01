# Selene Halo — 月光石饰品独立站与 AI 智能客服

在线访问：[**https://selenehalo.com/**](https://selenehalo.com/)

基于 **Next.js 15（App Router）+ TypeScript + Tailwind CSS + Cloudflare Workers（OpenNext）** 构建的跨境月光石饰品独立站，集成 **Dify AI 客服 + 本地规则兜底降级机制** 与多语言自动识别。

---

## 核心特性

- **多语言独立站体验**：支持基于请求头与路径的语言自动检测与切换（`src/middleware.ts`、`src/i18n/`），覆盖商品卡片、详情弹窗与购买指引全流程。
- **按规格精准报价与规则约束**：结构化商品目录（`src/data/products.ts`、`src/lib/knowledge.ts`）随对话上下文注入客服系统，确保不同规格/礼盒价格准确、政策边界清晰。
- **AI 客服优雅降级兜底**：接入 Dify `chat-messages` API；当 `DIFY_API_KEY` 未配置或上游模型服务异常时，自动回退至本地商品资料引擎（`src/lib/local-responder.ts`）响应常见咨询，保障站点持续可用。
- **边缘部署（Cloudflare Workers）**：通过 `@opennextjs/cloudflare` 打包并部署至 Cloudflare 全球边缘节点，敏感密钥统一通过 `wrangler secret` 注入，代码库零密钥明文。

---

## 技术栈

- **前端与全栈**：Next.js 15、React 19、TypeScript、Tailwind CSS
- **AI 客服与兜底**：Dify API、本地结构化商品知识库与降级应答器
- **部署与运维**：Cloudflare Workers、OpenNext（`@opennextjs/cloudflare`）、Wrangler

---

## 目录结构

```text
src/
├── app/[locale]/          # 多语言路由与页面入口
├── components/            # 商品卡片、详情/购买弹窗、AI 客服悬浮窗（ChatWidget）
├── data/                  # 商品规格目录与店铺基础配置
├── i18n/                  # 多语言文案与商品多语言内容
├── lib/                   # 知识库拼装、本地兜底应答（local-responder）、语言检测
└── middleware.ts          # 路由多语言重定向中间件
```

---

## 本地开发与部署

```bash
# 1. 安装依赖
pnpm install

# 2. 复制环境变量模板（可选：留空 DIFY_API_KEY 时自动启用本地兜底应答）
cp .env.example .env.local

# 3. 本地启动
pnpm dev

# 4. 构建并部署至 Cloudflare Workers
pnpm deploy
```
