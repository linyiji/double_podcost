# 市场数据适配器：缺口闭环模块

这个模块用于把 B 块里的“数据缺口”转成可执行的数据查询计划。它是后台数据源模块，不负责写播客稿，只负责判断哪些缺口可以自动查、查什么源、怎么合并口径、哪些结论仍然不能下。

重要边界：
- OKX、Binance、DexScreener、Etherscan 等名称可以出现在 B 块查询日志、数据缺口闭环表、来源脚注和研究员备稿里。
- A 稿面向观众时，不要把“OKX/币安 API 能不能解决什么”写成节目内容。
- A 稿只消费数据源结论，例如“目前只看到部分 CEX 承接迹象”“早期万倍仍需链上路径验证”，不要讲后台 API 分工。
- 只有用户明确要求“讲数据源/讲方法论/讲 API 方案”时，A 稿才可以解释数据源分工。

## 适用场景

当 B 块出现以下缺口时必须使用本模块：
- 主合约最终确认
- 主池 LP 深度和历史变化
- 前 10/20 地址集中度
- 早期钱包买入/卖出路径
- 同主题样本的合约和成交数据
- OKX、Binance 等 CEX 是否承接

## 数据源分工

| 问题 | 首选数据源 | 备选数据源 | 能解决什么 | 不能解决什么 |
|---|---|---|---|---|
| 主合约确认 | 项目官网、官方 X、Etherscan | CoinGecko、CMC、DexScreener、GeckoTerminal | 确定 CA、链、代币名称、符号 | 不能单独证明它就是市场主交易口径 |
| 主池确认 | DexScreener、GeckoTerminal、DEXTools | Uniswap 页面、Etherscan pair | 池子地址、DEX、交易对、创建时间、LP、成交量 | 不能证明早期钱包身份 |
| LP 深度变化 | DexScreener、GeckoTerminal、Uniswap pool | DEXTools | 当前 LP、历史 LP、成交量变化 | 免费源可能无法完整回溯每分钟历史 |
| 前 10/20 集中度 | Etherscan holders、区块浏览器 API | Alchemy、Covalent、Moralis、Bitquery | 持仓分布、LP/合约/巨鲸地址占比 | 不做地址分类会误判集中度 |
| 早期钱包路径 | Etherscan transfers、区块浏览器 API | Dune、Nansen、Arkham、自建图谱 | 最早买入、卖出、余额、粗略 PnL | 内幕/老鼠仓只能说疑似，不能直接定性 |
| CEX 承接 | OKX、Binance、Bybit、Gate、MEXC API | CMC/CoinGecko market pairs | 是否上线、24h 成交、盘口深度、K 线 | 不能还原 DEX 初始万倍过程 |
| 横向样本 | DexScreener search、GeckoTerminal search | CMC/CG、行业媒体 | RISE/FLOAT/CLUTCH/MYSTERY/FLORK 的合约与成交 | 同名资产仍需人工/多源确认 |

## 合约确认优先级

同一 ticker 出现多个合约时，按以下顺序建立可信度：

1. 项目官网明确 CA。
2. 官方 X、Linktree、Telegram pin 与官网 CA 一致。
3. Etherscan verified contract 与官网 CA 一致。
4. DexScreener/GeckoTerminal 最高流动性主池使用同一 CA。
5. CoinGecko/CMC 合约入口与上述来源一致。
6. 行业媒体、KOL、社区材料只能作为辅助，不能单独确认 CA。

如果官网 CA 与最大成交池不一致，必须标注为 `合约口径冲突`，不能直接合并数据。

## API 查询计划模板

每个缺口必须转换成具体查询动作：

| 缺口 | 查询动作 | 数据源 | 输出字段 | 成功条件 | 失败处理 |
|---|---|---|---|---|---|
| 主合约确认 | 搜官网/官方 X/CG/CMC/DEX 主池 CA | 官网、X、CG、CMC、DexScreener | chain、symbol、contract | 2 个以上来源一致 | 标注口径冲突 |
| 主池 LP | 查 pair 当前和历史指标 | DexScreener、GeckoTerminal | pair、dex、liquidityUsd、volume24h、pairCreatedAt | 找到最高 LP 或最高成交主池 | 多池并列展示 |
| 持仓集中度 | 查 holders top20 并分类 | Etherscan、Alchemy/Covalent | address、balance、pct、label | 排除 LP/router/burn 后计算 | 标注未分类集中度 |
| 早期钱包 | 查合约前 N 笔 transfer/swap | Etherscan、Dune/Bitquery | wallet、buyTime、buyCost、sellValue、balance | 识别最早买入和卖出路径 | 只输出“疑似路径” |
| CEX 承接 | 查交易所 instrument 和 ticker | OKX、Binance | listed、pair、price、volume24h、depth | 交易对存在且成交非零 | 标注未上线或无数据 |
| 样本扩展 | 对每个样本重复 CA+主池流程 | DexScreener、GeckoTerminal、CG/CMC | contract、liquidity、volume、holders | 至少确认主池和成交 | 只作为叙事样本 |

