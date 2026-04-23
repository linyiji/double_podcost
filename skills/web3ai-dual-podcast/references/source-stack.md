# 信息源与事实底座

## 分层信源

### L1：原始数据
- 官方监管：HKMA、SFC、PBOC、SAFE、SEC、CFTC、Fed、FOMC、FRED
- 市场数据：Binance、Coinbase、Kraken、CME、TradingView
- 链上数据：DefiLlama、Dune、Nansen、Glassnode、CryptoQuant、Token Terminal
- 衍生品数据：CoinGlass、Laevitas、Deribit
- ETF/机构流：Farside、SoSoValue、SEC EDGAR、公司 8-K/10-Q/10-K
- 项目原始材料：白皮书、GitHub、治理论坛、官方博客、链上合约
- Meme/链上原始材料：Etherscan、DexScreener、DEXTools、GeckoTerminal、Uniswap 池子、原始 X/Twitter 帖、项目官方 X、Telegram/Discord 公告

### L2：可信媒体与研究
- Reuters、Bloomberg、WSJ、FT
- The Block、CoinDesk、Blockworks
- PANews、BlockBeats、TechFlow、ChainCatcher
- a16z crypto、Galaxy、Bitwise、VanEck、Coinbase Institutional

### L3：观点与舆情
- X/Twitter KOL、Telegram/Discord、YouTube 播客、播客摘要工具
- 只用于发现问题和观察叙事，不直接作为事实锚点

### 用户提供材料
- 用户贴出的新闻标题、媒体名、发布时间、正文片段可作为当前任务的上下文锚点。
- 这类材料不自动等同于事实终点；涉及价格、涨幅、合约、人物回复、发行主体时，仍需用 L1/L2 交叉核验。

## 输出标注规则

- `事实`：能被 L1 或两个独立 L2 来源验证
- `推测`：基于事实链条的合理推断
- `观点`：主播自己的判断
- `风险`：可能推翻观点的条件

## 多源最低要求

- 8-10 分钟快评：至少 2 类来源，其中必须包含用户材料或 L1/L2 之一。
- 12 分钟高密度稿：至少 4 类来源，必须包含用户材料、原始社媒或官方来源、链上/市场数据、横向对照。
- 25 分钟以上深谈：至少 6 类来源，必须包含一手材料、数据源、行业媒体、反方材料、历史对照、后续观察指标。
- 如果来源不足，先输出“可讲部分 + 待补来源清单”，不要硬写完整稿。

## 自动查询责任

Agent 在能联网或访问公开网页时，必须先自动查询公开来源，不要把可公开获取的数据都交给用户。

优先自动查：
- 新闻原文、转载源、发布时间、作者
- 原始 X/Twitter 帖或官方公告线索
- CoinMarketCap/CoinGecko 市值、成交量、合约入口
- DEXTools/DexScreener/GeckoTerminal 的池子、流动性、成交量
- Etherscan 合约、holders、creator、权限信息（可访问时）
- OKX/Binance 等 CEX 的 instruments、ticker、candles、order book，用于判断是否有中心化交易所承接
- 同主题的横向对照数据：Solana/Base/pump.fun 等

列为待补而不是自动查的情况：
- 需要付费终端或登录权限
- 网页不可访问或反爬严重
- 需要手工标注钱包路径
- 用户要分析私域社群、Telegram/Discord 历史消息

## 查询日志要求

涉及高不确定题目时，必须在 B 块输出查询日志。查询日志至少包括：
- 来源名称
- 来源等级：L1/L2/L3/用户材料
- 查询目标
- 查到的结果
- 没查到或无法访问的原因
- 该来源能支撑的结论

如果没有联网能力或网页不可访问，必须把状态写成“无法自动查询”，而不是假装已经核实。

## Web3AI 主题固定检查项

### 行情/宏观
- BTC/ETH 价格、成交量、波动率
- 美债 2Y/10Y、美元指数、CME FedWatch
- ETF 净流入、稳定币供给、交易所净流入/净流出
- 资金费率、未平仓量、清算数据

### 监管/稳定币
- 发布主体、原文条款、适用对象、执行时间
- 谁获得许可，谁被排除
- 对银行、交易所、支付、跨境结算的影响
- 内地、香港、美国、欧盟口径差异

### AI x Crypto
- AI 是真实生产力、交易工具、信息聚合，还是融资叙事
- 是否有可验证用户、收入、留存、链上使用数据
- Agent 是否真的自主决策，还是前端包装
- Token 捕获价值是否成立

### 项目深挖
- 用户是谁，付费方是谁
- 协议收入、TVL、活跃地址、交易量是否一致
- 团队和融资是否可信
- 代币释放、做市、空投预期、监管风险

### Meme/土狗热点
- 叙事源头：原始帖子、名人回复、新闻事件、社群梗
- 链上事实：合约、LP、持仓集中度、交易笔数、持有人变化
- 传播路径：媒体报道、KOL 转发、社群扩散、涨幅截图
- 退出结构：早期地址、部署者钱包、大额卖出、CEX/DEX 承接
- 数据缺口：使用 `market-data-adapter.md` 把主合约、主池 LP、前 10/20、早期钱包、样本合约和 CEX 承接转成查询动作
- 12 分钟以上必须加入横向对照：Ethereum vs Solana/Base，或本轮样本 vs 上一轮 meme 热点
