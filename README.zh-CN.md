# Skill Studio Free — 出版物级 AI 编程代理技能包（免费精简版）

> **告别千篇一律的紫渐变 AI PPT 与简陋 Markdown 更新日志。**
> 专为 **Claude Code / Cursor / OpenAI Codex / Antigravity** 打造的 `SKILL.md` 规范技能包——纯 HTML/CSS + 内联 SVG 图表，**$0 外部 API 费用**，内置零依赖 Node.js 自动化质检脚本。

[English README](./README.md) · [在线交互试玩](https://glovenone.github.io/skill-studio/?lang=zh) · [升级 Pro 组合包（省 27%）](#免费精简版-vs-完整-pro-版对比)

![Skill Studio 出版级 AI 技能包效果总览](./assets/founder-visual-ops-bundle-cover.png)

---

## 实拍效果预览（纯 HTML + 内联 SVG，零外部 API 费用）

### 1. `folio-pitch-deck-lite` — 象牙专刊（16:9 融资 BP）

![Folio Pitch Deck Lite 象牙专刊融资 BP 预览](./assets/folio-pitch-deck-preview.png)

### 2. `chronicle-release-hub-lite` — 黑曜遥测（交互式工程更新日志）

![Chronicle Release Hub Lite 黑曜遥测更新日志预览](./assets/chronicle-release-hub-preview.png)

### 3. `briefing-audit-report-lite` — 石板专刊（咨询机构级客户体检与 QBR 复盘报告）

![Briefing Audit Report Lite 咨询级客户体检报告预览](./assets/briefing-audit-report-preview.png)

### 4. `atelier-drop-page-lite` — 画廊象牙（高转化新品首发与竞品对比微站）

![Atelier Drop Page Lite 新品首发与竞品对比微站预览](./assets/atelier-drop-page-preview.png)

### 5. `sentinel-trust-center-lite` — 瑞士精算账本（企业级安全合规白皮书与 Trust Center 信任中心）

![Sentinel Trust Center Lite 企业级安全合规白皮书预览](./assets/sentinel-trust-center-preview.png)

### 6. `ledger-pricing-studio-lite` — 象牙精算（互动式 SaaS 定价与 ROI 计算器微站）

![Ledger Pricing Studio Lite 互动定价与 ROI 计算器预览](./assets/ledger-pricing-studio-preview.png)

### 7. `codex-api-reference-lite` — 瑞士出版纸感（高定 API / SDK 开发者门户与文档站）

![Codex API Reference Lite 高定 API/SDK 开发者门户预览](./assets/codex-api-reference-preview.png)

---

## 仓库包含 7 套免费开源精简版（MIT 协议）

| 技能目录 | 核心能力 | 包含主题 | 核心场景 | 自动化质检 |
| :--- | :--- | :--- | :--- | :--- |
| `folio-pitch-deck-lite/` | 16:9 瑞士排版融资 BP（键盘翻页 + 演讲备注 + 内联 SVG 图表 + PDF 导出） | `ivory-monograph`（象牙专刊浅色） | 种子/A 轮融资 BP | `verify-deck.mjs` |
| `chronicle-release-hub-lite/` | 暗黑极客风交互式更新日志（标签筛选 + CLI 复制 + 内联 SVG 性能图） | `obsidian-telemetry`（黑曜遥测暗色） | 产品工程更新日志 | `verify-chronicle.mjs` |
| `ledger-pricing-studio-lite/` | 互动式 SaaS 定价与 ROI 计算器微站（月/年付切换 + 实时滑块算账 + SVG 回本曲线） | `editorial-ivory`（象牙精算浅色） | SaaS 定价页 / ROI 计算器 | `verify-pricing.mjs` |
| `briefing-audit-report-lite/` | 咨询机构级客户体检与季度复盘报告（内联 SVG 仪表盘/雷达图/趋势图/四象限 + PDF 打印） | `editorial-slate`（石板专刊浅色） | 客户体检 / QBR 复盘 | `validate_report.py` |
| `atelier-drop-page-lite/` | 高转化新品首发与竞品对比微站（内联 SVG 性能基准图/TCO 对比曲线/交互式对比矩阵） | `gallery-ivory`（画廊象牙浅色） | 新品首发 / 竞品对比页 | `validate_drop.py` |
| `sentinel-trust-center-lite/` | 企业级安全合规白皮书与 Trust Center 信任中心（SOC 2 / ISO 27001 / PCI-DSS 4.0 + 内联 SVG 加密架构 + 子处理器检索 + PDF 打印） | `swiss-ledger`（瑞士精算账本浅色） | 企业级安全合规 / Trust Center | `audit_trust_center.py` |
| `codex-api-reference-lite/` | 高定 API/SDK 出版物文档与开发者门户（多语言代码切换 + 参数交互探索 + 内联 SVG 延迟遥测） | `editorial-paper`（出版纸感浅色） | API 文档 / 开发者门户 | `verify-docs.mjs` |

---

## 10 秒快速安装

下载或 Clone 本仓库后，将技能文件夹复制到你的 AI 工具 skills 目录即可：

```bash
# Claude Code 全局安装
cp -r folio-pitch-deck-lite chronicle-release-hub-lite ~/.claude/skills/

# Cursor 项目级安装
mkdir -p .cursor/skills
cp -r folio-pitch-deck-lite chronicle-release-hub-lite .cursor/skills/

# Codex / Antigravity / 通用 .agents 目录
mkdir -p ~/.agents/skills
cp -r folio-pitch-deck-lite chronicle-release-hub-lite ~/.agents/skills/
```

无需 `npm install`，无需申请任何外部生图或图表 API Key。

---

## 免费精简版 vs. 完整 Pro 版对比

想先零成本体验手感？直接用本仓库的 Lite 精简版即可。需要完整商业级主题与全场景矩阵时，欢迎一次性买断 Pro 版（无订阅费）：

| 功能项 | 免费 Lite 版 | 单品 Pro 版 | **2 合 1 创始人组合包（省 27%）** |
| :--- | :--- | :--- | :--- |
| **Folio BP 主题数** | 1 套（象牙专刊） | **3 套**（+ 黑曜账本 / 陶土商业） | **全部 3 套** |
| **BP 版式与图表引擎** | 4 种基础页 + 柱状图 | **8 种原型**（含 ARR 瀑布桥 / 2x2 象限 / ROI 回本曲线） | **全部 8 种** |
| **Chronicle 发布站主题** | 1 套（黑曜遥测） | **3 套**（+ 雪花报刊 / 亚麻画册） | **全部 3 套** |
| **发布站互动模式** | 1 种（更新日志） | **4 种**（+ 公开投票路线图 / 前后对比专刊 / 多语言 API 迁移） | **全部 4 种** |
| **完整成品案例** | 2 个精简案例 | 3–4 个完整案例 | **全部 7 个高定案例 + 双语快速上手指南** |
| **价格** | **¥0（免费）** | ¥49 / ¥39 | **¥69（立省 ¥19）** |

---

## 在线交互试玩 & 获取 Pro 完整版

<!-- CHECKOUT_LINKS_START -->
- **在线交互试玩官网**：[https://glovenone.github.io/skill-studio/?lang=zh](https://glovenone.github.io/skill-studio/?lang=zh)
- **银行卡 / PayPal 即买即下（Gumroad）**：
  - 2 合 1 组合包（$16，立省 27%）：[https://glovenone.gumroad.com/l/founder-visual-ops-bundle](https://glovenone.gumroad.com/l/founder-visual-ops-bundle)
  - Folio Pitch Deck Pro（$12）：[https://glovenone.gumroad.com/l/folio-pitch-deck-pro](https://glovenone.gumroad.com/l/folio-pitch-deck-pro)
  - Chronicle Release Hub Pro（$9.90）：[https://glovenone.gumroad.com/l/chronicle-release-hub-pro](https://glovenone.gumroad.com/l/chronicle-release-hub-pro)
- **USDT / 加密货币支付（NOWPayments）**：
  - 2 合 1 组合包（$16）：[https://nowpayments.io/payment/?iid=4804772261](https://nowpayments.io/payment/?iid=4804772261)
  - Folio Pitch Deck Pro（$12）：[https://nowpayments.io/payment/?iid=4714676578](https://nowpayments.io/payment/?iid=4714676578)
  - Chronicle Release Hub Pro（$9.90）：[https://nowpayments.io/payment/?iid=5273510543](https://nowpayments.io/payment/?iid=5273510543)
<!-- CHECKOUT_LINKS_END -->