## CEX API 使用规则

OKX / Binance 只用于 B 块的 CEX 承接层查询，不能替代 DEX 和链上数据。这个判断是后台研究约束，不应原样出现在 A 稿对话里。

### OKX

优先查：
- `GET /api/v5/public/instruments`：确认是否有现货、合约、永续。
- `GET /api/v5/market/ticker`：最新价和 24h 成交。
- `GET /api/v5/market/candles`：K 线。
- `GET /api/v5/market/books`：盘口深度。

### Binance

优先查：
- `GET /api/v3/exchangeInfo`：确认 symbol 是否存在。
- `GET /api/v3/ticker/24hr`：24h 价格和成交。
- `GET /api/v3/klines`：K 线。
- `GET /api/v3/depth`：盘口深度。

### 判断规则

- CEX 未上线：说明该资产主要还是 DEX/链上交易，不代表叙事不存在。
- CEX 已上线但 DEX 主池很浅：说明价格发现可能已经转移到 CEX，但早期万倍仍需链上复盘。
- CEX 成交远高于 DEX：节目中要把“链上原始涨幅”和“CEX 二级承接”分开讲。
- CEX 数据不能证明早期钱包、主合约权限或 LP 初始变化。

### A 稿转写规则

把后台数据源结论改写成观众能听懂的市场判断：

| B 块后台结论 | A 稿可以说 | A 稿不要说 |
|---|---|---|
| OKX/Binance instrument 未确认 | 还没有看到足够强的主流 CEX 承接 | OKX/币安 API 不能解决这个问题 |
| DexScreener/GeckoTerminal 主池待核 | 主交易池口径还需要确认 | 我们要调用 DexScreener API |
| Etherscan holders 未完成 | 筹码集中度还没法下结论 | Etherscan holders 页面还没抓完 |
| 早期钱包路径未完成 | 只能说早期钱包有速度优势，不能定性内幕 | API 不能判断老鼠仓 |
| CEX 有部分承接 | 后半场有交易所流动性接入迹象 | CEX API 只能解释后半场 |

禁止把数据源能力说明写成 A/B 对话的主体内容。A 稿应保留“观众问题 -> 市场机制 -> 结论边界”，而不是“数据源 A 能做什么、数据源 B 不能做什么”。

## 输出格式：缺口闭环表

B 块必须新增：

```text
### 数据缺口闭环

| 缺口 | 状态 | 已查来源 | 当前结论 | 可信度 | 还差什么 |
|---|---|---|---|---|---|
| ASTEROID 主合约确认 | 已解决/部分解决/未解决 | ... | ... | 高/中/低 | ... |
| 主池 LP 深度变化 | 已解决/部分解决/未解决 | ... | ... | 高/中/低 | ... |
| 前 10/20 地址集中度 | 已解决/部分解决/未解决 | ... | ... | 高/中/低 | ... |
| 早期钱包买入/卖出路径 | 已解决/部分解决/未解决 | ... | ... | 高/中/低 | ... |
| RISE/FLOAT/CLUTCH/MYSTERY/FLORK 合约和成交 | 已解决/部分解决/未解决 | ... | ... | 高/中/低 | ... |
| OKX/Binance CEX 承接 | 已解决/部分解决/未解决 | ... | ... | 高/中/低 | ... |
```

## 输出 JSON 结构

如果用户要工程化实现，建议把查询结果统一成：

```json
{
  "asset": "ASTEROID",
  "chain": "ethereum",
  "contract_candidates": [
    {
      "contract": "0x...",
      "sources": ["official_site", "etherscan", "dexscreener"],
      "confidence": "high"
    }
  ],
  "main_pool": {
    "source": "dexscreener",
    "pair": "0x...",
    "dex": "uniswap",
    "liquidity_usd": null,
    "volume_24h": null,
    "created_at": null
  },
  "holders": {
    "top10_pct": null,
    "top20_pct": null,
    "excluded_labels": ["lp", "burn", "router"],
    "confidence": "unknown"
  },
  "early_wallets": {
    "status": "partial",
    "wallets": [],
    "note": "Only suspicious patterns can be reported without identity proof."
  },
  "cex": {
    "okx": {"listed": null, "pairs": []},
    "binance": {"listed": null, "pairs": []}
  },
  "gaps": []
}
```

## 结论约束

- 主合约未确认：不能讨论具体涨幅质量，只能讨论叙事和验证路径。
- 主池 LP 未确认：不能说“真实万倍”，只能说“传播口径中的万倍”。
- 前 20 未分类：不能判断筹码是否健康。
- 早期钱包未完成路径分析：不能说内幕、老鼠仓、庄家，只能说疑似狙击/早期优势。
- CEX 未查：不能判断是否有主流流动性承接。
- 只有 CEX 数据没有 DEX/链上数据：不能复盘早期万倍过程。
